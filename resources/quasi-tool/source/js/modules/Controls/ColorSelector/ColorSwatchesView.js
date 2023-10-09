'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from "/{{%VERSION%}}/html/templates/Controls/ColorSelector/ColorSwatchesView.html";

export class ColorSwatchesView extends View {
    initialize (options) {
        super.initialize(options);

        this.className = ' color-picker-box';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.palette = options.palette || [
            {
                hex: '#000000',
                name: 'Black'
            },
            {
                hex: '#ffffff',
                name: 'White'
            }
        ];
        this.defaultColor = options.defaultColor || '#FFFFFF';
        this.currentColor = options.color || this.defaultColor;
        this.sampleElement = options.sampleElement || null;
        this.selectedColor = null;
        this.buttonsGroup = null;

        this.rendered = this.render();
        return this;
    }

    render () {
        const data = {
            swatches: this.getColorSwatchesData(),
            mobile: this.mobile
        };
        return new Promise((resolve, reject) => {
            this.template('ColorSwatchesView', data, false).then((html) => {
                this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
                this.initColorSwatches();
                resolve(this)
            }, (error) => {
                console.error(error);
                reject(error)
            });
        });
    }

    /**
     * Init color swatches buttons group
     */
    initColorSwatches () {
        this.buttonsGroup = new UiButtonsGroup(this.el, {
            buttons: '.color-swatch-item',
            multiselect: false,
            active: [this.currentColor],
            onChanged: (btnData) => {
                const color = btnData.button.dataset.value;
                this.selectColorSwatch(color);
            }
        });
        this.selectColorSwatch(this.currentColor, true);
    }

    /**
     * Format `palette` object for the template
     * @return {{css: string, name: string, hex: string, class: string}[]}
     */
    getColorSwatchesData () {
        return (this.palette || []).map((item) => {
            return {
                hex: item.hex,
                name: item.name,
                class: 'swatch-item-' + item.name.toLowerCase().replace(/\s+/g, '-'),
                css: ('background: ' + item.hex)
            };
        });
    }

    /**
     * Get selected color
     * @return {Object|null}
     */
    getSelectedColor () {
        return this.selectedColor ? this.selectedColor.hex : null;
    }

    /**
     * Set selected color
     * @param {String} color
     */
    setSelectedColor (color) {
        this.selectedColor = this.palette.find((s) => { return s.hex === color });
    }

    /**
     * Select color swatch handler
     * @param {String} color
     * @param {Boolean} silent
     */
    selectColorSwatch (color, silent = false) {
        this.setSelectedColor(color);
        const selectedColor = this.getSelectedColor();
        if (this.sampleElement) {
            this.sampleElement.classList.add('color-pcr-sample');
            this.sampleElement.style.color = selectedColor || '';
            this.sampleElement.style.background = selectedColor || '';
        }
        if (!silent) {
            this.trigger('colorChanged', selectedColor);
        }
    }

    /**
     * Reset color to default value
     */
    resetToDefaultColor() {
        this.selectSwatch(this.defaultColor);
    }

    /**
     * Removes the view from DOM and all its components
     */
    remove () {
        if (this.buttonsGroup) {
            this.buttonsGroup.destroy();
            this.buttonsGroup = null;
        }

        super.remove();
    }
}
