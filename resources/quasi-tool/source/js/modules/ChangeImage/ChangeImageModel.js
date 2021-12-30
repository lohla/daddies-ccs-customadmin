'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { ImageModel } from '/{{%VERSION%}}/js/modules/AddImage/ImageModel';
import { ImageHelper } from '/{{%VERSION%}}/js/Helpers/Image';
import { Group } from 'konva';

export class ChangeImageModel extends ImageModel {
    initialize(options) {
        super.initialize(Object.assign(options, {
            type: app.enums.TOOL_TYPE.CHANGE_IMAGE,
            draggable: true,
            transformer: {
                enabled: true,
                config: {
                    rotateEnabled: true,
                    resizeEnabled: true,
                    removeEnabled: !options.required
                }
            },
            required: options.required,
            navigateAfterInit: options.navigateAfterInit || false
        }));

        this.backStageItemOpacity = 0;
        this.initialConfig = options.data;

        this.controlsBlockEnabled = Object.assign({}, app.enums.IMAGE_CONTROLS_BLOCK, {
            fill: false,
            fit: false,
            reset: true
        });

        return this;
    }

    /**
     * Wrap the frontStageItem in a group and crop using a defined area in a clipFunc
     */
    wrapFrontStageItem() {
        const frontStageItem = this.get('frontStageItem');
        const {x, y, width, height} = this.getLocalWorkingArea();

        const frontItemGroup = new Group({
            clipFunc: (ctx) => {
                ctx.rect(x, y, width, height);

                ctx.fillStyle = 'rgba(0, 0, 0, 0)';
                ctx.fill();
            },
            draggable: false
        });
        frontItemGroup.addName('ChangeImage');
        frontItemGroup.className = 'ChangeImage';
        frontItemGroup.add(frontStageItem);
        this.set('frontItemGroup', frontItemGroup);
        this.collection.frontStage.addElement(frontItemGroup);

        this.addFrameToCanvas(frontItemGroup);

        this.redraw();
    }

    /**
     * @inheritDoc
     * @returns {Promise<void>}
     */
    addImageToCanvas() {
        return super.addImageToCanvas()
            .then(() => this.wrapFrontStageItem());
    }

    /** @inheritDoc */
    adjustStageItemsPosition() {
        if (this.initFromAdditionalConfig && this.additionalConfig) {
            this.updateFromJSON(this.additionalConfig);
        } else {
            this.adjustImagesArea();
        }

        this.initFromAdditionalConfig = false;
    }

    /** @inheritDoc */
    updateModelImages(image) {
        this.set('path', null);
        this.resetImageSize();
        this.removeGroup();

        return super.updateModelImages(image);
    }

    adjustImagesArea() {
        if (this.get('imageSize') || this.get('imagePosition')) {
            this.setImageSize();
            this.setImagePosition();
        } else {
            this.fill(this.getLocalWorkingArea());
        }
    }

    setImageSize() {
        const imageSize = this.get('imageSize');

        if (imageSize) {
            this.referenceUpdate('size', imageSize);
        }

        return this;
    }

    setImagePosition() {
        const imagePosition = this.get('imagePosition');

        if (imagePosition) {
            this.referenceUpdate('position', imagePosition);
        }

        return this;
    }

    /**
     * Load frame and append into Group
     * @param group
     * @returns {Promise<unknown>}
     */
    addFrameToCanvas(group) {
        const frameImg = this.get('frame');

        return new Promise((resolve) => {
            if (frameImg) {
                ImageHelper.getKonvaImageFromSrc(frameImg, (img) => {
                    const frontStageArea = this.getLocalWorkingArea();

                    this.set('frameImage', img);

                    img.size({
                        width: frontStageArea.width,
                        height: frontStageArea.height
                    });

                    img.position({
                        x: frontStageArea.x,
                        y: frontStageArea.y
                    });

                    group.add(img);

                    this.redraw();

                    resolve();
                });
            } else {
                resolve();
            }
        });
    }

