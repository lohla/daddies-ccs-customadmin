'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BackStageWrapper } from '/{{%VERSION%}}/js/modules/Artboard/BackStageWrapper.js';
import { FrontStageWrapper } from '/{{%VERSION%}}/js/modules/Artboard/FrontStageWrapper.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import { throttle } from 'underscore';
import uuid from "uuid";

import Hammer from '/{{%VERSION%}}/lib/hammer-konva.js';
import Konva from 'konva/konva';

export class Artboard extends Abstract {
    constructor (options) {
        super(options);

        Konva.pixelRatio = Math.max(2, window.devicePixelRatio);
        Konva.hitOnDragEnabled = false;
        Konva.captureTouchEventsEnabled = false;

        this.type = options.type;
        this.stageSize = app.enums.STAGE[this.type].SIZE_INIT;
        this.mainElem = options.mainElem;
        this.parentElem = options.parentElem;
        this.hasTabs = options.hasTabs;
        this.frontImgElem = options.frontImgElem;
        this.background = this.getBackgroundObjectByConfig();

        if (options.hasTabs) {
            this.mainElem.classList.add('bct_main_with_tabs');
        }

        this.backStage = new BackStageWrapper({
            type: this.type,
            el: options.backStageElem,
            size: this.stageSize,
            fillColor: this.background.hex
        });
        this.frontStage = new FrontStageWrapper({
            type: this.type,
            el: options.frontStageElem,
            size: this.stageSize,
            fillColor: this.background.hex
        });
        this.frontImgElem.classList.add('bct_' + this.type.toLowerCase() + '_front_img');

        this.zoom = 1;
        this.direction = app.enums.DIRECTION.VERTICAL;
        this.rotationAngle = this.getRotationAngle(this.direction);
        this.minParentSizePercents = { x: 1.1, y: 1.1 }; // +10% from each side

        this.setZoom(this.zoom);
        this.setDirection(options.direction);

        this.activeLayer = null;

        this.on('activeLayerChanged', this.onActiveLayerReceive, this);
        this.on('destroyPinch', this.destroyPinchInstance, this);

        window.addEventListener('resize', throttle(this.refreshStages.bind(this), 250));
        return this;
    }

    getBackgroundObjectByConfig () {
        let bgObj = {
            id: app.config.background,
            hex: app.config.background
        };

        if (app.config.tools.backgroundSelector && app.config.tools.backgroundSelector.type === app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            const colorItems = app.config.tools.backgroundSelector.colors;
            const item = BaseHelper.findById(colorItems, app.config.tools.backgroundSelector.defaultOptionId);

            if (item) {
                bgObj = { id: item.id, hex: item.hex };
            } else if (colorItems.length) {
                bgObj = { id: colorItems[0].id, hex: colorItems[0].hex };
            }
        }

        return bgObj;
    }

    getTabsElementSize () {
        const tabsElem = this.hasTabs ? this.mainElem.querySelector('.bct_artboard_tabs_wrapper') : null;

        if (!tabsElem) {
            return { width: 0, height: 0 }
        }

        return {
            width: tabsElem.clientWidth,
            height: tabsElem.clientHeight
        }
    }

    setZoom (zoom) {
        this.zoom = zoom;
        [this.backStage, this.frontStage].forEach((obj) => {
            if (!obj) return;
            const newSize = BaseHelper.getRotatedScaledSize(this.stageSize, zoom, this.rotationAngle);
            const newPos = {
                x: obj.stage.x() / obj.stage.scaleX() * zoom,
                y: obj.stage.y() / obj.stage.scaleY() * zoom
            };

            obj.stage.size(newSize);
            obj.stage.scale({ x: zoom, y: zoom });
            obj.stage.position(newPos);
            obj.stage.batchDraw();
        });
        this.refreshArtboardView();
    }

