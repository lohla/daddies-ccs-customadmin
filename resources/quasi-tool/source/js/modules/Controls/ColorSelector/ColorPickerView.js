'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiColorPicker } from '/{{%VERSION%}}/js/ui/color-picker.js';

export class ColorPickerView extends View {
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

        this.setSelectedColor(this.currentColor);
    }

    getSelectedColor () {
        if (!this.picker)
            return null;

        return this.picker.color.printHex(false);
    }

    setSelectedColor (color) {
        if (this.picker) {
            this.picker.setColor(color, false);
        }
    }

    onChange () {
        this.trigger('colorChanged', this.getSelectedColor());
    }

    resetToDefaultColor() {
        this.setSelectedColor(this.defaultColor);
        this.onChange();
    }
}
