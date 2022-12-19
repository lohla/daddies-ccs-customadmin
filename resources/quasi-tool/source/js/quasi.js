'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { Main as MainApp } from '/{{%VERSION%}}/js/base/main';
import { QuasiData } from '/{{%VERSION%}}/js/base/quasi/data';
import { QuasiToolHandler } from "/{{%VERSION%}}/js/base/quasi/tool-handler";
import Router from '/{{%VERSION%}}/js/base/quasi/router';
import { AiCreationsCollection } from "/{{%VERSION%}}/js/modules/ArtificialIntelligence/AiCreationsCollection";
import { ToolInstancePopup } from "/{{%VERSION%}}/js/modules/ToolPopup/ToolInstancePopup";
import html from '/{{%VERSION%}}/main.html';

export const BaseEnums = Object.freeze(QuasiData.enums);

export class Main extends MainApp {

    /**
     * Constructor for a Quasi Tool.
     *
     * @param {HTMLElement} el The HTMLElement object representing the Quasi Tool popup
     *
     * @param {Object} config The configuration information for the Quasi Tool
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
        super(options, QuasiData, html, QuasiToolHandler, Router);

        if (options.config.tools.addImage) {
            this.initFileUploader();
        }
    }

    /**
     * Initialize Artboard Items collection
     */
    initItemsCollection() {
        super.initItemsCollection();

        // AI Creations data
        if (app.config.tools.aiImage) {
            app.aiCollection = new AiCreationsCollection([]);
        }
    }

    /**
     * Init additional items before kickstart of the app
     * @param {Object} config
     */
    beforeRouterStart (config) {
        if (!config.admin) {
            this.initRequiredTools();
        } else {
            this.initAdminTools();
        }
    }

    /**
     * Initialize required tools
     */
    initRequiredTools () {
        if (this.isMobile()) {
            app.toolPopup = new ToolInstancePopup({
                el: this.el.querySelector('.bct_tool_instance_popup')
            });
        }

        if (app.config.tools.colorByNumber && app.config.tools.colorByNumber.required) {
            app.toolHandler.initColorByNumber(app.itemsCollection);
        }

        if (app.config.tools.colorByArea && app.config.tools.colorByArea.required) {
            app.toolHandler.initColorByArea(app.itemsCollection);
        }

        if (app.config.tools.customText && app.config.tools.customText.required) {
            app.toolHandler.initChangeTextTool(app.itemsCollection);
        }

        if (app.config.tools.customImageChange && app.config.tools.customImageChange.required) {
            app.toolHandler.initChangeImageTool(app.itemsCollection);
        }
    }

    initAdminTools () {
        if (!app.config.admin)
            return;

        if (app.config.tools.adminImages) {
            app.toolHandler.initAdminImages(app.itemsCollection, app.config.tools.adminImages);
        }

        if (app.config.tools.adminCustomText) {
            app.toolHandler.initAdminCustomText(app.itemsCollection, app.config.tools.adminCustomText);
        }
    }

    /**
     * Check if itemsLibrary has navigateAfterInit = true
     * It's a workaround for views which do not have models
     */
    navigateAfterInit() {
        if (app.config.tools.itemsLibrary && app.config.tools.itemsLibrary.navigateAfterInit) {
            app.router.navigate(app.router.ROUTE_PATH.ADD_ITEMS);
        }
        if (app.config.tools.aiImage && app.config.tools.aiImage.navigateAfterInit
            && app.aiCollection && !app.aiCollection.isLimitExceeded()) {
            app.router.navigate(app.router.ROUTE_PATH.AI_GENERATOR, { silent: false }, { infoRequired: true });
        }
        return this;
    }

    /**
     * The file uploader stuff.
     * Handles drag'n'drop of the files and change on the file input
    * */
    initFileUploader () {
        const fileElem = this.el.querySelector('#CustomizationToolFileInput');
        if (!fileElem)
            return;

        const toggleDragOver = ((flag) => {
            let el = this.el.querySelector('.DragOver');
            if (el) {
                flag = typeof flag === 'boolean' ? flag : !el.classList.contains('active');
                el.classList.toggle('active', flag);
            }
        });
        const onFileDragDropComplete = ((files) => {
            let regExp = /image\/.*/;
            for (let i = 0, length = files.length; i < length; i++) {
                if (regExp.test(files[i].type)) {
                    app.toolHandler.initImageModel(app.itemsCollection, files[i]);
                } else {
                    //TODO show some note about not accepting other file types?
                }
            }
        });

        this.el.addEventListener('dragover', (e) => {
            e.preventDefault();
            const items = e.dataTransfer.items;
            if (items.length > 0 && items[0].kind === 'file') {
                toggleDragOver(true);
            }
        });
        this.el.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            let files = e.dataTransfer.files;
            onFileDragDropComplete(files);
            toggleDragOver(false);
        });
        this.el.addEventListener('dragleave', (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
                toggleDragOver(false);
            }
        });

        fileElem.addEventListener('change', (e) => {
            let files = e.target.files;
            onFileDragDropComplete(files);
            e.target.value = '';
        });
    }

    /**
     * Converts artboard items to JSON-object and result image
     * @return {Object}
     */
    convertToExportJSON () {
        const productData = super.convertToExportJSON();
        const aiCreationsData = app.aiCollection ? app.aiCollection.convertToJSON() : null;

        return {
            productData: productData,
            aiCreations: aiCreationsData
        };
    }

    /**
     * Destroy all models/collections/views
     */
    destroy () {
        if (app.toolPopup) {
            app.toolPopup.destroy();
        }
        if (app.aiCollection) {
            app.aiCollection.destroy();
            app.aiCollection = null;
        }

        super.destroy();
    }
}
