'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ToolHandler } from '/{{%VERSION%}}/js/base/tool-handler';
import { ImageHelper } from "/{{%VERSION%}}/js/Helpers/Image";
import { ImageModel } from "/{{%VERSION%}}/js/modules/AddImage/ImageModel";
import { AiImageModel } from '/{{%VERSION%}}/js/modules/ArtificialIntelligence/AIImageModel';
import { ColorByNumberModel } from '/{{%VERSION%}}/js/modules/ColorByNumber/ColorByNumberModel';
import { ColorByAreaModel } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaModel';
import { CustomTextModel } from '/{{%VERSION%}}/js/modules/CustomText/CustomTextModel';
import { ChangeImageModel } from '/{{%VERSION%}}/js/modules/ChangeImage/ChangeImageModel';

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
            /*switch (itemData.type) {
                case app.enums.TOOL_TYPE.AI_IMAGE:
                    const image = itemData.path || itemData.src;
                    if (image) {
                        result = this.initAiImageModel(collection, image, itemData);
                    }
                    break;
                case app.enums.TOOL_TYPE.COLOR_BY_NUMBER:
                    result = this.initColorByNumber(collection, itemData);
                    break;
                case app.enums.TOOL_TYPE.COLOR_BY_AREA:
                    result = this.initColorByArea(collection, itemData);
                    break;
                case app.enums.TOOL_TYPE.CUSTOM_TEXT:
                    result = this.initChangeTextTool(collection, itemData);
                    break;
                case app.enums.TOOL_TYPE.CHANGE_IMAGE:
                    result = this.initChangeImageTool(collection, itemData);
                    break;
            }*/
        }

        return result;
    }
}
