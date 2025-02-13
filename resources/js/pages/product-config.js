const adminQuasiTool = require('../components/admin-quasi-tool.js');
require('../components/admin-data-table.js');

/**
 * Init "Product Configuration" page controls
 * @param {object} form
 * @param {object} toolsConfig
 * @param {object} previewRequest
 */
class ProductConfigPage extends adminQuasiTool {
    constructor(form, toolsConfig, previewRequest) {
        super();

        this.form = form;
        this.formFields = {
            canvasType: $('#quasi_canvas_type', form),
            direction: $('#quasi_init_direct', form),
            bgColor: $('#quasi_init_back_color', form),
            layersList: $('#quasi_show_layers_list', form),
            bgTool: $('#quasi_enable_background', form),
            exportWithBg: $('#quasi_export_with_background', form),
            addImageTool: $('#quasi_enable_add_image', form),
            addTextTool: $('#quasi_enable_add_text', form),
            cbnTool: $('#quasi_color_by_number', form),
            imageLibTool: $('#quasi_image_library', form),
            collabTool: $('#quasi_special_collab', form),
            changeTextTool: $('#quasi_change_text', form),
            changeImageTool: $('#quasi_change_image', form),
            aiImageTool: $('#quasi_ai_image', form),

            topEnabled: $('#quasi_custom_top_enabled', form),
            topAddImageTool: $('#quasi_top_add_image', form),
            topAddTextTool: $('#quasi_top_add_text', form),
            topImageLibTool: $('#quasi_top_image_library', form),
            topAiImageTool: $('#custom_top_ai_image', form),

            patchesEnabled: $('#patches_enabled', form),
            patchesCanvasType: $('#patches_canvas_type', form),
            patchesBgTool: $('#patches_enable_background', form),
            patchesCustomTool: $('#patches_custom_tool', form),
            patchesLibTool: $('#patches_library_tool', form),

            embroideryEnabled: $('#embroidery_enabled', form),
            embroideryCanvasType: $('#embroidery_canvas_type', form),
            embroideryBgTool: $('#embroidery_enable_background', form),
            embroideryTextTool: $('#embroidery_text_tool', form),
            embroideryIconsTool: $('#embroidery_icons_tool', form),
            embroideryColorsTable: $('#embroidery-colors-table', form),
        };
        this.toolsConfig = toolsConfig;
        this.previewRequest = previewRequest;

        this.initPrepopulating();
        this.initPreviewButtons();

        this.initColorByNumber(this.toolsConfig.colorByNumber);
        this.initChangeText(this.toolsConfig.changeText);
        this.initChangeImage(this.toolsConfig.changeImage);
        this.initSimpleToolWithConfig(this.formFields.imageLibTool);
        this.initSimpleToolWithConfig(this.formFields.aiImageTool);
        this.initSimpleToolWithConfig(this.formFields.topImageLibTool);
        this.initSimpleToolWithConfig(this.formFields.topAiImageTool);
        this.initSimpleToolWithConfig(this.formFields.patchesLibTool);
        this.initSimpleToolWithConfig(this.formFields.embroideryTextTool);
        this.initSimpleToolWithConfig(this.formFields.embroideryIconsTool);

        this.initColorsTable(this.formFields.embroideryColorsTable);
    }

