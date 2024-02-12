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
        this.background = {
            default: options.background,
            current: options.background
        };
        this.shape = options.shape || null;

        this.mainElem.classList.toggle('bct_main_with_tabs', options.hasTabs);

        this.backStage = new BackStageWrapper({
            type: this.type,
            el: options.backStageElem,
            size: this.stageSize,
            fillColor: this.background.current
        });
        this.frontStage = new FrontStageWrapper({
            type: this.type,
            el: options.frontStageElem,
            size: this.stageSize,
            fillColor: this.background.current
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

    /**
     * Change zoom and apply animation to the front (if flag is set)
     * @param {Number} zoom
     * @param {Boolean} useAnimation
     */
    setZoom (zoom, useAnimation = false) {
        if (this.zoom === zoom)
            return;

        const _adjustZoom = () => {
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

            this.setParentSize();
            this.setBackStageSize();
            if (app.itemsCollection) {
                app.itemsCollection.updateTransformers();
            }
        };

        let animation = null;
        let zoomIncreased = zoom > this.zoom;
        if (useAnimation) {
            const diff = zoomIncreased ? (zoom / this.zoom) : (this.zoom / zoom);
            const duration = Math.round(Math.tan(BaseHelper.degreesToRadians(diff * 5)) * 400);  // see `tan` graphic (we use scaling diff as degrees value)

            animation = {
                duration: Math.min(Math.max(10, duration), 35),
                iterations: 1,
                easing: "linear"
            };
        }

        this.zoom = zoom;
        this.setFrontImgSize(animation);

        if (animation && zoomIncreased) {
            window.setTimeout(() => {
                _adjustZoom();
            }, animation.duration);
        } else {
            _adjustZoom();
        }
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

    getZoomToFitScreen (step, fitWorkingArea = false) {
        const stageSize = this.stageSize;
        let dimensions = stageSize;
        let additionalIncrease = this.minParentSizePercents;

        if (fitWorkingArea && this.frontStage) {
            dimensions = this.frontStage.getWorkingArea();
            additionalIncrease = app.main.isMobile() ? { x: 1.05, y: 1.05 } : { x: 1.2, y: 1.2 };
        }

        const isVertical = this.direction === app.enums.DIRECTION.VERTICAL;
        const getZoom = (fitSize, size) => {
            const ratio = fitSize / size;

            let zoom = (ratio - ratio % step).toFixed(2);
            if (size * zoom > fitSize) {
                zoom -= step;
            }

            return zoom;
        };

        // In case canvas size is smaller then entire product image - adjust dimensions
        if (!fitWorkingArea) {
            const additionalScale = app.enums.STAGE[this.type].CANVAS_TO_PRODUCT_IMAGE_SCALE;
            if (additionalScale) {
                dimensions = {
                    width: additionalScale * stageSize.width,
                    height: additionalScale * stageSize.height
                };
            }
        }

        const screenW = this.mainElem.clientWidth;
        const screenH = this.mainElem.clientHeight - this.getTabsElementSize().height;

        const size1 = dimensions.height * additionalIncrease.y;
        const fitSize1 = isVertical ? screenH : screenW;
        const zoom1 = getZoom(fitSize1, size1);

        const size2 = dimensions.width * additionalIncrease.x;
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
     * @param {String} color
     */
    setBackgroundColor (color) {
        [this.backStage, this.frontStage].forEach((obj) => {
            if (!obj) return;
            obj.setBackgroundColor(color);
        });

        if (this.background.current !== color) {
            this.background.current = color;
            app.main.onBackgroundChanged(color);
        }
    }

    clearBackgroundColor () {
        let defaultColor = this.background.default || this.frontStage.defaultFillColor;
        this.setBackgroundColor(defaultColor);
        this.trigger('background:cleared', defaultColor);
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
        const initBg = this.background.current;

        // destroy backStage
        if (final) {
            this.backStage.destroy();
            this.backStage = null;
        }

        // set proper direction & zoom
        this.setDirection(app.enums.DIRECTION.VERTICAL);
        this.setZoom(app.itemsCollection.minZoom);

        // clear background if necessary
        if (!app.config.exportWithBackground) {
            this.setBackgroundColor(null);
            if (this.frontStage.backgroundImageNode) {
                this.frontStage.backgroundImageNode.visible(false);
                this.frontStage.backgroundImageNode.clearCache();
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
            placements.forEach((placement) => {
                if (placement.isEmpty())
                    return;

                const images = placement.convertToImage(guid, pixelRatio, final);
                result = result.concat(images);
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
            if (initBg !== this.background.current) {
                this.setBackgroundColor(initBg);
            }
            if (!app.config.exportWithBackground && this.frontStage.backgroundImageNode) {
                this.frontStage.backgroundImageNode.visible(true);
                this.frontStage.backgroundImageNode.cache({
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

    /**
     * Converts artboard items to JSON-object
     * @return {{images: (Array<String>), items: Object, background: String}}
     */
    convertToJSON () {
        app.itemsCollection.removeTransformers();

        const data = app.itemsCollection.convertToJSON();
        const images = app.artboard.convertToImage(false);

        return {
            background: this.background.current,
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

        if (app.zoomView) {
            app.zoomView.fitToScreen();
        }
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
        // refresh background image
        this.backStage.setBackgroundColor(this.background.current);

        // refresh working area background & size
        this.frontStage.refresh();

        // refresh working area size & position
        this.centerStageAfterRotation(this.frontStage);
        const newSize = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, this.rotationAngle);
        this.frontStage.stage.size(newSize);

        // update canvas size & position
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
            this.setOffcenterPosition(false);
        } else {
            this.setOffcenterPosition(true);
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

    setFrontImgSize (animation = null) {
        const size = BaseHelper.getRotatedScaledSize(this.stageSize, this.zoom, 0);//this.getZoomedSize(this.boardStage.stage, this.zoom);
        const frontImgSize = {
            width: Math.ceil(size.width) + 'px',
            height: Math.ceil(size.height) + 'px'
        };
        const _setSizeFunc = () => {
            this.frontImgElem.style.width = frontImgSize.width;
            this.frontImgElem.style.height = frontImgSize.height;
        }

        // cancel previous animations
        this.frontImgElem.getAnimations().map((anim) => {
            if (!anim.finished) {
                anim.commitStyles();
                anim.cancel();
            }
        });

        // apply new size (via animation or immediately)
        if (animation && this.frontImgElem.style.width && this.frontImgElem.style.height) {
            animation.duration *= 2;  // increase duration for more 'smooth' effect
            this.frontImgElem.animate(frontImgSize, animation).onfinish = () => {
                _setSizeFunc();
            };
        } else {
            _setSizeFunc();
        }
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

    /**
     * Calculate offset to make working area centered on zoom
     */
    setOffcenterPosition (skipOffset = false) {
        const setChildrenOffset = (offset = false) => {
            const offsetMargin = offset ?
                ('' + offset.y + 'px 0 0 ' + offset.x + 'px') :
                '0';
            this.parentElem.querySelectorAll('div').forEach((child) => {
                child.style.margin = offsetMargin;
            });
        };

        // cancel offset for accurate calculation
        setChildrenOffset(null);
        if (skipOffset)
            return;

        const workingArea = this.frontStage.getWorkingArea();
        const workingAreaRect = {
            width: workingArea.width * this.zoom,
            height: workingArea.height * this.zoom,
            x: workingArea.x * this.zoom,
            y: workingArea.y * this.zoom,
            x2: (this.stageSize.width - workingArea.x - workingArea.width) * this.zoom,
            y2: (this.stageSize.height - workingArea.y - workingArea.height) * this.zoom
        };
        const workingAreaCentered = {
            x: Math.round(workingAreaRect.x) === Math.round(workingAreaRect.x2),
            y: Math.round(workingAreaRect.y) === Math.round(workingAreaRect.y2)
        }
        // skip off-centering in case workingArea is centered
        if (workingAreaCentered.x && workingAreaCentered.y)
            return;

        const additionalSpace = Math.min(
            Math.round((workingAreaRect.x + workingAreaRect.x2) / 4),
            Math.round((workingAreaRect.y + workingAreaRect.y2) / 4),
        );
        workingAreaRect.x -= additionalSpace;
        workingAreaRect.x2 -= additionalSpace;
        workingAreaRect.y -= additionalSpace;
        workingAreaRect.y2 -= additionalSpace;

        // Calculate offset - working area position relative to main screen
        const parentPos = this.mainElem.getBoundingClientRect();
        const childPos  = this.frontStage.el.getBoundingClientRect();
        const relativePos = {
            left: childPos.left - parentPos.left + workingAreaRect.x,
            right: workingAreaRect.x2 - (childPos.right - parentPos.right),
            top: childPos.top - parentPos.top + workingAreaRect.y,
            bottom: workingAreaRect.y2 - (childPos.bottom - parentPos.bottom)
        };

        const offset = { x: 0, y: 0 };
        if (!workingAreaCentered.x && (relativePos.left < 0 || relativePos.right < 0)) {
            if (relativePos.left < 0) {
                offset.x = Math.round(-1 * relativePos.left);
                const newRight = relativePos.right - offset.x;
                if (newRight < 0) {
                    offset.x = Math.round(-1 * (relativePos.left - relativePos.right) / 2);
                }
            } else if (relativePos.right < 0) {
                offset.x = Math.round(relativePos.right);
                const newLeft = relativePos.left + offset.x;
                if (newLeft < 0) {
                    offset.x = Math.round(-1 * (relativePos.left - relativePos.right) / 2);
                }
            }
        }
        if (!workingAreaCentered.y && (relativePos.top < 0 || relativePos.bottom < 0)) {
            if (relativePos.top < 0) {
                offset.y = Math.round(-1 * relativePos.top);
                const newBottom = relativePos.bottom - offset.y;
                if (newBottom < 0) {
                    offset.y = Math.round(-1 * (relativePos.top - relativePos.bottom) / 2);
                }
            } else if (relativePos.bottom < 0) {
                offset.y = Math.round(relativePos.bottom);
                const newTop = relativePos.bottom + offset.y;
                if (newTop < 0) {
                    offset.y = Math.round(-1 * (relativePos.top - relativePos.bottom) / 2);
                }
            }
        }

        setChildrenOffset(offset);
    }

    destroyPinchInstance() {
        if (this.pinchInstance) {
            this.pinchInstance.destroy();
            this.pinchInstance = null;
        }
    }

    onActiveLayerReceive() {
        if (this.activeLayer) {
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
            this.frontStage.destroy();
            this.frontStage = null;
        }
        if (this.backStage) {
            this.backStage.destroy();
            this.backStage = null;
        }

        super.destroy();
    }
}