    setDirection (direction) {
        if (this.direction === direction)
            return;

        this.direction = direction;
        this.rotationAngle = this.getRotationAngle(direction);

        [this.frontStage, this.backStage].forEach((obj) => {
            if (!obj) return;
            const newSize = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, this.rotationAngle);
            obj.stage.rotation(this.rotationAngle);
            obj.stage.size(newSize);
            this.centerStageAfterRotation(obj);
        });
        this.refreshArtboardView();
    }

    getZoomToFitScreen (step) {
        const dimensions = this.stageSize;
        const isVertical = this.direction === app.enums.DIRECTION.VERTICAL;
        const getZoom = (fitSize, size) => {
            const ratio = fitSize / size;

            let zoom = (ratio - ratio % step).toFixed(2);
            if (size * zoom > fitSize) {
                zoom -= step;
            }

            return zoom;
        };

        const screenW = this.mainElem.clientWidth;
        const screenH = this.mainElem.clientHeight - this.getTabsElementSize().height;

        const size1 = dimensions.height * this.minParentSizePercents.y;
        const fitSize1 = isVertical ? screenH : screenW;
        const zoom1 = getZoom(fitSize1, size1);

        const size2 = dimensions.width * this.minParentSizePercents.x;
        const fitSize2 = isVertical ? screenW : screenH;
        const zoom2 = getZoom(fitSize2, size2);

        return Math.min(zoom1, zoom2);
    }

    getZoomedSize (stage, zoom) {
        if (!zoom)
            zoom = 1;
        const initSize = {
            width: stage.width() / stage.scaleX(),
            height: stage.height() / stage.scaleY()
        };
        return {
            width: initSize.width * zoom,
            height: initSize.height * zoom
        };
    }

    getRotationAngle (direction) {
        return direction === app.enums.DIRECTION.HORIZONTAL ? 90 : 0;
    }

    /**
     * Set "front" & "back" background color
     * @param {Object} colorData
     */
    setBackgroundColor (colorData) {
        [this.backStage, this.frontStage].forEach((obj) => {
            if (!obj) return;
            obj.setBackgroundColor(colorData.hex);
        });

        if (this.background !== colorData) {
            this.background = colorData;
            app.main.onBackgroundChanged(colorData);
        }
    }

    clearBackgroundColor () {
        let colorData = this.getBackgroundObjectByConfig();
        if (!colorData.id && !colorData.hex) {
            colorData = {
                id: app.config.background || this.frontStage.defaultFillColor,
                hex: app.config.background || this.frontStage.defaultFillColor
            };
        }
        this.setBackgroundColor(colorData);
        this.trigger('background:cleared', colorData);
    }

    /**
     * Get data to be saved
     * @return {{images: (Array<String>), items: Object}}
     */
    getArtboardDataToSave () {
        const data = app.itemsCollection.convertToJSON();
        //const tabPreview = app.artboard.convertToPreview({ width: 200, height: 200 });
        const images = app.artboard.convertToImage(false);

        return {
            items: data,
            images: images
        };
    }

    /**
     * Change Main screen view - used for Tabs and Patches
     * @param {Function} changeScreenAction Callback which sets new screen parameters
     * @param {Object|null} newData Data to be loaded on the new screen
     */
    changeArtboardScreenView (changeScreenAction, newData = null) {
        // clear artboard
        app.itemsCollection.clear();

        // refresh artboard view
        changeScreenAction();
        app.artboard.refreshArtboardFrontBack();

        // restore new tab data
        if (newData && newData.items && (newData.items || []).length) {
            app.itemsCollection.restoreSavedData(newData.items);
        }
    }

    getAbsolutePixelRatio () {
        const sizeOrig = app.enums.STAGE[this.type].SIZE_ORIG;
        const sizeInit = app.enums.STAGE[this.type].SIZE_INIT;
        const pixelRatioW = sizeOrig.width / sizeInit.width;
        const pixelRatioH = sizeOrig.height / sizeInit.height;

        return Math.max(pixelRatioW, pixelRatioH);
    }

    getPixelRatio () {
        const sizeOrig = app.enums.STAGE[this.type].SIZE_ORIG;
        const pixelRatioW = sizeOrig.width / this.frontStage.stage.width();
        const pixelRatioH = sizeOrig.height / this.frontStage.stage.height();

        return Math.max(pixelRatioW, pixelRatioH);
    }

    /**
     * Converts artboard to the result image(s)
     * @param {Boolean} final Flag defines artboard will be destroyed after convert
     * @return {Array<String>}
     */
    convertToImage (final = false) {
        const initDir = this.direction;
        const initZoom = this.zoom;
        const initBg = this.background.hex;

        // destroy backStage
        if (final) {
            this.backStage.stage.destroy();
            this.backStage.layer.destroy();
            this.backStage = null;
        }

        // set proper direction & zoom
        this.setDirection(app.enums.DIRECTION.VERTICAL);
        this.setZoom(app.itemsCollection.minZoom);

        // clear background if necessary
        if (!app.config.exportWithBackground) {
            this.setBackgroundColor({ id: this.background.id, hex: null });
            if (app.config.tools.collabConfig) {
                this.frontStage.background.visible(false);
                this.frontStage.background.clearCache();
            }
        }

        // apply additional changes before converting
        app.itemsCollection.models.forEach((model) => {
            model.beforeConvertToImage();
        });

        // convert to image
        const pixelRatio = this.getPixelRatio();
        const guid = uuid();
        let result = [];

        const placements = this.frontStage.getPlacements();
        if (placements.length) {
            const tabName = app.config.tabs && app.tabsCollection ? app.tabsCollection.activeTabModel.get('name') : null;
            placements.forEach((placement) => {
                if (placement.isEmpty())
                    return;

                if (typeof(result) !== 'object' || !result)
                    result = {};

                const images = placement.convertToImage(pixelRatio, final);
                result = result.concat(images.map((img) => {
                    return {
                        name: (tabName ? (tabName + '-') : '') + placement.name() + '-' + guid + '.png',
                        src: img
                    }
                }));
            });
        } else {
            const area = this.frontStage.getWorkingArea();
            const img = this.frontStage.stage.toDataURL({
                x: area.x * this.zoom,
                y: area.y * this.zoom,
                width: area.width * this.zoom,
                height: area.height * this.zoom,
                pixelRatio: pixelRatio
            });
            result.push({
                name: guid + '.png',
                src: img
            });
        }

        if (!final) {
            if (initDir !== this.direction) {
                this.setDirection(initDir);
            }
            if (initZoom !== this.zoom) {
                this.setZoom(initZoom);
            }
            if (initBg !== this.background.hex) {
                this.setBackgroundColor({ id: this.background.id, hex: initBg });
            }
            if (!app.config.exportWithBackground && app.config.tools.collabConfig) {
                this.frontStage.background.visible(true);
                this.frontStage.background.cache({
                    pixelRatio: Math.ceil(this.getAbsolutePixelRatio())
                });
            }
        }

        return result;
    }

    convertToPreview (previewSize) {
        const pixelRatio = Math.min(previewSize.width / this.frontStage.stage.width(), previewSize.height / this.frontStage.stage.height());
        const area = this.frontStage.getWorkingArea();

        app.itemsCollection.removeTransformers();
        const res = this.frontStage.stage.toDataURL({
            x: area.x * this.zoom,
            y: area.y * this.zoom,
            width: area.width * this.zoom,
            height: area.height * this.zoom,
            pixelRatio: pixelRatio
        });

        return res;
    }

    refreshArtboardView () {
        this.refreshStages();
        if (app.itemsCollection) {
            app.itemsCollection.updateTransformers();
        }
    }

    refreshStages () {
        this.setParentSize();
        this.setBackStageSize();
        this.setFrontImgSize();
    }

    refreshArtboardFrontBack () {
        // refresh guideline image
        this.backStage.setBackgroundColor(this.background.hex);

        // refresh working area size & position
        this.centerStageAfterRotation(this.frontStage);
        const newSize = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, this.rotationAngle);
        this.frontStage.stage.size(newSize);

        // refresh working area background
        if (this.frontStage.background) {
            const workingArea = this.frontStage.getWorkingArea();
            this.frontStage.background.size({
                width: workingArea.width,
                height: workingArea.height
            });
        }

        this.refreshArtboardView();
    }

    centerStageAfterRotation (obj) {
        const relativeSize = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, this.rotationAngle);
        const middlePoint = BaseHelper.getRotatedScaledRelativeMiddlePoint(obj.size, obj.stage.scale(), this.rotationAngle);
        const area = obj.getWorkingArea();
        const rotatedCoords = BaseHelper.getRotatedCoords(area.x, area.y, this.rotationAngle);

        const position = {
            x: relativeSize.width / 2 - obj.stage.offsetX() * this.zoom + rotatedCoords.x * this.zoom - middlePoint.x,
            y: relativeSize.height / 2 - obj.stage.offsetY() * this.zoom + rotatedCoords.y * this.zoom - middlePoint.y
        };
        obj.stage.position(position);
        obj.stage.draw();
    }

    setParentSize () {
        if (!this.frontStage)
            return;

        const size = this.frontStage.stage.size();

        const minSize = {
            width: Math.round(Math.max(size.width * this.minParentSizePercents.x, this.mainElem.clientWidth)),
            height: Math.round(Math.max(size.height * this.minParentSizePercents.y, this.mainElem.clientHeight)) - this.getTabsElementSize().height
        };

        if (this.parentElem.clientWidth != minSize.width || this.parentElem.clientHeight != minSize.height) {
            this.parentElem.style.width = minSize.width + 'px';
            this.parentElem.style.height = minSize.height + 'px';
            this.setScroll();
        }
    }

    setBackStageSize () {
        if (!this.frontStage || !this.backStage)
            return;

        const main = this.backStage.stage;
        const front = this.frontStage.stage;

        main.position(front.position());
        main.offset(front.offset());
        const newSize = {
            width: this.parentElem.clientWidth,
            height: this.parentElem.clientHeight
        };
        const relativeSize = this.frontStage.stage.size();
        const middlePoint = BaseHelper.getRotatedScaledRelativeMiddlePoint(newSize, 1, 0);
        const diff = {
            x: relativeSize.width / 2 - middlePoint.x,
            y: relativeSize.height / 2 - middlePoint.y
        };
        const offset = BaseHelper.getRotatedCoords(diff.x, diff.y, 0 - this.rotationAngle);

        main.size(newSize);
        main.offset({
            x: offset.x / this.zoom,
            y: offset.y / this.zoom
        });
        main.batchDraw();
    }

    setFrontImgSize () {
        const size = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, 0);//this.getZoomedSize(this.boardStage.stage, this.zoom);
        this.frontImgElem.style.width = Math.ceil(size.width) + 'px';
        this.frontImgElem.style.height = Math.ceil(size.height) + 'px';
    }

    setScroll () {
        const scrollDiff = {
            x: this.mainElem.scrollWidth - this.mainElem.clientWidth,
            y: this.mainElem.scrollHeight - this.mainElem.clientHeight
        };
        let scrollPos = {
            left: scrollDiff.x > 0 ? scrollDiff.x / 2 : 0,
            top: scrollDiff.y > 0 ? scrollDiff.y / 2 : 0
        };

        this.mainElem.scrollTop = 0;
        this.mainElem.scrollLeft = 0;
        this.parentElem.style.margin = '0';

        if (this.direction === app.enums.DIRECTION.VERTICAL) {
            this.mainElem.scrollTop = scrollPos.top;
            this.parentElem.style.margin = '0 ' +  (this.mainElem.clientWidth - this.parentElem.clientWidth) / 2 + 'px';
        } else {
            this.mainElem.scrollLeft = scrollPos.left;
            this.parentElem.style.margin = '' +  (this.mainElem.clientHeight - this.parentElem.clientHeight) / 2 + 'px 0';
        }
    }

    destroyPinchInstance() {
        if(this.pinchInstance) {
            this.pinchInstance.destroy();
            this.pinchInstance = null;
        }
    }

    onActiveLayerReceive() {
        if(this.activeLayer) {
            this.initPinch();
            this.bindPinchEvents();
        }
    }

    bindPinchEvents() {
        this.pinchInstance.on('pinchstart', this.onPinchStart.bind(this));
        this.pinchInstance.on('pinchmove', this.onPinch.bind(this));
        this.pinchInstance.on('pinchend', this.onPinchEnd.bind(this));
    }

    initPinch() {
        let rotate = new Hammer.Rotate();
        let pinch = new Hammer.Pinch();

        this.pinchInstance = new Hammer.Manager(this.mainElem);
        this.pinchInstance.add([pinch, rotate]);
        this.pinchInstance.get('pinch').set({ enable: true });
        this.pinchInstance.get('rotate').set({ enable: true });
    }

    isResizeEnabled() {
        return app.allowScaleOnTouch && this.activeLayer.transformer.config.resizeEnabled;
    }

    isRotateEnabled() {
        return app.allowRotateOnTouch && this.activeLayer.transformer.config.rotateEnabled;
    }

    onPinchStart(ev) {
        if(this.activeLayer.get('isSelected') && ev.pointers.length > 1) {
            this.activeLayer.temporaryEventsData = {
                scale: 0,
                rotation: this.activeLayer.getRotation()
            };

            this.activeLayer.get('backStageItem').stopDrag();
        }
    }

    onPinch(ev) {
        if(this.activeLayer.get('isSelected') && ev.pointers.length > 1) {

            if(this.isResizeEnabled()) {
                let eventScaleValue = ev.scale / 2;

                if (this.activeLayer.temporaryEventsData.scale > eventScaleValue) {
                    this.activeLayer.changeScaleByDelta(-eventScaleValue);
                } else {
                    this.activeLayer.changeScaleByDelta(eventScaleValue);
                }

                this.activeLayer.temporaryEventsData.scale = eventScaleValue;
            }

            if(this.isRotateEnabled()) {
                let newRotateValue = this.activeLayer.temporaryEventsData.rotation + ev.rotation;
                let normalizedAngle = BaseHelper.normalizeRotationAngle(newRotateValue);
                this.activeLayer.changeRotation(normalizedAngle);
            }
        }
    }

    onPinchEnd() {
        if(this.activeLayer) {
            this.activeLayer.get('backStageItem').setDraggable(true);

            delete this.activeLayer.temporaryEventsData;
        }
    }

    destroy () {
        this.destroyPinchInstance();

        if (this.frontStage) {
            this.frontStage.stage.destroy();
            this.frontStage.layer.destroy();
            this.frontStage = null;
        }
        if (this.backStage) {
            this.backStage.stage.destroy();
            this.backStage.layer.destroy();
            this.backStage = null;
        }

        super.destroy();
    }
}
