'use strict';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import { Group, Image as KonvaImage } from 'konva';

export class ColorByAreaBaseModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: options.type || app.enums.TOOL_TYPE.COLOR_BY_NUMBER,
            draggable: false,
            transformer: {
                enabled: false
            },
            required: options.required
        });

        this.navigateAfterInit = options.navigateAfterInit || false;
        this.data = options.data;
        this.areas = options.data.areas || [];
        this.additionalConfig = options.additionalConfig || null;
        this.controlsBlockEnabled = app.enums.COLOR_BY_NUMBER_CONTROLS_BLOCK;

        this.initialized = this.addToCanvas(options.data).then(() => {
            this.collection.handleSort(); //FIXME double draw call - issue with z-Index not properly handling on the fly
            this.redraw();

            if (this.navigateAfterInit) {
                this.editElement();
            }
        });

        return this;
    }

    addToCanvas (data) {
        const mainGroup = new Group();
        mainGroup.size(this.get('size'));
        mainGroup.position(this.get('position'));
        this.set('backStageItem', mainGroup);

        const frontGroup = new Group();
        frontGroup.size(this.get('size'));
        frontGroup.position(this.get('position'));
        this.set('frontStageItem', frontGroup);

        return this.initBaseImage(data.baseImage)
                    .then(() => { return this.initAreas(data.areas) });
    }

    initBaseImage (data) {
        return new Promise( (resolve) => {
            KonvaImage.fromURL(data.path, (baseImg) => {
                const mainGroup = this.get('backStageItem');

                this.set('baseImage', {
                    path: data.path,
                    image: baseImg
                });
                baseImg.size(this.get('size'));
                mainGroup.add(baseImg);

                this.collection.backStage.addElement(mainGroup);

                baseImg.off('click tap');
                baseImg.on('click tap', this.handleClickEvent.bind(this));

                const frontImg = baseImg.clone(); // copy of the image is required
                const frontGroup = this.get('frontStageItem');

                this.set('frontImage', {
                    path: data.path,
                    image: frontImg
                });
                frontImg.size(this.get('size'));
                frontGroup.add(frontImg);

                this.collection.frontStage.addElement(frontGroup);

                resolve();
            });
        });
    }

    initAreas (data) {
        var processArea = ((item) => {
			return new Promise((resolve) => {
			    let defaultFill = null;
			    if (item.defaultFill) {
			        defaultFill = {
                        type: app.enums.SWATCH_TYPE.COLOR,
                        value: item.defaultFill
                    };
                }
			    let model = {
                    id: item.id,
                    path: item.path,
                    title: item.title || '',
                    defaultFill: defaultFill || null,
                };

			    this.setAreaImage(model, item.fill || defaultFill || null).then((resModel) => {
			        if (resModel) {
			            this.trigger('areaImageAdded', resModel);
                    }
                    resolve(resModel);
                });
            });
		});
        const promises = data.map(function (area) {
			return processArea(area);
		});

        app.main.toggleOverlay(true);
		return Promise.all(promises).then((models) => {
			this.set('areas', models.filter(m => m !== null));
			this.redraw();
			app.main.toggleOverlay(false);
			return models;
		});
    }

    setAreaImage (model, fill) {
        return new Promise( (resolve) => {
            const data = this.data.areas.find(item => item.id === model.id);
            if (!data)
                resolve(null);

            let imageSrc = data.path;
            if (fill && fill.type === app.enums.SWATCH_TYPE.PATTERN && (data.patterns || []).hasOwnProperty(fill.id)) {
                imageSrc = data.patterns[fill.id];
            }

            const fillModelImage = (() => {
                model.image.clearCache();
                if (fill) {
                    model.fill = fill;
                    model.image.visible(true);
                    if (fill.type === app.enums.SWATCH_TYPE.COLOR) {
                        var rgb = BaseHelper.hexToRgb(fill.value) || {};
    
                        model.image.cache({
                            pixelRatio: Math.ceil(this.collection.maxZoom)
                        });
                        model.image.filters([Konva.Filters.RGBA]);
                        model.image.red(rgb.r);
                        model.image.green(rgb.g);
                        model.image.blue(rgb.b);
                        model.image.alpha(1);
                    }
                } else {
                    model.fill = null;
                    model.image.visible(false);
                }
            });

            if (model.image && (model.image.getImage().src === imageSrc || model.image.getImage().src === (window.location.origin + imageSrc))) {
                fillModelImage();
                resolve(model);
            } else {
                const img = new Image();
                img.onload = () => {
                    // destroy old image
                    if (model.image) {
                        model.image.destroy();
                    }
    
                    // create new image instead
                    const areaImg = new KonvaImage({
                        image: img,
                        size: this.get('size')
                    });
                    model.image = areaImg;

                    areaImg.off('click tap');
                    areaImg.on('click tap', this.handleClickEvent.bind(this));
                    
                    this.get('frontStageItem').add(model.image);
                    fillModelImage();
    
                    resolve(model);
                };
                img.onerror = () => {
                    resolve(null);
                };
                img.crossOrigin = 'Anonymous';
                img.src = imageSrc;
            }
        });
    }

    handleClickEvent (e) {
        if (app.router.currentRoute !== this.type) {
            this.editElement();
        }
    }

    editElement (route) {
        this.collection.removeTransformers();
        super.editElement(route);
    }

    /**
     * @inheritDoc
     * @param {Boolean} toDefault
     * @param {Function} callback
     */
    resetElement (toDefault = false, callback = null) {
        let areas = this.get('areas'),
            totalNum = areas.length,
            checkedNum = 0,
            pattern = null,
            origAreasData = this.areas;

        // take data from original model (not from popup's model)
        if (app.toolPopup && app.toolPopup.opened && app.toolPopup.origToolModel) {
            origAreasData = app.toolPopup.origToolModel.areas;
        }

        if (toDefault) {
            this.areas = [];
        }

        const resetArea = ((area) => {
            pattern = origAreasData.find(item => item.id === area.id);
            if (!pattern && area.defaultFill) {
                pattern = { fill: area.defaultFill };
            }
            if (pattern && !pattern.fill && pattern.defaultFill) {
                pattern.fill = {
                    type: app.enums.SWATCH_TYPE.COLOR,
                    value: pattern.defaultFill
                };
            }

            this.setAreaImage(area, pattern ? pattern.fill : null).then((areaModel) => {
                if (areaModel) {
                    areas[checkedNum] = areaModel;
                }
                if (++checkedNum < totalNum) {
                    resetArea(areas[checkedNum]);
                } else {
                    this.redraw();
                    if (typeof(callback) === 'function') {
                        callback(this.get('areas'));
                    }
                }
            });
        });

        resetArea(areas[0]);

        this.set('selectedSwatch', null);
    }

    convertToJSON () {
        let res = super.convertToJSON();

        Object.assign(res, {
            areas: this.get('areas').map((item) => {
                return {
                    id: item.id,
                    fill: item.fill ? item.fill.id : null
                };
            })
        });

        return res;
    }

    beforeConvertToImage () {
        const pixelRatio = Math.ceil(app.artboard.getAbsolutePixelRatio());
        this.get('areas').forEach((areaModel) => {
            if (areaModel.image.visible()) {
                areaModel.image.clearCache();
                areaModel.image.cache({
                    pixelRatio: pixelRatio
                });
            }
        });
    }

    destroyItems() {
        this.get('areas').forEach((area) => {
            area.image.clearCache();
            area.image.destroy();
        });
        // set width, height to 0 - see issue in Safari https://bugs.webkit.org/show_bug.cgi?id=195325
        this.get('baseImage').image.size({ width: 0, height: 0 });
        this.get('frontImage').image.size({ width: 0, height: 0 });
        this.get('baseImage').image.destroy();
        this.get('frontImage').image.destroy();

        super.destroyItems();
    }
}