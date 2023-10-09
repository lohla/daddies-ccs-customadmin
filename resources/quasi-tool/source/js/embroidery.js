'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { Main as MainApp } from '/{{%VERSION%}}/js/base/main';
import { EmbroideryData } from '/{{%VERSION%}}/js/base/embroidery/data';
import { EmbroideryToolHandler } from "/{{%VERSION%}}/js/base/embroidery/tool-handler";
import { UiPopup } from "/{{%VERSION%}}/js/ui/popup";
import Router from '/{{%VERSION%}}/js/base/embroidery/router';
import html from '/{{%VERSION%}}/embroidery.html';
import embroideryCss from '/{{%VERSION%}}/design/styles/embroidery/main.scss';

export const BaseEnums = Object.freeze(EmbroideryData.enums);

export class Main extends MainApp {

    /**
     * Constructor for a Embroidery Tool.
     *
     * @param {HTMLElement} el The HTMLElement object representing the Embroidery Tool popup
     *
     * @param {Object} config The configuration information for the Embroidery Tool
     * @param {String}      config.type                 Product type
     * @param {String}      config.direction            Artboard direction (vertical orr horizontal)
     * @param {String|null} config.background           Product background color
     * @param {Boolean}     config.exportWithBackground Flag controls result image background transparency
     * @param {String|null} config.preview              Preview image URL
     * @param {String|null} config.faqContentBaseUrl    URL to load product specific FAQ
     * @param {Object}      config.tools                List of available tools
     * @param {Array|null}  config.tabs                 List of tabs
     * @param {Array|null}  config.items                Previously saved data
     *
     * @param {Function|null} exportResult Called when Done button is clicked.
     *
     * @param {Function|null} closeTool Called when Cancel button is clicked.
     *
     * @param {Function|null} onBackgroundChanged Called when background color is changed.
     */
    constructor (options) {
        super(options, EmbroideryData, html, EmbroideryToolHandler, Router);
    }

    /**
     * Check if itemsLibrary has navigateAfterInit = true
     * It's a workaround for views which do not have models
     */
    navigateAfterInit() {
        Promise.all(app.itemsCollection.renderedComponents)
            .then(() => {
                if (app.config.tools.embroideryText && app.config.tools.embroideryText.navigateAfterInit) {
                    if (!this.checkToolIsDisabled(BaseEnums.TOOL_TYPE.EMBROIDERY_TEXT, app.itemsCollection, false)) {
                        app.router.navigate(app.router.ROUTE_PATH.EMBROIDERY_TEXT);
                    }
                } else if (app.config.tools.embroideryIcon && app.config.tools.embroideryIcon.navigateAfterInit) {
                    if (!this.checkToolIsDisabled(BaseEnums.TOOL_TYPE.EMBROIDERY_ICON, app.itemsCollection, false)) {
                        app.router.navigate(app.router.ROUTE_PATH.EMBROIDERY_ICON);
                    }
                }
            })
        return this;
    }

    /**
     * Determine tool is disabled and show warning message
     * @param {String} toolType
     * @param {Object} collection
     * @param {Boolean} showWarning
     */
    checkToolIsDisabled (toolType, collection, showWarning = false) {
        const addedItems = (collection.models || []).map((item) => item.type);
        const availableTools = Object.values(BaseEnums.TOOL_TYPE);
        const isDisabled = addedItems.length
            && availableTools.indexOf(toolType) !== -1
            && addedItems.indexOf(toolType) === -1;

        if (isDisabled && showWarning) {
            if (!this.toolsLimitPopup) {
                this.toolsLimitPopup = new UiPopup({
                    cssClass: 'toolsLimitPopup',
                    title: 'Cannot Add Item',
                    content: 'You cannot add both text and an icon to the same artboard.<br />Remove existing item to add another.'
                });
            }
            this.toolsLimitPopup.open(null);
        }

        return isDisabled;
    }
}
