'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel';
import { Image } from 'konva';

export class PatchModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: options.type || app.enums.TOOL_TYPE.CUSTOM_PATCH,
            transformer: {
                enabled: false,
                config: {
                    rotateEnabled: false,
                    resizeEnabled: false,
                    removeEnabled: true
                }
            },
            draggable: true,
            required: false
        });

        this.placement = options.placement || null;
        this.additionalConfig = options.additionalConfig;
        this.navigateAfterInit = options.navigateAfterInit;

        this.initialized = this.addToCanvas().then(() => {
            this.afterInitialization();
            return this;
        });

        return this;
    }

    /**
     * Load patch image and add it to the canvas
     * @returns {Promise<unknown>}
     */
    addToCanvas () {
        if (!!this.additionalConfig) {
            this.updateFromJSON(this.additionalConfig || {});
        }

        return new Promise( (resolve, reject) => {
            if (!this.placement) {
                console.warn('Need to select placement in order to add patch');
                reject();
            }

            Image.fromURL(this.get('image'), (mainImage) => {
                this.setNewItems(mainImage);
                this.placement.addItem(this);

                if (this.navigateAfterInit) {
                    window.setTimeout(() => this.editElement(), 10);
                }

                resolve();
            });
        });
    }

    /**
     * Set Patch model attributes based on JSON-object
     * @param config
     */
    updateFromJSON (config) {
        if (config.placement) {
            this.placement = this.collection.frontStage.getPlacements().find((p) => {
                return p.name() === config.placement;
            });
        }

        if (config.name) {
            this.set('name', config.name);
        }
        if (config.path) {
            this.set('path', config.path);
        }
    }

    /**
     * Callback fired after element is initialized and added
     */
    afterInitialization() {
        this.adjustPatchPlacement();
        this.updateStageItems();
        this.syncElements();
        this.redraw();

        return this;
    }

    /**
     * Defines patch is custom or not
     * @return {boolean}
     */
    isCustomPatch () {
        return this.type !== app.enums.TOOL_TYPE.PATCHES_LIBRARY;
    }

    /**
     * Update StageItems position and size to fit into placement area
     */
    adjustPatchPlacement() {
        const maxSize = {
            width: 0.8 * this.placement.width(),
            height: 0.8 * this.placement.height()
        }
        this.fitToSize(maxSize);
        this.centerElement(this.placement);
    }

    /**
     * Center Patch inside placement area
     * @param {FrontStagePlacement} placement
     */
    centerElement (placement) {
        const placementPos = placement.position();
        const placementSize = placement.size();
        const scaledRelativeAngledMiddlePoint = this.getScaledRelativeAngledMiddlePoint();
        let position = {
            x: placementPos.x + placementSize.width / 2 - scaledRelativeAngledMiddlePoint.x,
            y: placementPos.y + placementSize.height / 2 - scaledRelativeAngledMiddlePoint.y
        };
        this.setPosition(position);
    }

    /**
     * Edit element action
     */
    editElement () {
        const isCustomPatch = this.isCustomPatch();
        const navigateTo = app.main.isMobile() ? app.router.ROUTE_PATH.CREATIONS : app.router.ROUTE_PATH.MAIN;

        if (app.router.currentRoute !== navigateTo) {
            const options = isCustomPatch ?
                { selectedCreation: this.get('name') } :
                null;
            app.router.navigate(navigateTo, { silent: false }, options);
        }

        app.creationsCollection.trigger('creation:unselect', null);
        if (!isCustomPatch) {
            app.artboard.frontStage.highlightPlacements([ this.placement.name() ], true);
        } else {
            app.creationsCollection.trigger('creation:select', this.get('name'));
        }
    }

    /**
     * Callback fired after element is deleted
     */
    onDeleteElement() {
        this.placement.removeItem(this);
        super.onDeleteElement();
    }

    /**
     * Converts Patch model into JSON-object
     * @return {Object}
     */
    convertToJSON () {
        let res = {
            type: this.type,
            name: this.get('name'),
            placement: this.placement ? this.placement.name() : null
        }

        if (this.get('path')) { // this image is added from ItemsLibrary and already has server-side path
            res.path = this.get('path');
        } else {
            res.image = this.get('image');
        }

        return res;
    }

    /**
     * Converts Patch into result image
     * @return {String}
     */
    convertToImage () {
        const node = this.get('frontStageItem');
        const image = node.getImage();
        const scale = node.getAbsoluteScale();
        const origSize = { width: image.naturalWidth, height: image.naturalHeight };
        const pixelRatio = Math.max(origSize.width / node.width() / scale.x, origSize.height / node.height() / scale.y);

        return node.toDataURL({
            pixelRatio: pixelRatio
        });
    }
}
