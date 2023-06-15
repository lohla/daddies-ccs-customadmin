'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ToolHandler } from '/{{%VERSION%}}/js/base/tool-handler';
import { EmbroideryTextModel } from "/{{%VERSION%}}/js/modules/EmbroideryText/EmbroideryTextModel";
import { EmbroideryIconModel } from "/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryIconModel";
import { ImageHelper } from "/{{%VERSION%}}/js/Helpers/Image";

export class EmbroideryToolHandler extends ToolHandler {

    /**
     * Initialize tool model based on JSON-data
     * @param {Object} itemData
     * @param {ItemsCollection} collection
     * @return {Promise<Model>}
     */
    parseFromJson (itemData, collection) {
        let result = super.parseFromJson(itemData, collection);

        if (!result) {
            switch (itemData.type) {
                case app.enums.TOOL_TYPE.EMBROIDERY_TEXT:
                    result = this.parseText(collection, itemData, true);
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
    parseText (collection, additionalConfig = {}, fromJSON = false) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.EMBROIDERY_TEXT);
            if (!model) {
                const attributes = {
                    type: app.enums.TOOL_TYPE.EMBROIDERY_TEXT,
                    backStageItem: null,
                    frontStageItem: null,
                    name: (additionalConfig || {}).name || ''
                };

                const defaultStyles = {
                    fontFamily: (app.enums.TEXT_FONT_FAMILIES.find((f) => { return !!f.default }) || this.app.enums.TEXT_FONT_FAMILIES[0]).fontFamily,
                    fontSize: (app.enums.TEXT_FONT_SIZES.find((f) => { return !!f.default }) || app.enums.TEXT_FONT_SIZES[0]).value
                };
                additionalConfig.textStyles = Object.assign(defaultStyles, additionalConfig.textStyles || {});

                model = new EmbroideryTextModel(attributes, {
                    collection: collection,
                    additionalConfig
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model, !!fromJSON);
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
}
