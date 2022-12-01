'use strict';

import {app} from '/{{%VERSION%}}/js/app';
import {View} from '/{{%VERSION%}}/js/core/core';
import {BackgroundSelectorView} from '/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorView';
import {CustomBackgroundSelectorView} from './CustomBackgroundSelectorView';
import {BaseHelper} from "/{{%VERSION%}}/js/modules/Base/Helper";

export class BackgroundSelector extends View {
    initialize(options) {
        super.initialize(options);

        this.type = options.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE;
        this.colorData = options.colorData;
        this.config = options.config || {};

        this.createBackgroundSelector();
        return this;
    }

    get backgroundComponent() {
        return this._internal.backgroundComponent;
    }

    set backgroundComponent(component) {
        this._internal.backgroundComponent = component;

        this.afterComponentSet();
    }

    /**
     * Get default background color data
     * @param {Object} config
     * @param {string} defaultColor
     * @return {{hex, id}|null}
     */
    getDefaultBackgroundColor (config, defaultColor) {
        let bgObj = {
            id: defaultColor,
            hex: defaultColor
        };

        if (config && config.type === app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            const colorItems = config.colors || [];
            const item = BaseHelper.findById(colorItems, config.defaultOptionId);

            if (item) {
                bgObj = { id: item.id, hex: item.hex };
            } else if (colorItems.length) {
                bgObj = { id: colorItems[0].id, hex: colorItems[0].hex };
            }
        }

        return bgObj;
    }

    /**
     * Get selected background color data
     * @param {Object} config
     * @param {String} color
     * @return {{hex, id}|null}
     */
    getSelectedBackgroundColor (config, color) {
        const colorItems = config.colors || [];
        const selected = colorItems.find((c) => {
            return c.hex === color;
        });

        return selected;
    }

    /**
     * Initialize desktop background tool instance
     */
    createBackgroundSelector () {
        switch (this.type) {
            case app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM:
                const defaultColorData = this.getDefaultBackgroundColor(this.config, this.colorData.default || '#FFFFFF');
                const selectedColorData = this.getSelectedBackgroundColor(this.config, this.colorData.current);

                this.backgroundComponent = new CustomBackgroundSelectorView({
                    itemsList: this.config.colors || [],
                    defaultOptionId: defaultColorData.id || null,
                    selectedOptionId: selectedColorData ? selectedColorData.id : defaultColorData.id,
                    label: this.config.label || ''
                });
                break;

            default:
                this.backgroundComponent = new BackgroundSelectorView({
                    defaultColor: this.colorData.default,
                    color: this.colorData.current,
                    label: this.config.label || ''
                });
        }
    }

    afterComponentSet () {
        return this;
    }
}
