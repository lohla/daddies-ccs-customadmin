'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ToolHandler } from '/{{%VERSION%}}/js/base/tool-handler';
import { ImageHelper } from '/{{%VERSION%}}/js/Helpers/Image';
import { PatchModel } from "/{{%VERSION%}}/js/modules/Patches/PatchModel";

export class PatchesToolHandler extends ToolHandler {

    /**
     * Initialize tool model based on JSON-data
     * @param {Object} itemData
     * @return {Promise<Model>}
     */
    parseFromJson (itemData, collection) {
        let result = super.parseFromJson(itemData, collection);

        if (!result) {
            switch (itemData.type) {
                case app.enums.TOOL_TYPE.PATCHES_LIBRARY:
                case app.enums.TOOL_TYPE.CUSTOM_PATCH:
                case app.enums.TOOL_TYPE.CUSTOM_EMBROIDERY:
                    const patchImage = itemData.path || itemData.image;
                    if (patchImage && itemData.placement) {
                        result = this.initPatchModel(collection, patchImage, itemData, false);
                    }
                    break;
            }
        }

        return result;
    }

    /**
     * Initialize Patch tool model
     * @param {ItemsCollection} collection
     * @param {String} image
     * @param {Object|null} additionalConfig
     * @param {Boolean} navigateAfterInit
     * @return {Promise<PatchModel>}
     */
    initPatchModel (collection, image, additionalConfig = null, navigateAfterInit = false) {
        return new Promise((resolve) => {
            ImageHelper.parseImage(image)
                .then(attributes => {
                    Object.assign(attributes, {
                        backStageItem : null,
                        frontStageItem : null,
                        selectedSwatch: null
                    });
                    const model = new PatchModel(attributes, {
                        collection: collection,
                        type: additionalConfig.type,
                        additionalConfig,
                        navigateAfterInit: navigateAfterInit
                    });

                    model.initialized.then(() => {
                        collection.add(model);
                        resolve(model);
                    });
                })
                .catch((error) => {
                    console.error(error);
                    resolve(null);
                });
        });
    }
}