    /** @inheritDoc */
    centerElement(relativeSize = this.getLocalWorkingArea()) {
        const scaledRelativeAngledMiddlePoint = this.getScaledRelativeAngledMiddlePoint();
        let xCoord = relativeSize.width / 2 - scaledRelativeAngledMiddlePoint.x;
        let yCoord = relativeSize.height / 2 - scaledRelativeAngledMiddlePoint.y;
        let position = {
            x: relativeSize.hasOwnProperty('x') ? relativeSize.x + xCoord : xCoord,
            y: relativeSize.hasOwnProperty('y') ? relativeSize.y + yCoord : yCoord
        };

        this.attributes.backStageItem.position(position);
        this.attributes.backStageItem.fire('customSync');
    }

    /**
     * Prepare working area for image centering
     * @returns {{x: *, y: *} & {width: number, height: number}}
     */
    getLocalWorkingArea() {
        return Object.assign({}, this.get('framePosition'), this.get('frameSize'));
    }

    /**
     * Remove frame from stage
     * @returns {ChangeImageModel}
     */
    removeFrame() {
        if (this.attributes.hasOwnProperty('frameImage') && this.attributes.frameImage) {
            this.attributes.frameImage.destroy();
            this.attributes.frameImage = null;
        }

        return this;
    }

    /**
     *  Remove frontGroup if exist
     * @returns {ChangeImageModel}
     */
    removeGroup() {
        this.removeFrame();

        if (this.attributes.hasOwnProperty('frontItemGroup') && this.attributes.frontItemGroup) {
            this.attributes.frontItemGroup.destroy();
            this.attributes.frontItemGroup = null;
        }

        return this;
    }

    /**
     * Update zIndexes
     * @param {Number} index
     * @returns {Number} updated index
     */
    setZIndex(index) {
        const frontImageGroup = this.get('frontItemGroup');
        const backStageItem = this.attributes.backStageItem;
        const frontStageItem = this.attributes.frontStageItem;

        if (backStageItem) {
            if (backStageItem.parent) {
                backStageItem.setZIndex(index);
            }

            if (frontImageGroup && frontImageGroup.parent) {
                frontImageGroup.setZIndex(index += 1);
            } else {
                if (frontStageItem && frontStageItem.parent) {
                    frontStageItem.setZIndex(index += 1);
                }
            }
        }

        return index;
    }

    /**
     * Reset image size & position
     * @param  {Object} size object {x, y, width, height}
     */
    resetImageSize(size = null) {
        if (!size) {
            this.set('imageSize', null);
            this.set('imagePosition', null);
        } else {
            const {x, y, width, height} = size;

            this.set('imageSize', {width, height});
            this.set('imagePosition', {x, y});
        }
    }

    /**
     *
     * @param { Boolean } toDefault
     * @returns {Promise<void>}
     */
    resetElement(toDefault = false) {
        if (toDefault) {
            this.additionalConfig = null;
        }

        this.initFromAdditionalConfig = this.loadFromSavedConfig();
        const initialImgPath = this.getInitialImagePath();

        this.set('path', initialImgPath);
        this.set('image', initialImgPath);
        this.removeGroup();
        this.off();
        this.destroyItems();

        this.resetImageSize(this.getInitialSizePosition());

        return this.initImagesAdding()
            .then(() => this.selectElement());
    }

    /**
     * Get image path based on "initFromAdditionalConfig" flag
     * @returns {*}
     */
    getInitialImagePath() {
        if(this.initFromAdditionalConfig && this.additionalConfig) {
            return this.additionalConfig.path;
        } else {
            return this.initialConfig.image;
        }
    }

    /**
     * Get Image Size
     * @returns {Object} - {x: number, y: number, width: number, height: number}
     */
    getInitialSizePosition() {
        if (this.initFromAdditionalConfig && this.additionalConfig) {
            return Object.assign({}, this.additionalConfig.position, this.additionalConfig.size);
        }

        if (this.initialConfig.imagePosition && this.initialConfig.imageSize) {
            return Object.assign({}, this.initialConfig.imagePosition, this.initialConfig.imageSize);
        } else {
            return this.getLocalWorkingArea();
        }
    }

    /** @inheritDoc */
    deleteElement() {
        this.removeGroup();

        super.deleteElement();
    }

    /** @inheritDoc */
    editElement() {
        super.editElement(app.router.ROUTE_PATH.CHANGE_IMAGE);
    }
}
