'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextColorView.html';

export class TextColorView extends View {
    initialize (options) {
        this.className = 'TextColorWrapper bct_tool_wrap ';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.palette = options.palette || null;
        this.defaultColor = options.defaultColor || (this.palette ? this.palette[0].hex : '#000000');
        this.initialColor = options.initialColor || this.model.get('fill') || this.defaultColor;
        this.colorSelectorView = null;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone' : 'done',
                'click .weirdSubMenuCancel' : 'cancel'
            };
        } else {
            this.dropdown = null;
        }

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile
        };
        this.template('TextColorView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorSelector(this.initSidebarControl);
        }, console.error.bind(console));
    }

    /**
     * Init color-picker or color-swatches
     * @param {Function} callback
     */
    initColorSelector (callback) {
        const pickerElem = this.el.querySelector('.color-picker-box');
        const pickerInput = this.el.querySelector('.color-input');

        if ((this.palette || []).length) {
            import('/{{%VERSION%}}/js/modules/Controls/ColorSelector/ColorSwatchesView').then((loader) => {
                const colorSwatchesView = new loader.ColorSwatchesView({
                    palette: this.palette,
                    defaultColor: this.defaultColor,
                    color: this.initialColor,
                    sampleElement: pickerInput,
                    mobile: this.mobile
                });
                colorSwatchesView.rendered.then((view) => {
                    if (!view)
                        return;

                    this.colorSelectorView = view;
                    pickerElem.replaceWith(this.colorSelectorView.el);
                    callback.call(this, this.colorSelectorView);
                });
            }, console.warn.bind(console));
        } else {
            import('/{{%VERSION%}}/js/modules/Controls/ColorSelector/ColorPickerView').then((loader) => {
                this.colorSelectorView = new loader.ColorPickerView({
                    defaultColor: this.defaultColor,
                    color: this.initialColor
                });
                this.colorSelectorView.initColorPicker(pickerElem, pickerInput, this.mobile);

                callback.call(this, this.colorSelectorView);
            }, console.warn.bind(console));
        }
    }

    initSidebarControl (colorSelectorView) {
        this.colorSelectorView = colorSelectorView;
        if (!this.colorSelectorView)
            return;

        this.listenTo(this.colorSelectorView, 'colorChanged', this.changeColor);

        if (!this.mobile) {
            this.dropdown = new UiDropdown(this.el, {
                closeOnSelectOption: true
            });
        }
    }

    changeColor (color) {
        this.model.trigger('set:textColor', color, this);
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }

    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.changeColor(this.colorSelectorView.currentColor);
        this.model.trigger('cancel:edit');
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }
        if (this.colorSelectorView) {
            this.stopListening(this.colorSelectorView, 'colorChanged', this.changeColor);
            this.colorSelectorView.remove();
            this.colorSelectorView = null;
        }

        super.remove();
    }
}
