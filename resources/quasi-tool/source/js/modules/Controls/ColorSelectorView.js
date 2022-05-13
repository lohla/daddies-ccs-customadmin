'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiColorPicker } from '/{{%VERSION%}}/js/ui/color-picker.js';

export class ColorSelectorView extends View {
    initialize (options) {
        this.defaultColor = options.defaultColor || '#FFFFFF';
        this.currentColor = options.color || this.defaultColor;
        this.picker = null;

        return this;
    }

    /**
     * Init color picker instance
     * @param {HTMLElement} container
     * @param {HTMLElement|null} colorInput
     * @param {bool} isMobile
     */
    initColorPicker (container, colorInput, isMobile) {
        if (!this.picker) {
            this.picker = new UiColorPicker({
                parent: container,
                color: this.currentColor,
                defaultColor: this.defaultColor,
                sampleElement: colorInput,
                editor: true,
                resetButton: {
                    enabled: true,
                    title: isMobile ? 'Reset' : 'Reset to Default'
                },

                onChange: (color) => {
                    if (this.picker) {
                        this.onChange();
                    }
                },
            });
        }

        this.setPickerColor(this.currentColor);
    }

    getPickerColor () {
        if (!this.picker)
            return null;

        return this.picker.color.printHex(false);
    }

    setPickerColor (color) {
        if (this.picker) {
            this.picker.setColor(color, false);
        }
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
