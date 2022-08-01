'use strict';
import { Collection } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageHelper } from '/{{%VERSION%}}/js/Helpers/Image';
import { ImageModel } from '/{{%VERSION%}}/js/modules/AddImage/ImageModel';
import { TextModel } from '/{{%VERSION%}}/js/modules/AddText/TextModel';
import { CustomTextModel } from '/{{%VERSION%}}/js/modules/CustomText/CustomTextModel';
import { ChangeImageModel } from '/{{%VERSION%}}/js/modules/ChangeImage/ChangeImageModel';
import { ColorByNumberModel } from '/{{%VERSION%}}/js/modules/ColorByNumber/ColorByNumberModel';
import { ColorByAreaModel } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaModel';
import { PatchModel } from '/{{%VERSION%}}/js/modules/Patches/PatchModel';

export class ItemsCollection extends Collection {
    initialize (models, options) {
        this.setFrontBackStage(options.backStage, options.frontStage);
        this.setTransformers(null, null);
        this.allRendered = false;
        this.renderedComponents = [];
        this.redrawTimetout = 0;

        this.on('remove', this.redrawCanvas, this);
        this.on('remove', this.removeTransformers, this);
        this.on('sort', this.handleSort, this);
        return this;
    }

    /**
     * Assign Front and Back stages
     * @param {BackStageWrapper} backStage
     * @param {FrontStageWrapper} frontStage
     */
    setFrontBackStage (backStage, frontStage) {
        if (this.backStage) {
            this.backStage.stage.off('click tap');
        }

        this.backStage = backStage;
        this.frontStage = frontStage;

        this.backStage.stage.on('click tap', (e) => { this.handleBackStageClick(e);});
    }

    restoreSavedData (savedData) {
        this.allRendered = false;
        this.renderedComponents = [];

        savedData.forEach((item) => {
            this.parseFromJson(item);
        });
        this.sortLayersAfterRendering();
    }

    parseFromJson (data) {
        switch (data.type) {
            case app.enums.TOOL_TYPE.IMAGE:
                if (data.path || data.src) {
                    this.renderedComponents.push(this.initImageModel(data.path || data.src, data));
                }
                break;
            case app.enums.TOOL_TYPE.TEXT:
                this.renderedComponents.push(this.parseText(data.name, data));
                break;
            case app.enums.TOOL_TYPE.COLOR_BY_NUMBER:
                this.renderedComponents.push(this.initColorByNumber(data));
                break;
            case app.enums.TOOL_TYPE.COLOR_BY_AREA:
                this.renderedComponents.push(this.initColorByArea(data));
                break;
            case app.enums.TOOL_TYPE.CUSTOM_TEXT:
                this.renderedComponents.push(this.initCustomText(data));
                break;
            case app.enums.TOOL_TYPE.CHANGE_IMAGE:
                this.renderedComponents.push(this.initChangeImage(data));
                break;
            case app.enums.TOOL_TYPE.PATCHES_LIBRARY:
            case app.enums.TOOL_TYPE.CUSTOM_PATCH:
            case app.enums.TOOL_TYPE.CUSTOM_EMBROIDERY:
                if ((data.path || data.image) && data.placement) {
                    this.renderedComponents.push(this.initPatchModel(data.path || data.image, data, false));
                }
                break;
        }
    }

    /**
     * Sort Layers based on zIndex & redraw application
     */
    sortLayersAfterRendering() {
        if (this.renderedComponents.length) {
            Promise.all(this.renderedComponents)
            .then(() => {
                this.models.sort((a, b) => {
                    const order1 = a.additionalConfig ? a.additionalConfig.zIndex : (a.get('backStageItem') ? a.get('backStageItem').zIndex() : 0);
                    const order2 = b.additionalConfig ? b.additionalConfig.zIndex : (b.get('backStageItem') ? b.get('backStageItem').zIndex() : 0);
                    return (order1 < order2) ? 1 : -1;
                });
                this.trigger('reset');
                return this;
            })
            .then(() => {
                this.allRendered = true;
                this.trigger('items:rendered');
            });
        } else {
            this.allRendered = true;
            this.trigger('items:rendered');
        }
    }

