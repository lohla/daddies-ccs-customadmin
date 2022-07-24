'use strict';

import {app} from '/{{%VERSION%}}/js/app';
import {BackgroundSelector} from './BackgroundSelectorResolver';
import {BackgroundSelectorMobileView} from '/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorMobileView';
import {CustomBackgroundSelectorMobileView} from './CustomBackgroundSelectorMobileView';

export class BackgroundSelectorMobile extends BackgroundSelector {
    /**
     * Initialize mobile background tool instance
     */
    createBackgroundSelector () {
        switch (this.type) {
            case app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM:
                app.sidebarHeaderView.title = app.config.tools.backgroundSelector.label || '';

                const defaultColorData = this.getDefaultBackgroundColor(this.config, this.colorData.default || '#FFFFFF');
                const selectedColorData = this.getSelectedBackgroundColor(this.config, this.colorData.current);

                this.backgroundComponent = new CustomBackgroundSelectorMobileView({
                    itemsList: this.config.colors || [],
                    defaultOptionId: defaultColorData.id || null,
                    selectedOptionId: selectedColorData ? selectedColorData.id : defaultColorData.id
                });
                break;

            default:
                app.sidebarHeaderView.title = 'Background Color';

                this.backgroundComponent = new BackgroundSelectorMobileView({
                    defaultColor: this.colorData.default,
                    color: this.colorData.current
                });
        }
    }
}
