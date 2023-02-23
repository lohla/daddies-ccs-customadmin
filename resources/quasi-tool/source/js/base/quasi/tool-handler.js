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

export class QuasiToolHandler extends ToolHandler {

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
            }
        }

        return result;
    }

    /**
     * Initialize AI Image tool model
     * @param {ItemsCollection} collection
     * @param {String} image
     * @param {Object|null} additionalConfig
     * @return {Promise<ImageModel>}
     */
    initAiImageModel (collection, image, additionalConfig = null, navigateAfterInit = false) {
        return new Promise((resolve) => {
            ImageHelper.parseImage(image)
                .then(attributes => {
                    Object.assign(attributes, {
                        backStageItem: null,
                        frontStageItem: null
                    });
                    const model = new AiImageModel(attributes, {
                        collection: collection,
                        additionalConfig,
                        navigateAfterInit
                    });

                    model.initialized.then(() => {
                        collection.add(model);
                        resolve(model);
                    });
                });
        });
    }

    /**
     * Initialize ColorByNumber tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @return {Promise<ColorByNumberModel>}
     */
    initColorByNumber (collection, additionalConfig = null) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.COLOR_BY_NUMBER);

            if (!model) {
                const modelData = this.getColorByAreaModelData(app.enums.TOOL_TYPE.COLOR_BY_NUMBER, app.config.tools.colorByNumber, additionalConfig);

                model = new ColorByNumberModel(modelData.attributes, {
                    collection: collection,
                    data: modelData.data,
                    required: modelData.required,
                    navigateAfterInit: modelData.navigateAfterInit,
                    additionalConfig: additionalConfig
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model);
                });
            }

            resolve(model);
        });
    }

    /**
     * Initialize ColorByArea tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @return {Promise<ColorByAreaModel>}
     */
    initColorByArea (collection, additionalConfig = null) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.COLOR_BY_AREA);

            if (!model) {
                const modelData = this.getColorByAreaModelData(app.enums.TOOL_TYPE.COLOR_BY_AREA, app.config.tools.colorByArea, additionalConfig);

                model = new ColorByAreaModel(modelData.attributes, {
                    collection: collection,
                    data: modelData.data,
                    required: modelData.required,
                    navigateAfterInit: modelData.navigateAfterInit,
                    additionalConfig: additionalConfig
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model);
                });
            }

            resolve(model);
        });
    }

    /**
     * Generate ColorByNumber tool model data
     * @param {String} type
     * @param {Object} toolConfig
     * @param {Object|null} additionalConfig
     * @return {Object}
     */
    getColorByAreaModelData (type, toolConfig, additionalConfig = null) {
        let data = JSON.parse(JSON.stringify(toolConfig.data));
        let navigateAfterInit = toolConfig.navigateAfterInit || false;
        let required = toolConfig.required || false;

        if (additionalConfig) {
            data.baseImage.size = additionalConfig.size;
            data.baseImage.position = additionalConfig.position;
            data.areas.forEach((area) => {
                if (type === app.enums.TOOL_TYPE.COLOR_BY_NUMBER && area.defaultFill) {
                    area.defaultFill = null;
                }

                const saved = (additionalConfig.areas || []).find(a => a.id === area.id);
                if (saved && saved.fill) {
                    area.fill = (toolConfig.swatches || []).find(s => s.id === saved.fill);
                }
            });

            if (additionalConfig.hasOwnProperty('navigateAfterInit')) {
                navigateAfterInit = additionalConfig.navigateAfterInit;
            }
            if (additionalConfig.hasOwnProperty('required')) {
                required = additionalConfig.required;
            }
        } else if (type === app.enums.TOOL_TYPE.COLOR_BY_NUMBER) {
            data.areas.forEach((area) => {
                area.defaultFill = null;
            });
        }

        let attributes = {
            name: 'Color Areas',
            size: data.baseImage.size,
            position: data.baseImage.position,
            baseImage: null,
            areas: [],
            backStageItem: null,
            frontStageItem: null
        };

        return {
            attributes: attributes,
            data: data,
            navigateAfterInit: navigateAfterInit,
            required: required
        };
    }

    /**
     * Initialize ChangeText tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @return {Promise<CustomTextModel>}
     */
    initChangeTextTool (collection, additionalConfig = null) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.CUSTOM_TEXT);

            if (!model) {
                const isAdmin = !!app.config.admin;
                let initConfig = isAdmin ? app.config.tools.adminCustomText : app.config.tools.customText;
                if (!initConfig.params) {
                    initConfig.params = {
                        scale: 1,
                        offset: {x: 0, y: 0}
                    };
                }
                if (initConfig.params.scale === null)
                    initConfig.params.scale = 1;
                if (initConfig.params.offset.x === null)
                    initConfig.params.offset.x = 0;
                if (initConfig.params.offset.y === null)
                    initConfig.params.offset.y = 0;

                let items = [];
                initConfig.items.forEach((item, i) => {
                    items.push({
                        text: additionalConfig && additionalConfig.items && additionalConfig.items.hasOwnProperty(i) ? additionalConfig.items[i] : item.text,
                        initText: item.text,
                        x: item.x !== null ? item.x : (i * parseInt(collection.frontStage.getWorkingArea().width / initConfig.items.length)),
                        y: item.y !== null ? item.y : 10
                    });
                });

                let attributes = {
                    name: items.map((item) => item.text).join(''),
                    style: initConfig.style,
                    items: items,
                    image: isAdmin ? null : (initConfig.image || null),
                    scale: {x: initConfig.params.scale, y: initConfig.params.scale},
                    offset: initConfig.params.offset,
                    backStageItem: null,
                    frontStageItem: null
                };
                model = new CustomTextModel(attributes, {
                    collection: collection,
                    required: initConfig.required || false,
                    additionalConfig: additionalConfig,
                    isAdmin: isAdmin,
                    navigateAfterInit: app.config.tools.customText.navigateAfterInit || false
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model);
                });
            }

            resolve(model);
        });
    }

    /**
     * Initialize ChangeImage tool model
     * @param {ItemsCollection} collection
     * @param {Object|null} additionalConfig
     * @return {Promise<ChangeImageModel>}
     */
    initChangeImageTool (collection, additionalConfig = null) {
        return new Promise((resolve) => {
            let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.CHANGE_IMAGE);
            let data = app.config.tools.customImageChange;

            if (!model && data) {
                const imagePath = additionalConfig ? additionalConfig.path : data.image;
                const imageName = additionalConfig ? additionalConfig.name : imagePath.substring(imagePath.lastIndexOf('/') + 1);

                let attributes = {
                    name: imageName,
                    frame: data.framePath || null,
                    frameSize: data.frameSize || null,
                    framePosition: data.framePosition || null,
                    path: imagePath || null,
                    image: imagePath || null,
                    imagePosition: data.imagePosition || null,
                    imageSize: data.imageSize || null,
                    backStageItem: null,
                    frontStageItem: null
                };

                model = new ChangeImageModel(attributes, {
                    collection: collection,
                    data: data,
                    required: data.required || false,
                    additionalConfig: additionalConfig,
                    navigateAfterInit: data.navigateAfterInit || false
                });
                collection.add(model);

                model.initialized.then(() => {
                    resolve(model);
                });
            }

            resolve(model);
        });
    }

    /**
     * Initialize instrument to set tool position, size via Admin Product edit page
     * @param {ItemsCollection} collection
     * @param {Array|null} imagesConf
     */
    initAdminImages (collection, imagesConf = null) {
        (imagesConf || []).forEach((imageConf) => {
            let additionalConfig = {
                controlsBlockEnabled: {
                    rotate: false,
                    change: false
                },
                zIndex: imageConf.zIndex || 0
            };
            if (imageConf.size) {
                additionalConfig.size = imageConf.size;
            }
            if (imageConf.scale) {
                additionalConfig.scale = imageConf.scale;
            }
            if (imageConf.position) {
                additionalConfig.position = imageConf.position;
            } else {
                additionalConfig.center = true;
            }
            let attributes = {
                name: imageConf.name,
                size: imageConf.size,
                type: app.enums.TOOL_TYPE.IMAGE,
                date: Date.now(),
                image: null,
                backStageItem: null,
                frontStageItem: null,
                selectedSwatch: null
            };

            const imgPromise = ImageHelper.readImageFromUrl(imageConf.path).then(target => {
                attributes.image = target.result;

                const model = new ImageModel(attributes, {
                    collection : collection,
                    additionalConfig,
                    required: true,
                    draggable: true,
                    transformer: {
                        enabled: true,
                        config: {
                            rotateEnabled: false,
                            resizeEnabled: true,
                            removeEnabled: false
                        }
                    },
                    navigateAfterInit: true
                });

                collection.add(model);
            });
            collection.renderedComponents.push(imgPromise);
        });

        collection.sortLayersAfterRendering();
    }

    /**
     * Initialize Admin Change Text tool
     * @param {ItemsCollection} collection
     * @param {Object} config
     */
    initAdminCustomText (collection, config) {
        let model = collection.findModelByKey('type', app.enums.TOOL_TYPE.CUSTOM_TEXT);
        if (model) {
            return model;
        }

        const addImage = (imageConf) => {
            let additionalConfig = {
                controlsBlockEnabled: {
                    rotate: false,
                    change: false
                }
            };
            if (imageConf.size && imageConf.size.width && imageConf.size.height) {
                additionalConfig.size = imageConf.size;
            }
            if (imageConf.position && imageConf.position.x && imageConf.position.y) {
                additionalConfig.position = imageConf.position;
            } else {
                additionalConfig.center = true;
            }

            const attributes = {
                name: "Change Text image",
                type: app.enums.TOOL_TYPE.IMAGE,
                date: Date.now(),
                image: imageConf.path,
                backStageItem: null,
                frontStageItem: null,
                selectedSwatch: null
            };
            const imageModel = new ImageModel(attributes, {
                collection : collection,
                additionalConfig,
                required: true,
                draggable: true,
                transformer: {
                    enabled: true,
                    config: {
                        rotateEnabled: false,
                        resizeEnabled: true,
                        removeEnabled: false
                    }
                },
                navigateAfterInit: false
            });

            collection.add(imageModel);
            return imageModel;
        };

        if (config.image && config.image.path) {
            const imgModel = addImage(config.image);
        }

        return this.initChangeTextTool(collection);
    }
}
