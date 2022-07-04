'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { Main } from '/{{%VERSION%}}/js/base/main';
import { PatchesData } from '/{{%VERSION%}}/js/base/patches/data';
import Router from '/{{%VERSION%}}/js/base/patches/router';
import html from '/{{%VERSION%}}/patches.html';

export const BaseEnums = Object.freeze(PatchesData.enums);

export class Patches extends Main {

    /**
     * Constructor for a Patches Tool.
     *
     * @param {HTMLElement} el The HTMLElement object representing the Patches Tool popup
     *
     * @param {Object} config The configuration information for the Patches Tool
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
        super(options, PatchesData, html, Router);
    }

    initRequiredTools () {
    }
}
