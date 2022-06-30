'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import { CustomBackgroundSelectorView } from './CustomBackgroundSelectorView';
import template from '/{{%VERSION%}}/html/templates/BackgroundColor/CustomBackgroundSelectorMobileView.html';

export class CustomBackgroundSelectorMobileView extends CustomBackgroundSelectorView {

    initialize(options) {
        this.importTemplate = template;
        this.templateName = 'CustomBackgroundSelectorView';
        this.className = 'CustomBackgroundSelectorMobileView backgroundColorWrap bct_tool_wrap';
        this.itemsList = options.itemsList || [];
        this.defaultOptionId = options.defaultOptionId || null;
        this.selectedOptionId = options.selectedOptionId || options.defaultOptionId;
        this.selectedClassName = 'icon-check';

        if (!this.selectedOptionId && this.itemsList.length > 0) {
            this.selectedOptionId = this.itemsList[0].id;
        }

        this.events = {
            'click .bg-color-swatch': 'setActiveElement',
            'click .weirdSubMenuDone': 'back'
        };

        this.render();

        return this;
    }

    render() {
        this.template(this.templateName, {itemsList: this.itemsList}).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            if (this.selectedOptionId) {
                this.setDefaultItem(this.selectedOptionId);
            }
        }, console.error.bind(console));
    }

    /**
     * Update artboard's background based on selected option
     * @param {Object} colorInfo
     */
    updateView(colorInfo) {
        //document.querySelector('.bct_backgroundSelector_custom > .bct_dropdown_preview').style.backgroundColor = colorInfo.hex;

        this.updateArtboard(colorInfo);
    }

    /**
     * Close tool from edit mode
     */
    back() {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
