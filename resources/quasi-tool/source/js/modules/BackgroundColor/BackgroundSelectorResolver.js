'use strict';

import {app} from '/{{%VERSION%}}/js/app';
import {View} from '/{{%VERSION%}}/js/core/core';
import {BackgroundSelectorView} from '/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorView';
import {CustomBackgroundSelectorView} from './CustomBackgroundSelectorView';

export class BackgroundSelector extends View {
    initialize(options) {
        super.initialize(options);

        this.type = options.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE;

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

    createBackgroundSelector() {
        const defaultColorData = app.artboard.getBackgroundObjectByConfig();

        switch (this.type) {
            case app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM:
                this.backgroundComponent = new CustomBackgroundSelectorView({
                    itemsList: app.config.tools.backgroundSelector.colors || [],
                    defaultOptionId: defaultColorData.id || null,
                    selectedOptionId: app.artboard.background.id || null,
                    label: app.config.tools.backgroundSelector.label || ''
                });
                break;

            default:
                this.backgroundComponent = new BackgroundSelectorView({
                    defaultColor: defaultColorData.hex || app.artboard.frontStage.defaultFillColor,
                    color: app.artboard.background.hex || app.artboard.frontStage.defaultFillColor,
                    label: app.config.tools.backgroundSelector.label || ''
                });
        }
    }

    afterComponentSet(){
        return this;
    }
}
