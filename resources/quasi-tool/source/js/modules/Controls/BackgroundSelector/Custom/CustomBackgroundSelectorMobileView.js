'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import { CustomBackgroundSelectorView } from './CustomBackgroundSelectorView';
import template from '/{{%VERSION%}}/html/templates/CustomBackgroundSelector/CustomBackgroundSelectorMobileView.html';

export class CustomBackgroundSelectorMobileView extends CustomBackgroundSelectorView {

    initialize(options) {
        this.itemsList = options.itemsList || [];
        this.dropDownPosition = options.position || 'bottom';
        this.importTemplate = template;
        this.templateName = 'CustomBackgroundSelectorView';
        this.className = 'CustomBackgroundSelectorMobileView bct_tool_wrap hidden-desktop';
        this.selectedClassName = 'icon-check';
        this.defaultOptionId = options.defaultOptionId || null;

        this.events = {
            'click .swatch': 'setActiveElement',
            'click .weirdSubMenuDone': 'back'
        };
        this.globalListener = void 0;
        this.render();

        return this;
    }

    render() {
        this.template(this.templateName, {itemsList: this.itemsList}).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.classList.add(this.dropDownPosition);

            if (this.defaultOptionId) {
                this.setDefaultItem(this.defaultOptionId);
            }
        }, console.error.bind(console));
    }

    /**
     * Update artboard's background based on selected option
     * @param {Object} colorInfo
     */
    updateView(colorInfo) {
        document.querySelector('.bct_backgroundSelector_custom > .bct_dropdown_preview').style.backgroundColor = colorInfo.hex;

        this.updateArtboard(colorInfo);
    }

    /**
     * Close tool from edit mode
     */
    back() {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
