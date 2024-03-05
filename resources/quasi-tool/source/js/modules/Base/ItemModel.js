'use strict';
import {Model} from '/{{%VERSION%}}/js/core/core.js';
import {app} from '/{{%VERSION%}}/js/app.js';
import {BaseHelper} from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import {Transformer} from '/{{%VERSION%}}/js/modules/Base/Transformer.js';
import {throttle} from 'underscore';

export class ItemModel extends Model {
    initialize(options) {
        this.type = options.type || app.enums.TOOL_TYPE.IMAGE;
        this.required = options.required || false;
        this.scaleStep = options.scaleStep || 0.1;
        this.rotationStep = options.rotationStep || 15;
        this.konvaOriginalScale = {
            x: 1,
            y: 1
        };
        this.draggable = options.hasOwnProperty('draggable') ? options.draggable : true;
        this.transformer = {
            enabled: true,
            config: {
                rotateEnabled: true,
                resizeEnabled: true,
                removeEnabled: true
            }
        };

        this.backStageItemOpacity = 0.1;

        this.controlsBlockDisabled = null;
        this.navigateAfterInit = options.navigateAfterInit || false;

        Object.assign(this.transformer, options.transformer || {});

        return this;
    }

    deleteElement(options) {
       this.destroyItems();

        if (this.collection) {
            this.collection.remove(this);
        }

        if ((options || {}).silent) {
            // do not execute callback
        } else {
            this.onDeleteElement();
        }
    }

    destroyItems() {
        this.collection.removeTransformers(true);
        // set width, height to 0 - see issue in Safari https://bugs.webkit.org/show_bug.cgi?id=195325
        this.attributes.backStageItem.size({ width: 0, height: 0 });
        this.attributes.frontStageItem.size({ width: 0, height: 0 });

        this.attributes.backStageItem.destroy();
        this.attributes.frontStageItem.destroy();
    }

    changeScaleByDelta(delta) {
        let scaleObj = this.attributes.backStageItem.scale();
        const scaleCalc = this.scaleStep * delta;
        scaleObj.x += scaleCalc;
        scaleObj.y += scaleCalc;
        this.konvaOriginalScale.x += scaleCalc;
        this.konvaOriginalScale.y += scaleCalc;
        return this.changeScale(scaleObj);
    }

    getScale() {
        return this.attributes.backStageItem.scale();
    }

    changeScale(scaleObj, shouldBeCentered = true) {
        if (JSON.stringify(this.getScale()) !== JSON.stringify(scaleObj)) {
            //TODO add minimum / maximum scale?
            const relativeSize = this.getRelativeSize();
            this.referenceUpdate('scale', scaleObj);

            if (shouldBeCentered) {
                this.centerElement(relativeSize);
            }
        }
        return scaleObj;
    }

    changeRotationByDelta(delta) {
        let rotation = this.attributes.backStageItem.rotation() || 0;
        rotation = rotation - (rotation % this.rotationStep);
        rotation += this.rotationStep * delta;
        return this.changeRotation(rotation);
    }

    getRotation() {
        return this.attributes.backStageItem ? this.attributes.backStageItem.rotation() : 0;
    }

    changeRotation(degrees) {
        if (this.getRotation() !== degrees) {
            const relativeSize = this.getRelativeSize();
            this.referenceUpdate('rotation', degrees);
            this.centerElement(relativeSize);
        }
        return degrees;
    }

    /**
     * Calculate position coords for element centering and move element to these new coord
     * @param {Object} relative {width: , height:} OR working area by default {width: , height:, x:, y:}
     */
    centerElement(relative = app.artboard.frontStage.getWorkingArea()) {
        const scaledRelativeAngledMiddlePoint = this.getScaledRelativeAngledMiddlePoint();
        let position = {
            x: relative.width / 2 - scaledRelativeAngledMiddlePoint.x,
            y: relative.height / 2 - scaledRelativeAngledMiddlePoint.y
        };
        this.setPosition(position);
    }

    getRelativeSize() {
        return BaseHelper.getRelativeSize(this.attributes.backStageItem);
    }

    getScaledRelativeAngledMiddlePoint() {
        return BaseHelper.getNodeRelativeMiddlePoint(this.attributes.backStageItem);
    }

    setPosition(position) {
        this.attributes.backStageItem.position(position);
        this.attributes.backStageItem.fire('customSync');
    }

    redraw() {
        this.collection.redrawCanvas();
    }

    referenceUpdate(method, value) {
        this.attributes.backStageItem[method](value);
        this.attributes.frontStageItem[method](value);
        this.attributes.backStageItem.fire('customSync');
        this.attributes.frontStageItem.fire('customSync');
    }

    convertToJSON () {
        return {
            type: this.type,
            position: this.attributes.backStageItem.position(),
            size: this.attributes.backStageItem.size(),
            scale: this.getScale(),
            rotation: this.getRotation(),
            zIndex: this.attributes.backStageItem.zIndex()
        };
    }

    updateFromJSON (config) {
        if(config.center) {
            this.centerElement();
        }

        if(config.scale) {
            this.changeScale(config.scale);
        }

        if(config.rotation) {
            this.changeRotation(config.rotation);
        }

        // if(config.zIndex) {
        //     this.setZIndex(config.zIndex);
        // }

        if(config.position) {
            this.attributes.backStageItem.position(config.position);
        }
    }

    /**
     * Additional changes that should be done before converting Artboard to the result image
     */
    beforeConvertToImage () {

    }