    initImageModel (image, additionalConfig = null) {
        return ImageHelper.parseImage(image)
            .then(attributes => {
                Object.assign(attributes, {
                    backStageItem : null,
                    frontStageItem : null,
                    selectedSwatch: null
                });
                const model = new ImageModel(attributes, {
                    collection : this,
                    additionalConfig,
                    navigateAfterInit: false
                });

                return this.add(model);
            });
    }

    initChangeImage (additionalConfig = null) {
        let model = this.findModelByKey('type', app.enums.TOOL_TYPE.CHANGE_IMAGE);
        let data = app.config.tools.customImageChange;

        if (!model && data) {
            const imagePath = additionalConfig ? additionalConfig.path : data.image;
            const imageName = additionalConfig ? additionalConfig.name : imagePath.substring(imagePath.lastIndexOf('/')+1);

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
                collection: this,
                data,
                required: app.config.tools.customImageChange.required || false,
                additionalConfig,
                navigateAfterInit: app.config.tools.customImageChange.navigateAfterInit || false
            });
            this.add(model);
        }

        return model;
    }

    parseText (text, additionalConfig = null) {
        return new Promise((resolve) => {
            const attributes = {
                type : app.enums.TOOL_TYPE.TEXT,
                name : text,
                backStageItem : null,
                frontStageItem : null,
                fontSize : 42
            };

            if(additionalConfig) {
                Object.assign(attributes, additionalConfig.textStyles);
            }

            const model = new TextModel(attributes, {
                collection : this,
                additionalConfig
            });
            resolve(this.add(model));
        });
    }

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
            name : 'Color Areas',
            size : data.baseImage.size,
            position : data.baseImage.position,
            baseImage : null,
            areas : [],
            backStageItem : null,
            frontStageItem : null
        };

        return {
            attributes: attributes,
            data: data,
            navigateAfterInit: navigateAfterInit,
            required: required
        };
    }

    initColorByNumber (additionalConfig = null) {
        let model = this.findModelByKey('type', app.enums.TOOL_TYPE.COLOR_BY_NUMBER);

        if (!model) {
            const modelData = this.getColorByAreaModelData(app.enums.TOOL_TYPE.COLOR_BY_NUMBER, app.config.tools.colorByNumber, additionalConfig);

            model = new ColorByNumberModel(modelData.attributes, {
                collection : this,
                data : modelData.data,
                required: modelData.required,
                navigateAfterInit: modelData.navigateAfterInit,
                additionalConfig: additionalConfig
            });
            this.add(model);
        }

        return model;
    }

    initColorByArea (additionalConfig = null) {
        let model = this.findModelByKey('type', app.enums.TOOL_TYPE.COLOR_BY_AREA);

        if (!model) {
            const modelData = this.getColorByAreaModelData(app.enums.TOOL_TYPE.COLOR_BY_AREA, app.config.tools.colorByArea, additionalConfig);

            model = new ColorByAreaModel(modelData.attributes, {
                collection : this,
                data : modelData.data,
                required: modelData.required,
                navigateAfterInit: modelData.navigateAfterInit,
                additionalConfig: additionalConfig
            });
            this.add(model);
        }

        return model;
    }

    initCustomText (additionalConfig = null) {
        let model = this.findModelByKey('type', app.enums.TOOL_TYPE.CUSTOM_TEXT);

        if (!model) {
            const isAdmin = app.config.admin;
            let initConfig = isAdmin ? app.config.tools.adminCustomText : app.config.tools.customText;
            if (!initConfig.params) {
                initConfig.params = {
                    scale: 1,
                    offset: { x: 0, y: 0 }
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
                    x: item.x !== null ? item.x : (i * parseInt(this.frontStage.getWorkingArea().width / initConfig.items.length)),
                    y: item.y !== null ? item.y : 10
                });
            });

            let attributes = {
                name : items.map((item) => item.text).join(''),
                style : initConfig.style,
                items : items,
                image: isAdmin ? null : (initConfig.image || null),
                scale: { x: initConfig.params.scale, y: initConfig.params.scale },
                offset: initConfig.params.offset,
                backStageItem : null,
                frontStageItem : null
            };
            model = new CustomTextModel(attributes, {
                collection : this,
                required: initConfig.required || false,
                additionalConfig: additionalConfig,
                isAdmin: isAdmin,
                navigateAfterInit: app.config.tools.customText.navigateAfterInit || false
            });
            this.add(model);
        }

        return model;
    }

    initPatchModel (image, additionalConfig = null, navigateAfterInit = false) {
        return new Promise((resolve, reject) => {
            ImageHelper.parseImage(image)
                .then(attributes => {
                    Object.assign(attributes, {
                        backStageItem : null,
                        frontStageItem : null,
                        selectedSwatch: null
                    });
                    const model = new PatchModel(attributes, {
                        collection : this,
                        type: additionalConfig.type,
                        additionalConfig,
                        navigateAfterInit: navigateAfterInit
                    });

                    model.initialized.then(() => {
                        this.add(model);
                        resolve(model);
                    })
                    .catch((error) => reject(error));
                })
                .catch((error) => reject(error));
        });
    }

    initAdminImages (imagesConf = null) {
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
                name : imageConf.name,
                size : imageConf.size,
                type : app.enums.TOOL_TYPE.IMAGE,
                date : Date.now(),
                image : null,
                backStageItem : null,
                frontStageItem : null,
                selectedSwatch: null
            };

            const imgPromise = ImageHelper.readImageFromUrl(imageConf.path).then(target => {
                attributes.image = target.result;

                const model = new ImageModel(attributes, {
                    collection : this,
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

                this.add(model);
            });
            this.renderedComponents.push(imgPromise);
        });

        this.sortLayersAfterRendering();
    }

    initAdminCustomText (config) {
        let model = this.findModelByKey('type', app.enums.TOOL_TYPE.CUSTOM_TEXT);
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
                name : "Change Text image",
                type : app.enums.TOOL_TYPE.IMAGE,
                date : Date.now(),
                image : imageConf.path,
                backStageItem : null,
                frontStageItem : null,
                selectedSwatch: null
            };
            const imageModel = new ImageModel(attributes, {
                collection : this,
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

            this.add(imageModel);
            return imageModel;
        };

        if (config.image && config.image.path) {
            const imgModel = addImage(config.image);
        }

        return this.initCustomText();
    }

    handleBackStageClick (e) {
        if (e.target === this.backStage.stage) {
            this.removeTransformers();

            app.artboard.trigger('destroyPinch');

            // Navigate to the homepage except specific pages
            const skipRoutes = [ app.router.ROUTE_PATH.MAIN ];
            if (app.router.ROUTE_PATH.hasOwnProperty('CREATIONS')) {
                skipRoutes.push(app.router.ROUTE_PATH.CREATIONS);
            }
            if (skipRoutes.indexOf(app.router.currentRoute) === -1) {
                app.main.navigateHome();
            }
        }
    }

    getTransformers () {
        const transformers = [
            this.backTransformer,
            this.frontTransformer
        ];

        return transformers.filter(tran => tran != null);
    }
    setTransformers (backTransformer, frontTransformer) {
        this.backTransformer = backTransformer;
        this.frontTransformer = frontTransformer;
    }
    updateTransformers () {
        this.getTransformers().forEach((trans) => trans.forceUpdate());
    }
    removeTransformers (skipRedraw) {
        const transformers = this.getTransformers();

        transformers.forEach((transf) => {
            transf.trigger('customDestroy');
            transf.destroy();
        });
        this.setTransformers(null, null);

        if (!skipRedraw) {
            this.redrawCanvas();
        }
    }

    redrawCanvas () {
        window.clearTimeout(this.redrawTimetout);
        this.redrawTimetout = window.setTimeout(() => {
            this.backStage.stage.batchDraw();
            this.frontStage.stage.batchDraw();
        }, app.main.isMobile() ? 10 : 0);
    }
    handleSort () {
        this.removeTransformers(true);

        let index = this.models.length - 1;
        this.models.forEach((model) => { //basically a this.invoke call
            model.setZIndex(index);
            --index;
        });
        this.redrawCanvas();
    }
    clear () {
        const models = [...this.models];
        models.forEach((model) => {
            if(model.required) {
                model.resetElement(true);
            } else {
                model.deleteElement({ silent: true });
            }
        });
    }
    convertToJSON () {
        const models = [...this.models];
        return models.map((model) => model.convertToJSON() );
    }

    addMethod () {
        return Array.prototype.unshift;
    }

    destroy () {
        this.backStage.stage.off('click tap');

        super.destroy();
    }
}
