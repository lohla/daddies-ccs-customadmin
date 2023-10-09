'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageHelper } from '/{{%VERSION%}}/js/Helpers/Image';
import { ImageModel } from '/{{%VERSION%}}/js/modules/AddImage/ImageModel';
import { TextModel } from '/{{%VERSION%}}/js/modules/AddText/TextModel';

export class ToolHandler {

    /**
     * Constructor for a ToolHandler.
     */
    constructor () {
    }

    /**
     * Initialize tool model based on JSON-data
     * @param {Object} itemData
     * @param {ItemsCollection} collection
     * @return {Promise<Model>}
     */
    parseFromJson (itemData, collection) {
        let result = null;

        switch (itemData.type) {
            case app.enums.TOOL_TYPE.IMAGE:
                const image = itemData.path || itemData.src;
                if (image) {
                    result = this.initImageModel(collection, image, itemData);
                }
                break;
            case app.enums.TOOL_TYPE.TEXT:
                result = this.parseText(collection, itemData);
                break;
        }

        return result;
    }

    /**
     * Initialize Image tool model
     * @param {ItemsCollection} collection
     * @param {String} image
     * @param {Object|null} additionalConfig
     * @return {Promise<ImageModel>}
     */
    initImageModel (collection, image, additionalConfig = null) {
        return new Promise((resolve) => {
            ImageHelper.parseImage(image)
                .then(attributes => {
                    Object.assign(attributes, {
                        backStageItem: null,
                        frontStageItem: null,
                        selectedSwatch: null
                    });
                    const model = new ImageModel(attributes, {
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
     * Initialize Text tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @return {Promise<TextModel>}
     */
    parseText (collection, additionalConfig = null) {
        return new Promise((resolve) => {
            const attributes = {
                type: app.enums.TOOL_TYPE.TEXT,
                name: (additionalConfig || {}).name || '',
                isNew: !!(additionalConfig || {}).isNew,
                backStageItem: null,
                frontStageItem: null,
                fontSize : 42
            };

            if (additionalConfig) {
                Object.assign(attributes, additionalConfig.textStyles);
            }

            const model = new TextModel(attributes, {
                collection: collection,
                additionalConfig
            });

            collection.add(model);
            resolve(model);
        });
    }
}