    /*----- Basic Custom Fields -----*/
    initPrepopulating() {
        const typeField = this.formFields.canvasType;

        let map = {};
        map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '',
            layersList: '1',
            bgTool: '1',
            addImageTool: '1',
            addTextTool: '1',
            exportWithBg: true
        };
        map[this.quasiTool.BaseEnums.TYPE.CRUISER] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.MINIDECK] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.DROP_THROUGH] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.PINTAIL] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.SHP1_SHAPE] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.EGG1_SHAPE] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
        map[this.quasiTool.BaseEnums.TYPE.GRIPTAPE] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '#000000',
            layersList: '1',
            bgTool: '1',
            addImageTool: '1',
            addTextTool: '1',
            exportWithBg: true
        };
        map[this.quasiTool.BaseEnums.TYPE.TSHIRT] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '',
            layersList: '1',
            bgTool: '1',
            addImageTool: '0',
            addTextTool: '0',
            exportWithBg: false
        };
        map[this.quasiTool.BaseEnums.TYPE.TSHIRT_BACK] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
        map[this.quasiTool.BaseEnums.TYPE.TSHIRT_FULL] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
        map[this.quasiTool.BaseEnums.TYPE.TSHIRT_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
        map[this.quasiTool.BaseEnums.TYPE.HOODIE] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '',
            layersList: '1',
            bgTool: '1',
            addImageTool: '0',
            addTextTool: '0',
            exportWithBg: false
        };
        map[this.quasiTool.BaseEnums.TYPE.HOODIE_BACK] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
        map[this.quasiTool.BaseEnums.TYPE.HOODIE_FULL] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
        map[this.quasiTool.BaseEnums.TYPE.HOODIE_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
        map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '',
            layersList: '1',
            bgTool: '1',
            addImageTool: '0',
            addTextTool: '0',
            exportWithBg: false
        };
        map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_BACK] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
        map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_FULL] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
        map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
        map[this.quasiTool.BaseEnums.TYPE.PANTS] = {
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            bgColor: '',
            layersList: '1',
            bgTool: '1',
            addImageTool: '1',
            addTextTool: '1',
            exportWithBg: true
        };

        typeField.on('change', () => {
            const typeConf = map[typeField.val()] || {};
            for (let fieldName in typeConf) {
                const formField = this.formFields[fieldName];
                if (formField.is('input[type="checkbox"]')) {
                    formField.attr('checked', typeConf[fieldName]);
                } else {
                    formField.val(typeConf[fieldName]);
                }
            }
        });

        // Top Graphic
        this.formFields.topEnabled.on('change', () => {
            const enabled = this.formFields.topEnabled.val();
            this.formFields.topAddImageTool.val(enabled);
            this.formFields.topAddTextTool.val(enabled);
            if (!enabled || enabled !== '1') {
                this.formFields.topImageLibTool.val("").trigger('change');
                this.formFields.topAiImageTool.val("").trigger('change');
            }
        });

        // Patches
        this.formFields.patchesEnabled.on('change', () => {
            const enabled = this.formFields.patchesEnabled.val();
            this.formFields.patchesBgTool.val(enabled);
            this.formFields.patchesCustomTool.val(enabled);
            if (!enabled || enabled !== '1') {
                this.formFields.patchesCanvasType.val("").trigger('change');
                this.formFields.patchesLibTool.val("").trigger('change');
            } else {
                if (!this.formFields.patchesCanvasType.val()) {
                    const firstType = this.formFields.patchesCanvasType.children().eq(1);
                    this.formFields.patchesCanvasType.val(firstType.val());
                }
            }
        });

        // Embroidery
        this.formFields.embroideryEnabled.on('change', () => {
            const enabled = this.formFields.embroideryEnabled.val();
            this.formFields.embroideryBgTool.val(enabled);
            this.formFields.embroideryTextTool.val(enabled).trigger('change');
            if (!enabled || enabled !== '1') {
                this.formFields.embroideryCanvasType.val("").trigger('change');
                this.formFields.embroideryIconsTool.val("").trigger('change');
            } else {
                if (!this.formFields.embroideryCanvasType.val()) {
                    const firstType = this.formFields.embroideryCanvasType.children().eq(1);
                    this.formFields.embroideryCanvasType.val(firstType.val());
                }
            }
        });
    }

    initPreviewButtons () {
        $('a.show-preview-btn', this.form).on('click', (e) => {
            e.preventDefault();

            const btn = $(e.currentTarget);
            const isTopGraphic = btn.data('tool-type') === 'top-graphic';
            const fieldToCheck = isTopGraphic ? this.formFields.topEnabled : this.formFields.canvasType;
            if (this.validateRequiredField(fieldToCheck)) {
                this.openQuasiPreview(isTopGraphic, btn);
            }
        });
    }

    initCustomFieldEdit (obj) {
        obj.fields.row = obj.fields.select.next('.quasi-tool-config');

        obj.fields.select.on('change', () => {
            if (obj.clearFunc) {
                obj.clearFunc(obj);
            }
            this.setCustomFieldRequiredClass(obj);
        });

        if (obj.fields.editLink) {
            obj.fields.editLink.on('click', (e) => {
                e.preventDefault();

                const type = this.validateSelectedType();
                if (!type)
                    return;

                const val = this.validateRequiredField(obj.fields.select);
                if (!val)
                    return;

                const config = obj.configFunc(type, obj.fields, obj.data);
                if (config) {
                    this.openCustomizationPopup(config, (dataArr, toolCallback) => {
                        obj.exportFunc(obj, dataArr, toolCallback);
                    });
                }
            });
        }

        this.setCustomFieldRequiredClass(obj);
    }
    setCustomFieldRequiredClass (obj) {
        const isRequired = !!obj.fields.select.val();
        for (let fieldsName in obj.fields) {
            if (!obj.fields[fieldsName].is('input'))
                continue;
            isRequired ?
                obj.fields[fieldsName].attr('required', '') :
                obj.fields[fieldsName].removeAttr('required');
        }

        obj.fields.row.toggleClass('visually-hidden', !isRequired);
    }

    validateRequiredField(field) {
        const val = field.val();

        if (!val || (field.is('select') && val === '0')) {
            const label = $('label[for="' + field.attr('id') + '"]', this.form).text();
            window.messageModal('alert', { message: 'Please select "' + label + '" first' });
            return false;
        }

        return val;
    }
    validateSelectedType() {
        return this.validateRequiredField(this.formFields.canvasType);
    }

    /*----- Quasi Preview -----*/
    openQuasiPreview (isTopGraphic, btn) {
        const spinner = $('.spinner-border', btn);

        const formData = new FormData(this.form[0]);
        formData.delete('_method');
        if (isTopGraphic) {
            formData.append('isTopGraphic', isTopGraphic);
        }

        $.ajax({
            type: 'POST',
            url: this.previewRequest.url,
            data: formData,
            cache: false,
            processData: false,
            contentType: false,
            dataType: "json",
            headers: this.previewRequest.headers || {},
            beforeSend: () => {
                spinner.removeClass('d-none');
            },
            success: (config) => {
                config.items = [];
                if (config.tools.backgroundSelector && config.tools.backgroundSelector.type === this.quasiTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
                    config.tools.backgroundSelector.type = this.quasiTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE;
                }
                if (!config.background) {
                    config.background = '#ffffff';
                }

                this.openCustomizationPopup(config, (dataArr, toolCallback) => {
                    toolCallback();
                    this.closeCustomizationPopup();
                });
            },
            error: (err) => {
                let errorMsg = "Can't open preview. ";
                if (err.responseJSON && err.responseJSON.message) {
                    errorMsg += 'Details: ' + err.responseJSON.message;
                } else {
                    errorMsg += 'Please try again later or contact administrator.';
                }
                window.messageModal('alert', { message: errorMsg });
            },
            complete: () => {
                spinner.addClass('d-none');
            }
        });

    }

    /*----- Image Library, Special Collab -----*/
    initSimpleToolWithConfig (selectElem) {
        const obj = {
            fields: {
                select: selectElem
            },
            data: {}
        };
        this.initCustomFieldEdit(obj);
    }

    /*----- Color By Number -----*/
    initColorByNumber (data) {
        const container = this.formFields.cbnTool.closest('.form-group');
        const obj = {
            fields: {
                select: this.formFields.cbnTool,
                editLink: $('.configure-link', container),
                posX: $('#color_by_number_x', container),
                posY: $('#color_by_number_y', container),
                sizeW: $('#color_by_number_w', container),
                sizeH: $('#color_by_number_h', container)
            },
            preview: {
                imgInp: $('#quasi_preview_image', container),
                showCheckbox: $('#quasi_show_preview_image_check', container)

            },
            data: data,
            configFunc: this._getColorByNumberConfig.bind(this),
            clearFunc: this._clearColorByNumber.bind(this),
            exportFunc: this._exportColorByNumber.bind(this)
        };
        this.initCustomFieldEdit(obj);

        // show "Use as Initial Preview Image" for T-Shirt|Hoodie|Long-Sleeve only
        const changeTypeFunc = () => {
            const type = this.formFields.canvasType.val(),
                checkboxRow = obj.preview.showCheckbox.parent(),
                checkboxVis = type === this.quasiTool.BaseEnums.TYPE.TSHIRT
                    || type === this.quasiTool.BaseEnums.TYPE.HOODIE
                    || type === this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE
                    || type === this.quasiTool.BaseEnums.TYPE.TSHIRT_BACK
                    || type === this.quasiTool.BaseEnums.TYPE.HOODIE_BACK
                    || type === this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_BACK;

            checkboxRow.toggleClass('visually-hidden', !checkboxVis);
            if (!checkboxVis) {
                obj.preview.showCheckbox.attr('checked', null).trigger('change');
            }
        }
        this.formFields.canvasType.on('change', changeTypeFunc);
        changeTypeFunc()
    }
    _getColorByNumberConfig (type, fields, data) {
        const inpVal = fields.select.val();
        let baseImg = null;

        if ((data || {}).hasOwnProperty(inpVal)) {
            baseImg = data[inpVal].data.baseImage.path || null;
        }

        if (!baseImg) {
            window.messageModal('alert', { message: 'Config for selected Color by Number Tool is invalid'});
            return null;
        }

        const posX = parseInt(fields.posX.val());
        const posY = parseInt(fields.posY.val());
        const sizeW = parseInt(fields.sizeW.val());
        const sizeH = parseInt(fields.sizeH.val());

        const config = {
            type: type,
            admin: {
                title: "Color By Number",
                instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup desired image view</p><p>Step 2. Hit &quotComplete&quot button to save your changes.</p>"
            },
            direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            background: this.formFields.bgColor.val() || '',
            tools: {
                artboardDirection: false,
                layersList: false,
                backgroundSelector: null,
                addImage: false,
                addText: false,
                colorByNumber: false,
                itemsLibrary: false,
                collabConfig: false,
                artistSeries: false,
                customText: false,
                customImageChange: false,
                adminImages: [{
                    name: "Color By Number",
                    path: baseImg,
                    position: !isNaN(posX) && !isNaN(posY) ? { x: posX, y: posY } : null,
                    size: !isNaN(sizeW) && !isNaN(sizeH) ? { width: sizeW, height: sizeH } : null,
                    zIndex: 0
                }]
            },
            items: []
        };
        return config;
    }
    _clearColorByNumber (obj) {
        obj.fields.posX.val('');
        obj.fields.posY.val('');
        obj.fields.sizeW.val('');
        obj.fields.sizeH.val('');
        obj.preview.imgInp.val('');
        obj.preview.showCheckbox.attr('checked', null).trigger('change');
    }
    _exportColorByNumber (obj, data, toolCallback) {
        const dataArr = (data || {}).productData;
        const model = (dataArr || [])[0].model.items[0];
        const size = {
            width: model.size.width * model.scale.x,
            height: model.size.height * model.scale.y
        };

        obj.fields.posX.val(parseInt(model.position.x));
        obj.fields.posY.val(parseInt(model.position.y));
        obj.fields.sizeW.val(parseInt(size.width));
        obj.fields.sizeH.val(parseInt(size.height));
        obj.preview.imgInp.val(dataArr[0].images[0].src);

        toolCallback();
        this.closeCustomizationPopup();
    }

    /*----- Change Text -----*/
    initChangeText (data) {
        const container = this.formFields.changeTextTool.closest('.form-group');
        const obj = {
            fields: {
                select: this.formFields.changeTextTool,
                editLink: $('.configure-link', container),
                offsetX: $('#change_text_x', container),
                offsetY: $('#change_text_y', container),
                scale: $('#change_text_scale', container)
            },
            data: data,
            configFunc: this._getChangeTextConfig.bind(this),
            clearFunc: this._clearChangeText.bind(this),
            exportFunc: this._exportChangeText.bind(this)
        };
        this.initCustomFieldEdit(obj);
    }
    _getChangeTextConfig (type, fields, data) {
        const inpVal = fields.select.val();
        let previewImg = null;

        if ((data || {}).hasOwnProperty(inpVal)) {
            previewImg = data[inpVal].params.preview || null;
        }

        if (!previewImg) {
            window.messageModal('alert', { message: 'Config for selected Change Text Tool is invalid' });
            return null;
        }

        const posX = parseInt(fields.offsetX.val());
        const posY = parseInt(fields.offsetY.val());
        const scale = parseFloat(fields.scale.val()) || 1;
        const initSize = this.quasiTool.BaseEnums.STAGE.UNDEFINED.SIZE_INIT;

        const config = {
            type: type,
            admin: {
                title: "Change Text",
                instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup desired image view</p><p>Step 2. Hit &quotComplete&quot button to save your changes.</p>"
            },
            direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            background: this.formFields.bgColor.val() || '',
            tools: {
                artboardDirection: false,
                layersList: false,
                backgroundSelector: null,
                addImage: false,
                addText: false,
                colorByNumber: false,
                itemsLibrary: false,
                collabConfig: false,
                artistSeries: false,
                customText: false,
                customImageChange: false,
                adminImages: [{
                    name: "Change Text",
                    path: previewImg,
                    position: !isNaN(posX) && !isNaN(posY) ? { x: posX, y: posY } : null,
                    size: initSize,
                    scale: !isNaN(scale) && scale !== 0 ? { x: scale, y: scale } : null,
                    zIndex: 0
                }]
            },
            items: []
        };
        return config;
    }
    _clearChangeText (obj) {
        obj.fields.offsetX.val('');
        obj.fields.offsetY.val('');
        obj.fields.scale.val('');
    }
    _exportChangeText (obj, data, toolCallback) {
        const dataArr = (data || {}).productData;
        const model = dataArr[0].model.items[0];

        obj.fields.offsetX.val(parseInt(model.position.x));
        obj.fields.offsetY.val(parseInt(model.position.y));
        obj.fields.scale.val(parseFloat(model.scale.x).toFixed(3));

        toolCallback();
        this.closeCustomizationPopup();
    }

    /*----- Change Image -----*/
    initChangeImage (data) {
        const container = this.formFields.changeImageTool.closest('.form-group');
        const obj = {
            fields: {
                select: this.formFields.changeImageTool,
                editLink: $('.configure-link', container),
                framePosX: $('#change_image_fx', container),
                framePosY: $('#change_image_fy', container),
                frameSizeW: $('#change_image_fw', container),
                frameSizeH: $('#change_image_fh', container),
                imagePosX: $('#change_image_ix', container),
                imagePosY: $('#change_image_iy', container),
                imageSizeW: $('#change_image_iw', container),
                imageSizeH: $('#change_image_ih', container)
            },
            data: data,
            configFunc: this._getChangeImageConfig.bind(this),
            clearFunc: this._clearChangeImage.bind(this),
            exportFunc: this._exportChangeImage.bind(this)
        };
        this.initCustomFieldEdit(obj);
    }
    _getChangeImageConfig (type, fields, data) {
        const inpVal = fields.select.val();
        let frameImg = null,
            image = null;

        if ((data || {}).hasOwnProperty(inpVal)) {
            frameImg = data[inpVal].framePath || null;
            image = data[inpVal].image || null;
        }

        if (!frameImg || !image) {
            window.messageModal('alert', { message: 'Config for selected Change Image Tool is invalid' });
            return null;
        }

        const framePosX = parseInt(fields.framePosX.val());
        const framePosY = parseInt(fields.framePosY.val());
        const frameSizeW = parseInt(fields.frameSizeW.val());
        const frameSizeH = parseInt(fields.frameSizeH.val());
        const imagePosX = parseInt(fields.imagePosX.val());
        const imagePosY = parseInt(fields.imagePosY.val());
        const imageSizeW = parseInt(fields.imageSizeW.val());
        const imageSizeH = parseInt(fields.imageSizeH.val());

        const config = {
            type: type,
            admin: {
                title: "Change Image",
                instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup frame size and placement</p><p>Step 2. Click on image inside of a frame and resize/move it to setup desired view</p><p>Step 3. Hit &quotComplete&quot button to save your changes.</p>"
            },
            direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            background: this.formFields.bgColor.val() || '',
            tools: {
                artboardDirection: false,
                layersList: true,
                backgroundSelector: null,
                addImage: false,
                addText: false,
                colorByNumber: false,
                itemsLibrary: false,
                collabConfig: false,
                artistSeries: false,
                customText: false,
                customImageChange: false,
                adminImages: [{
                    name: "Frame",
                    path: frameImg,
                    position: !isNaN(framePosX) && !isNaN(framePosY) ? { x: framePosX, y: framePosY } : null,
                    size: !isNaN(frameSizeW) && !isNaN(frameSizeH) ? { width: frameSizeW, height: frameSizeH } : null,
                    zIndex: 1
                }, {
                    name: "Image",
                    path: image,
                    position: !isNaN(imagePosX) && !isNaN(imagePosY) ? { x: imagePosX, y: imagePosY } : null,
                    size: !isNaN(imageSizeW) && !isNaN(imageSizeH) ? { width: imageSizeW, height: imageSizeH } : null,
                    zIndex: 0
                }]
            },
            items: []
        };
        return config;
    }
    _clearChangeImage (obj) {
        obj.fields.framePosX.val('');
        obj.fields.framePosY.val('');
        obj.fields.frameSizeW.val('');
        obj.fields.frameSizeH.val('');
        obj.fields.imagePosX.val('');
        obj.fields.imagePosY.val('');
        obj.fields.imageSizeW.val('');
        obj.fields.imageSizeH.val('');
    }
    _exportChangeImage (obj, data, toolCallback) {
        const dataArr = (data || {}).productData;
        const items = dataArr[0].model.items || [];
        for (let i = 0; i < items.length; i++) {
            const model = dataArr[0].model.items[i];
            const size = {
                width: model.size.width * model.scale.x,
                height: model.size.height * model.scale.y
            };
            const fieldPref = model.name.toLowerCase();

            obj.fields[fieldPref + 'PosX'].val(parseInt(model.position.x));
            obj.fields[fieldPref + 'PosY'].val(parseInt(model.position.y));
            obj.fields[fieldPref + 'SizeW'].val(parseInt(size.width));
            obj.fields[fieldPref + 'SizeH'].val(parseInt(size.height));
        }

        toolCallback();
        this.closeCustomizationPopup();
    }

    /*----- Colors Table -----*/
    initColorsTable(tableElem) {
        if (tableElem.length) {
            tableElem.dynamicRows({
                minRows: 0,
                row: 'tr:not(.new-color-row)',
                copyRow: 'tr.new-color-row',
                beforeAdd: this._beforeAddNewColor
            });
        }
    }
    _beforeAddNewColor($newRow) {
        $newRow.removeClass('new-color-row d-none')
            .find(':input[disabled]')
            .attr('disabled', null);
        return true;
    }
}

window.ProductConfigPage = ProductConfigPage;
