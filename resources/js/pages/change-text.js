require('../components/admin-data-table.js');
const adminQuasiTool = require('../components/admin-quasi-tool.js');

class ChangeTextPage extends adminQuasiTool {
    constructor(form) {
        super();

        this.form = form;
        this.formFields = {
            editLink: $('.configure-btn', form),
            imgInp: $('input[name="main_image"]', form),
            imgPosX: $('input[name="x"]', form),
            imgPosY: $('input[name="y"]', form),
            imgSizeW: $('input[name="w"]', form),
            imgSizeH: $('input[name="h"]', form),
            lettersGrid: $('#letters-table', form),
            fontFamily: $('input[name="font_family"]', form),
            fontSize: $('input[name="font_size"]', form),
            color: $('input[name="color"]', form),
            styleBold: $('input[name="bold"]', form),
            styleItalic: $('input[name="italic"]', form),
            styleUnderline: $('input[name="underline"]', form),
            previewInp: $('input[name="preview_image"]', form)
        };

        this.initChangeTextForm();
        this.initLettersTable();
    }

    initLettersTable() {
        this.formFields.lettersGrid.dynamicRows();
    }

    initChangeTextForm() {
        this.formFields.imgInp.on('change', function (evt) {
            const inp = this.formFields.imgInp.data('src', null);
            this.formFields.imgPosX.val('');
            this.formFields.imgPosY.val('');
            this.formFields.imgSizeW.val('');
            this.formFields.imgSizeH.val('');
            if (evt.target.files && evt.target.files[0]) {
                const reader = new FileReader();

                reader.onload = function(e) {
                    inp.data('src', e.target.result);
                    inp.closest('.input-group').find('img').attr('src', e.target.result);
                };
                reader.readAsDataURL(evt.target.files[0]); // convert to base64 string
            }
        }.bind(this));

        this.formFields.editLink.on('click', function (e) {
            e.preventDefault();

            const config = this._getChangeTextToolConfig();
            if (config) {
                this.openCustomizationPopup(config, this._exportChangeTextData.bind(this));
            }
        }.bind(this));
    }
    _getChangeTextToolConfig() {
        let letters = [];

        this.formFields.lettersGrid.find('tbody > tr:visible').each(function () {
            var text = $('input[name*=title]', this).val().trim();
            if (text) {
                var x = $('input[name*=x]', this).val().trim(),
                    y = $('input[name*=y]', this).val().trim();
                letters.push({
                    text: text,
                    x: x && !isNaN(parseInt(x)) ? parseInt(x) : null,
                    y: y && !isNaN(parseInt(y)) ? parseInt(y) : null
                });
            }
        });

        if (!letters.length) {
            alert('Please add at least one letter');
            return null;
        }

        let style = {
            color: this.formFields.color.val() || null,
            fontFamily: this.formFields.fontFamily.val() || null,
            fontSize: this.formFields.fontSize.val() || null,
            bold: this.formFields.styleBold.val() || false,
            italic: this.formFields.styleItalic.val() || false,
            underline: this.formFields.styleUnderline.val() || false,
        };

        let image = null;
        if (this.formFields.imgInp.data('src') || this.formFields.imgInp.attr('data-path')) {
            var imgX = this.formFields.imgPosX.val().trim(),
                imgY = this.formFields.imgPosY.val().trim(),
                imgW = this.formFields.imgSizeW.val().trim(),
                imgH = this.formFields.imgSizeH.val().trim();

            image = {
                path: this.formFields.imgInp.data('src') || this.formFields.imgInp.attr('data-path'),
                size: {
                    width: imgW && !isNaN(parseInt(imgW)) ? parseInt(imgW) : null,
                    height: imgH && !isNaN(parseInt(imgH)) ? parseInt(imgH) : null
                },
                position: {
                    x: imgX && !isNaN(parseInt(imgX)) ? parseInt(imgX) : null,
                    y: imgY && !isNaN(parseInt(imgY)) ? parseInt(imgY) : null
                }
            };
        }

        let config = {
            type: this.quasiTool.BaseEnums.TYPE.UNDEFINED,
            admin: {
                title: 'Change Text',
                instructions: "<h4>How to use</h4><p>Step 1. Click &quotChange Text Config&quot in the right sidebar and setup appropriate font parameters.</p><p>Step 2. Drag&amp;drop each letter individually on the main screen.</p><p>Step 3. If you have uploaded image you can click on it and use resize and drag&amp;drop functionality to setup desired image view.</p><p>Step 4. Hit &quotComplete&quot button to save your changes.</p>"
            },
            direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
            background: "",
            faqContent: "",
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
                adminCustomText: {
                    "style": style,
                    "items": letters,
                    "image": image
                }
            },
            items: []
        };
        return config;
    }
    _exportChangeTextData(dataArr, toolCallback) {
        let model = dataArr[0].model.items.find((i) => {
            return i.type === this.quasiTool.BaseEnums.TOOL_TYPE.CUSTOM_TEXT
        });
        if (model) {
            this.formFields.color.val(model.style.color);
            this.formFields.fontFamily.val(model.style.fontFamily);
            this.formFields.fontSize.val(model.style.fontSize);
            this.formFields.styleBold.val(model.style.bold ? 1 : 0);
            this.formFields.styleItalic.val(model.style.italic ? 1 : 0);
            this.formFields.styleUnderline.val(model.style.underline ? 1 : 0);

            var letterRows = this.formFields.lettersGrid.find('tbody > tr:visible');
            model.items.forEach((letter, i) => {
                var row = letterRows.eq(i);

                $('input[name*=title]', row).val(letter.text);
                $('input[name*=x]', row).val(letter.x);
                $('input[name*=y]', row).val(letter.y);
            });
        }

        let imgModel = dataArr[0].model.items.find((i) => {
            return i.type === this.quasiTool.BaseEnums.TOOL_TYPE.IMAGE
        });
        if (imgModel) {
            this.formFields.imgPosX.val(Math.round(imgModel.position.x));
            this.formFields.imgPosY.val(Math.round(imgModel.position.y));
            this.formFields.imgSizeW.val(Math.round(imgModel.size.width * imgModel.scale.x));
            this.formFields.imgSizeH.val(Math.round(imgModel.size.height * imgModel.scale.y));
        }

        this.formFields.previewInp.val(dataArr[0].image.src);
        $('.preview_image_container', this.form).html('<img src="' + dataArr[0].image.src + '" height="250" />');

        toolCallback();
        this.closeCustomizationPopup();
    }
}

(function ($) {
    $(document).ready(function () {
        new ChangeTextPage($('#change-text-form'));
    });
}(jQuery));

