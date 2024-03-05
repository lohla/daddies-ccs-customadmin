'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ToolHandler } from '/{{%VERSION%}}/js/base/tool-handler';
import { EmbroideryTextModel } from "/{{%VERSION%}}/js/modules/EmbroideryText/EmbroideryTextModel";
import { EmbroideryIconModel } from "/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryIconModel";
import { ImageHelper } from "/{{%VERSION%}}/js/Helpers/Image";
import { BaseHelper } from "/{{%VERSION%}}/js/modules/Base/Helper";

export class EmbroideryToolHandler extends ToolHandler {

    /**
     * Initialize tool model based on JSON-data
     * @param {Object} itemData
     * @param {ItemsCollection} collection
     * @return {Promise<Model>}
     */
    parseFromJson (itemData, collection) {
        this._normalizeInchValues(itemData);

        let result = super.parseFromJson(itemData, collection);
        if (!result) {
            switch (itemData.type) {
                case app.enums.TOOL_TYPE.EMBROIDERY_TEXT:
                    result = this.parseText(collection, itemData);
                    break;
                case app.enums.TOOL_TYPE.EMBROIDERY_ICON:
                    const image = itemData.path || itemData.src;
                    if (image) {
                        result = this.initEmbroideryIcon(collection, image, itemData);
                    }
                    break;
            }
        }

        return result;
    }

    /**
     * Initialize Embroidery Text tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @param {Boolean} fromJSON
     * @return {Promise<TextModel>}
     */
    parseText (collection, additionalConfig = {}) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.EMBROIDERY_TEXT);
            if (!model) {
                const attributes = {
                    type: app.enums.TOOL_TYPE.EMBROIDERY_TEXT,
                    backStageItem: null,
                    frontStageItem: null,
                    name: (additionalConfig || {}).name || '',
                    isNew: !!(additionalConfig || {}).isNew
                };

                const fontFamilies = app.data.getTextToolFontFamilies(app.artboard.type);
                const fontSizes = app.data.getTextToolFontSizes(app.artboard.type);
                const fontColors = app.data.getTextToolColorPalette();
                const defaultStyles = {
                    fontFamily: (fontFamilies.find((f) => { return !!f.default }) || fontFamilies[0]).fontFamily,
                    fontSize: (fontSizes.find((f) => { return !!f.default }) || fontSizes[0]).value,
                    fill: (fontColors || []).length ? fontColors[0].hex : null
                };

                additionalConfig.textStyles = Object.assign(defaultStyles, additionalConfig.textStyles || {});

                model = new EmbroideryTextModel(attributes, {
                    collection: collection,
                    additionalConfig
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model);
                });
            } else {
                resolve(model);
            }
        });
    }

    /**
     * Initialize Embroidery Icon tool model
     * @param {ItemsCollection} collection
     * @param {String} image
     * @param {Object|null} additionalConfig
     * @return {Promise<EmbroideryIconModel>}
     */
    initEmbroideryIcon (collection, image, additionalConfig = null) {
        return new Promise((resolve) => {
            ImageHelper.parseImage(image)
                .then(attributes => {
                    Object.assign(attributes, {
                        backStageItem: null,
                        frontStageItem: null,
                        selectedSwatch: null
                    });
                    const model = new EmbroideryIconModel(attributes, {
                        collection: collection,
                        additionalConfig,
                        navigateAfterInit: false
                    });

                    model.initialized.then(() => {
                        collection.add(model);
                        resolve(model);
                    });
                });
        });
    }

    /**
     * Normalize size, position parameters (convert `inches` to `px`)
     * @param {Object|null} config
     * @private
     */
    _normalizeInchValues (config) {
        const ratio = app.artboard.getAbsolutePixelRatio();

        if (config && config.size) {
            if ((config.size.width || '').toString().indexOf('in') !== -1) {
                config.size = {
                    width: BaseHelper.inchesToPx(config.size.width) / ratio,
                    height: BaseHelper.inchesToPx(config.size.height) / ratio
                }
            }
        }

        if (config && config.position) {
            if ((config.position.x || '').toString().indexOf('in') !== -1) {
                config.position = {
                    x: BaseHelper.inchesToPx(config.position.x) / ratio,
                    y: BaseHelper.inchesToPx(config.position.y) / ratio
                }
            }
        }
    }

    /**
     * De-normalize size, position parameters (convert `px` to `inches`)
     * @param {Object|null} config
     * @private
     */
    _denormalizePxValues (config) {
        const ratio = app.artboard.getAbsolutePixelRatio();

        if (config && config.size) {
            config.size = {
                width: BaseHelper.pxToInches(config.size.width * ratio, ' in'),
                height: BaseHelper.pxToInches(config.size.height * ratio, ' in')
            }
        }
        if (config && config.position) {
            config.position = {
                x: BaseHelper.pxToInches(config.position.x * ratio, ' in'),
                y: BaseHelper.pxToInches(config.position.y * ratio, ' in')
            }
        }
    }
}
