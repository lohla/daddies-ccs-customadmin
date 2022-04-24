'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import ColorPicker from '/{{%VERSION%}}/lib/pickr.min.js';

export class ColorSelectorView extends View {
    initialize (options) {
        this.defaultColor = options.defaultColor || '#FFFFFF';
        this.currentColor = options.color || this.defaultColor;
        this.colorInput = null;
        this.picker = null;

        return this;
    }

    /**
     * Init color picker instance
     * @param {HTMLElement} colorInput
     * @param {HTMLElement} container
     * @param {bool} isMobile
     */
    initColorPicker (colorInput, container, isMobile) {
        if (!this.picker) {
            this.colorInput = colorInput;
            this.picker = new ColorPicker({
                el: colorInput,
                useAsButton: false,
                showAlways: true,
                autoReposition: false,
                lockOpacity: true,
                container: container,
                default: this.currentColor,
                theme: 'classic',

                swatches: null,

                components: {
                    palette: true,
                    hue: true,
                    preview: false,
                    opacity: false,

                    interaction: {
                        hex: false,
                        rgba: false,
                        hsva: false,
                        input: true,
                        save: false,
                        cancel: true
                    }
                },

                // Translations, these are the default values.
                i18n: {
                    'btn:cancel': isMobile ? 'Reset' : 'Reset to Default',
                }
            })
            .on('init', () => this.setColorInputValue())
            .on('change', color => {
                const rgbColor = color.toHEXA().toString();
                this.setPickerColor(rgbColor);
                this.onChange();
            })
            .on('cancel', () => this.resetToDefaultColor() );
        } else {
            this.setColorInputValue();
        }
        this.setPickerColor(this.currentColor);
    }

    getPickerColor () {
        if (!this.picker)
            return null;

        return this.picker.getSelectedColor().toHEXA().toString();
    }

    setPickerColor (color) {
        if (this.picker) {
            this.picker.setColor(color);
            this.setColorInputValue();
        }
    }

    setColorInputValue () {
        this.colorInput.value = this.getPickerColor();
    }

    onChange () {
        this.trigger('colorChanged', this.getPickerColor());
    }

    resetToDefaultColor() {
        this.setPickerColor(this.defaultColor);
        this.onChange();
    }

    changeBackgroundColor (color) {
        app.artboard.setBackgroundColor({ id: color, hex: color });
    }
}
