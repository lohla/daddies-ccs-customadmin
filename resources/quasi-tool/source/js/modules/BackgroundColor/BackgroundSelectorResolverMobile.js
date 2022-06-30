'use strict';

import {app} from '/{{%VERSION%}}/js/app';
import {BackgroundSelector} from './BackgroundSelectorResolver';
import {BackgroundSelectorMobileView} from '/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorMobileView';
import {CustomBackgroundSelectorMobileView} from './CustomBackgroundSelectorMobileView';

export class BackgroundSelectorMobile extends BackgroundSelector {
    createBackgroundSelector() {
        const defaultColorData = app.artboard.getBackgroundObjectByConfig();

        switch (this.type) {
            case app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM:
                app.sidebarHeaderView.title = app.config.tools.backgroundSelector.label || '';

                this.backgroundComponent = new CustomBackgroundSelectorMobileView({
                    itemsList: app.config.tools.backgroundSelector.colors || [],
                    defaultOptionId: defaultColorData.id || null,
                    selectedOptionId: app.artboard.background.id || null
                });
                break;

            default:
                app.sidebarHeaderView.title = 'Background Color';

                this.backgroundComponent = new BackgroundSelectorMobileView({
                    defaultColor: defaultColorData.hex || app.artboard.frontStage.defaultFillColor,
                    color: app.artboard.background.hex || app.artboard.frontStage.defaultFillColor
                });
        }
    }
}
