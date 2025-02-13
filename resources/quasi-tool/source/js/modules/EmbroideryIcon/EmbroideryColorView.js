'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { ColorSwatchesView } from '/{{%VERSION%}}/js/modules/Controls/ColorSelector/ColorSwatchesView';
import template from '/{{%VERSION%}}/html/templates/EmbroideryIcon/EmbroideryColorView.html';

export class EmbroideryColorView extends View {
    initialize (options) {
        this.className = 'EmbroideryColorWrapper bct_tool_wrap';
        this.importTemplate = template;

        this.parentView = options.parentView;
        this.mobile = !!options.mobile;
        this.palette = options.palette || app.config.colorPalette || app.enums.COLORS_PALETTE;
        this.defaultColor = options.defaultColor || this.palette[0].hex;
        this.initialColor = options.initialColor || this.defaultColor;
        this.colorSelectorView = null;
        this.mobileColorsVisible = false;

        if (this.mobile) {
            this.events = {
                'click .ColorSelectorBtn' : 'toggleMobileColors'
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
        this.template('EmbroideryColorView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorSelector();
        }, console.error.bind(console));
    }

    /**
     * Init color-picker
     */
    initColorSelector () {
        const pickerElem = this.el.querySelector('.color-picker-box');
        const pickerInput = this.el.querySelector('.color-input');

        const colorSwatchesView = new ColorSwatchesView({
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

            this.initSidebarControl();
        });
    }

    /**
     * Init event-listeners and desktop drop-down
     */
    initSidebarControl () {
        this.listenTo(this.colorSelectorView, 'colorChanged', this.changeColor);

        if (!this.mobile) {
            this.dropdown = new UiDropdown(this.el, {
                closeOnSelectOption: false
            });
        }
    }

    /**
     * Show/Hide colors swatches in mobile
     * @param {Event} e
     */
    toggleMobileColors (e) {
        e.preventDefault();

        this.el.querySelector('.ColorSelectorMobileView').style.display = this.mobileColorsVisible ? null : 'block';
        this.mobileColorsVisible = !this.mobileColorsVisible;
        this.parentView.trigger('set:mobileColorsVisible', this.mobileColorsVisible, this);
    }

    /**
     * Get selected color
     * @return {String}
     */
    getSelectedColor () {
        const color = this.colorSelectorView ? this.colorSelectorView.getSelectedColor() : null;
        return color || this.defaultColor;
    }

    /**
     * Fire event on parent element
     * @param {String} color
     */
    changeColor (color) {
        this.parentView.trigger('set:color', color, this);
        if (this.dropdown) {
            this.dropdown.close();
        }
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
