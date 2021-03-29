class AdminQuasiTool {
    constructor() {
        if (typeof (window.CustomizationTool) === 'undefined') {
            console.error('Error - Quasi Tool is not initialised on the page');
            return;
        }

        this.quasiTool = window.CustomizationTool;
        this.toolInstance = null;
        this.popup = null;
        this.initPopup();
        this.initPrepopulating();
    }

    /*----- Popup -----*/
    initPopup() {
        const wrap = $('<div class="customPopup"></div>'),
            content = $('<div class="customPopup_content"></div>').appendTo(wrap);

        this.popup = {
            coreEl: wrap,
            content: content,
            open: function () {
                document.body.style.position = 'fixed';
                document.body.style.top = -window.scrollY + 'px';
                jQuery(document.body).append(wrap);
            },
            close: function () {
                wrap.remove();

                document.body.style.position = '';
                document.body.style.top = '';
            }
        };
    }

    openCustomizationPopup(config, exportResultFunc) {
        if (this.toolInstance !== null) {
            this.toolInstance.destroy();
        }

        const toolOpts = {
            el: this.popup.content[0],
            config: config,
            exportResult: exportResultFunc.bind(this),
            closeTool: this.closeCustomizationPopup.bind(this)
        };

        this.popup.open();
        this.toolInstance = new window.CustomizationTool.Main(toolOpts);
    }

    closeCustomizationPopup() {
        this.toolInstance.destroy();
        this.toolInstance = null;
        this.popup.close();
    }

    /*----- Basic Custom Fields -----*/
    initPrepopulating() {
        const typeField = $('#quasi_canvas_type');
        if (!typeField.length)
            return;

        let map = {};
        map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD] = {
            'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
            'quasi_init_back_color': '',
            'quasi_show_layers_list': '1',
            'quasi_enable_background': '1',
            'quasi_enable_add_image': '1',
            'quasi_enable_add_text': '1'
        };
        map[this.quasiTool.BaseEnums.TYPE.GRIPTAPE] = {
            'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
            'quasi_init_back_color': '#000000',
            'quasi_show_layers_list': '1',
            'quasi_enable_background': '1',
            'quasi_enable_add_image': '1',
            'quasi_enable_add_text': '1'
        };
        map[this.quasiTool.BaseEnums.TYPE.TSHIRT] = {
            'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
            'quasi_init_back_color': '',
            'quasi_show_layers_list': '0',
            'quasi_enable_background': '1',
            'quasi_enable_add_image': '0',
            'quasi_enable_add_text': '0'
        };
        map[this.quasiTool.BaseEnums.TYPE.PANTS] = {
            'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
            'quasi_init_back_color': '',
            'quasi_show_layers_list': '1',
            'quasi_enable_background': '1',
            'quasi_enable_add_image': '1',
            'quasi_enable_add_text': '1'
        };

        typeField.on('change', function () {
            const typeConf = map[typeField.val()] || {};
            for (var elemID in typeConf) {
                $('#' + elemID).val(typeConf[elemID]);
            }
        });
    }

    initCustomFieldEdit (obj) {
        obj.fields.row = obj.fields.editLink.closest('table.custom-options');
        obj.fields.editLink.on('click', function (e) {
            e.preventDefault();

            const type = this.validateSelectedType();
            if (!type)
                return;

            const val = this.validateRequiredField(obj.fields.select.attr('id'));
            if (!val)
                return;

            const config = obj.configFunc(type, obj.fields, obj.data);
            if (config) {
                this.openCustomizationPopup(config, obj.exportFunc.bind(obj));
            }
        }.bind(this));

        obj.fields.select.on('change', function () {
            obj.clearFunc.bind(obj)();
            this.setCustomFieldRequiredClass(obj);
        }.bind(this));

        this.setCustomFieldRequiredClass(obj);
    }
    setCustomFieldRequiredClass (obj) {
        const isRequired = !!obj.fields.select.val();
        for (let fieldsName in obj.fields) {
            if (!obj.fields[fieldsName].is('input'))
                continue;
            obj.fields[fieldsName].toggleClass('required-entry', isRequired);
        }

        obj.fields.row.toggleClass('no-display', !isRequired);
    }

    validateRequiredField(fieldID) {
        const field = $('#' + fieldID),
            val = field.val();

        if (!val) {
            const label = field.closest('tr').find('td.label').text().trim();
            alert('Please select ' + label + ' first');
            return false;
        }

        return val;
    }
    validateSelectedType() {
        return this.validateRequiredField('quasi_canvas_type');
    }
}

module.exports = AdminQuasiTool;
