'use strict';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel';
import { app } from '/{{%VERSION%}}/js/app';
import { Image } from 'konva';
import { ImageHelper } from '/{{%VERSION%}}/js/Helpers/Image';

export class ImageModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: options.type || app.enums.TOOL_TYPE.IMAGE,
            transformer: options.transformer || {},
            draggable: options.hasOwnProperty('draggable') ? options.draggable : true,
            required: options.required || false
        });

        this.additionalConfig = options.additionalConfig;
        this.navigateAfterInit = options.navigateAfterInit || false;
        this.controlsBlockEnabled = this.prepareControls(options.additionalConfig);
        this.initFromAdditionalConfig = this.loadFromSavedConfig();

        this.initialized = this.initImagesAdding().then(() => {
            if (this.navigateAfterInit) {
                this.editElement();
            }

            return this;
        });

        return this;
    }

    loadFromSavedConfig() {
        return !!this.additionalConfig;
    }

    initImagesAdding() {
        return this.addImageToCanvas()
            .then(() => this.afterInitialization());
    }

    afterInitialization() {
        this.adjustStageItemsPosition();
        this.updateStageItems();

        this.collection.handleSort(); //FIXME double draw call - issue with z-Index not properly handling on the fly
        this.syncElements();
        this.redraw();

        this.on('change:backStageItem', this.updateStageItems, this);
        this.on('change:frontStageItem', this.updateStageItems, this);

        return this;
    }

    /**
     * Update StageItems position, scale, size based on additionalConfig
     * OR fit inside the workingArea
     */
    adjustStageItemsPosition() {
        if(this.initFromAdditionalConfig && this.additionalConfig) {
            this.updateFromJSON(this.additionalConfig);
        } else {
            this.fit();
        }

        this.initFromAdditionalConfig = false;
    }

    /**
     * Update Front & Back images after images have been changed
     * @param { Object } image
     * @returns {Promise<ImageModel>}
     */
    updateModelImages(image) {
        return this.loadImage(image)
            .then(()=> this.initImagesAdding());
    }

    loadImage(image) {
        return ImageHelper.readImageFromBlob(image)
            .then(target => {
                this.off();
                this.destroyItems();

                this.set('name', image.name);
                this.set('image', target.result);

                return image;
            });
    }

    /**
     * Load images, define attributes with loaded images & add images to canvas
     * @returns {Promise<unknown>}
     */
    addImageToCanvas () {
        return new Promise( (resolve) => {
            Image.fromURL(this.get('image'), (mainImage) => {
                this.setNewItems(mainImage);

                resolve();
            });
        });
    }

    updateFromJSON (config) {
        super.updateFromJSON(config);

        if (config.name) {
            this.set('name', config.name);
        }
        if (config.path) {
            this.set('path', config.path);
        }

        if (config.size) {
            if (config.size.height) {
                this.referenceUpdate('height', config.size.height);
            }
            if (config.size.width) {
                this.referenceUpdate('width', config.size.width);
            }

            if (config.center) {
                this.centerElement();
            }
        } else {
            this.fit();
        }
    }

    prepareControls (options) {
        if (options && options.controlsBlockEnabled) {
            return Object.assign({}, app.enums.IMAGE_CONTROLS_BLOCK, options.controlsBlockEnabled);
        }

        return app.enums.IMAGE_CONTROLS_BLOCK;
    }

    editElement () {
        super.editElement(this.routePath || app.router.ROUTE_PATH.ADD_IMAGE);
    }

    /**
     * Callback fired after element is deleted
     */
    onDeleteElement() {
        // do not navigate to the 'Home' from the Items Library screen
        const isImageLibItem = (this.additionalConfig || {}).isImageLibrary;
        const isImageLibScreen = [app.router.ROUTE_PATH.ADD_ITEMS, app.router.ROUTE_PATH.ARTIST_SERIES].includes(app.router.currentRoute);
        if (isImageLibItem && isImageLibScreen)
            return;

        super.onDeleteElement();
    }

    convertToJSON () {
        let res = super.convertToJSON();
        res.name = this.get('name');

        if (this.get('path')) { // this image is added from ItemsLibrary and already has server-side path
            res.path = this.get('path');
        } else {
            res.src = this.get('image');
        }

        return res;
    }
}