    /**
     * Set new items
     * @param {Object} backStageItem
     * @param {Object} frontStageItem
     */
    setNewItems(backStageItem, frontStageItem = null) {
        const frontItem = frontStageItem || backStageItem.clone();
        this.set('backStageItem', backStageItem);
        this.set('frontStageItem', frontItem);

        this.collection.backStage.addElement(backStageItem);
        this.collection.frontStage.addElement(frontItem);
    }

    selectElement() {
        this.collection.removeTransformers(true);

        if (this.transformer.enabled) {
            const transformer1 = new Transformer({
                node: this.get('backStageItem'),
                addTo: this.get('backStageItem').getLayer(),
                draggable: this.draggable,
                rotateEnabled: this.transformer.config.rotateEnabled,
                resizeEnabled: this.transformer.config.resizeEnabled,
                removeEnabled: this.transformer.config.removeEnabled
            });
            const transformer2 = new Transformer({
                node: this.get('frontStageItem'),
                addTo: this.get('frontStageItem').getLayer(),
                doNotListen: true,
                draggable: this.draggable,
                rotateEnabled: this.transformer.config.rotateEnabled,
                resizeEnabled: this.transformer.config.resizeEnabled,
                removeEnabled: this.transformer.config.removeEnabled
            });
            this.listenTo(transformer1, 'delete', () => {
                this.collection.removeTransformers();
                this.deleteElement();
                //app.itemsCollection.redrawCanvas();
            });
            this.listenTo(transformer1, 'customDestroy', () => {
                this.stopListening(transformer1);
                this.set('isSelected', false);
            });
            this.collection.setTransformers(transformer1, transformer2);
            this.collection.redrawCanvas();

            app.artboard.activeLayer = this;
            app.artboard.trigger('activeLayerChanged');
        }

        this.set('isSelected', true);
    }

    editElement(path) {
        if (!this.get('isSelected')) {
            this.selectElement();
        }
        app.router.navigate(path, { silent: false }, this);
    }

    /**
     * Callback fired after element is deleted
     */
    onDeleteElement() {
        app.main.navigateHome();
    }

    /**
     * Update zIndexes
     * @param {Number} index
     * @returns {Number} updated index
     */
    setZIndex(index) {
        if (this.attributes.backStageItem && this.attributes.frontStageItem) {
            if (this.attributes.backStageItem.parent) {
                this.attributes.backStageItem.setZIndex(index);
            }
            if (this.attributes.frontStageItem.parent) {
                this.attributes.frontStageItem.setZIndex(index += 1); /*+1 because of background fill*/
            }
        }

        return index;
    }

    moveUp() {
        const index = this.collection.indexOf(this.id);
        const nextModel = this.collection.at(index - 1);
        if (nextModel) {
            this.collection.placeBefore(nextModel.id, this.id);
        }
    }

    moveDown() {
        const index = this.collection.indexOf(this.id);
        const nextModel = this.collection.at(index + 1);
        if (nextModel) {
            this.collection.placeAfter(nextModel.id, this.id);
        }
    }

    fit() {
        const frontSize = app.artboard.frontStage.getWorkingArea();
        this.fitToSize(frontSize, true);
    }

    fitToSize(size, centerAfter = false) {
        const image = this.get('backStageItem').attrs.image;
        const imgSize = { width: image.naturalWidth, height: image.naturalHeight };
        const rotatedSize = BaseHelper.getRotatedScaledSize(imgSize, 1, this.getRotation());
        const ratio = Math.min(size.width / rotatedSize.width, size.height / rotatedSize.height);

        if (ratio < 1) {
            this._updateSizeBasedOnRatio(imgSize, ratio, Math.floor);
        }

        if (centerAfter) {
            this.centerElement();
        }
    }

    fill(frontSize = app.artboard.frontStage.getWorkingArea()) {
        const image = this.get('backStageItem').attrs.image;
        const imgSize = { width: image.naturalWidth, height: image.naturalHeight };
        const rotatedSize = BaseHelper.getRotatedScaledSize(imgSize, 1, this.getRotation());
        const ratio = Math.max(frontSize.width / rotatedSize.width, frontSize.height / rotatedSize.height);

        this._updateSizeBasedOnRatio(imgSize, ratio, Math.ceil);
        this.centerElement();
    }

    _updateSizeBasedOnRatio (imgSize, ratio, roundFunc = null) {
        let newWidth = imgSize.width * ratio;
        let newHeight = imgSize.height * ratio;

        if (roundFunc) {
            newWidth = roundFunc(newWidth);
            newHeight = roundFunc(newHeight);
        }

        this.referenceUpdate('width', newWidth);
        this.referenceUpdate('height', newHeight);
        this.referenceUpdate('scale', { x: 1, y: 1 });
    }

    updateStageItems() {
        const mainImage = this.get('backStageItem');
        mainImage.setDraggable(this.draggable);
        mainImage.opacity(this.backStageItemOpacity);
        mainImage.off();
        mainImage.on('mousemove dragmove touchmove transform customSync', throttle(this.syncElements.bind(this), 0, {leading: false}));

        mainImage.on('click tap', this.editElement.bind(this));
    }

    syncElements() {
        const frontImage = this.attributes.frontStageItem;
        const mainImage = this.attributes.backStageItem;

        frontImage.position(mainImage.position());
        frontImage.rotation(mainImage.rotation());
        frontImage.scale(mainImage.scale());
        frontImage.fire('customSync');
        this.redraw();

        this.trigger('customSyncAfter');
    }

    /**
     * Reset component to the initial state
     */
    resetElement() {
        return this;
    }
}
