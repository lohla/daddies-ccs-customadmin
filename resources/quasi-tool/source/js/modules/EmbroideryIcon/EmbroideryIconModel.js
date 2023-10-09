'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageModel } from "/{{%VERSION%}}/js/modules/AddImage/ImageModel";
import { Image } from "konva";
import { BaseHelper } from "/{{%VERSION%}}/js/modules/Base/Helper";

export class EmbroideryIconModel extends ImageModel {
    initialize(options) {
        super.initialize(Object.assign(options, {
            type: app.enums.TOOL_TYPE.EMBROIDERY_ICON,
            draggable: false,
            transformer: {
                enabled: true,
                config: {
                    rotateEnabled: false,
                    resizeEnabled: false,
                    removeEnabled: true
                }
            }
        }));

        this.routePath = app.router.ROUTE_PATH.EMBROIDERY_ICON;

        this.on('set:iconColor', this.setIconColor, this);
        this.on('delete:iconModel', this.deleteElement, this);

        return this;
    }

    updateFromJSON (config) {
        this.fit();
        this.centerElement();

        if (config.name) {
            this.set('name', config.name);
        }
        if (config.path) {
            this.set('path', config.path);
        }

        if (config.color) {
            this.setIconColor(config.color);
        }
    }

    /**
     * Update icon image
     * @param {Object} imageConfig
     * @return {Promise<EmbroideryIconModel>}
     */
    updateIconImage (imageConfig) {
        return new Promise( (resolve) => {
            Image.fromURL(imageConfig.path, (newImage) => {
                this.get('backStageItem').image(newImage.image());
                this.get('frontStageItem').image(newImage.clone().image());

                this.referenceUpdate('width', newImage.size().width);
                this.referenceUpdate('height', newImage.size().height);
                this.referenceUpdate('scale', { x: 1, y: 1 });

                this.updateFromJSON(imageConfig);
                this.refreshIconCache();
                resolve(this);
            });
        });
    }

    /**
     * Refresh frontStage image cache (required for supporting colors)
     */
    refreshIconCache () {
        const mainImage = this.attributes.frontStageItem;
        mainImage.clearCache();
        mainImage.cache({
            pixelRatio: Math.ceil(this.collection.maxZoom)
        });
    }

    /**
     * Set Embroidery Icon color
     * @param {String} color
     */
    setIconColor (color) {
        const currentColor = this.get('color') || null;
        if (currentColor === color)
            return;

        this.set('color', color);

        const rgb = BaseHelper.hexToRgb(color) || {};
        const mainImage = this.attributes.frontStageItem;
        this.refreshIconCache();
        mainImage.filters([Konva.Filters.RGBA]);
        mainImage.red(rgb.r);
        mainImage.green(rgb.g);
        mainImage.blue(rgb.b);
        mainImage.alpha(1);

        mainImage.draw();
    }

    /**
     * Callback fired after element is deleted
     */
    onDeleteElement() {
        // do not navigate to the 'Home' from the Edit Embroidery Icon screen
        const isEditScreen = app.router.currentRoute == app.router.ROUTE_PATH.EMBROIDERY_ICON;
        if (isEditScreen) {
            app.router.navigate(app.router.ROUTE_PATH.EMBROIDERY_ICON);
        } else {
            app.main.navigateHome();
        }
    }

    /**
     * Converts Embroidery Icon to the JSON-object
     * @return {Object}
     */
    convertToJSON () {
        let res = super.convertToJSON();
        res.color = this.get('color');

        app.toolHandler._denormalizePxValues(res);
        delete res.scale;
        delete res.rotation;

        return res;
    }
}
