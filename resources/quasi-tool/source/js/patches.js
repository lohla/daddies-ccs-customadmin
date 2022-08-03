'use strict';

import { Main as MainApp } from '/{{%VERSION%}}/js/base/main';
import { app } from '/{{%VERSION%}}/js/app';
import { PatchesData } from '/{{%VERSION%}}/js/base/patches/data';
import { PatchesToolHandler } from "/{{%VERSION%}}/js/base/patches/tool-handler";
import Router from '/{{%VERSION%}}/js/base/patches/router';
import { Model } from "/{{%VERSION%}}/js/core/core/Model";
import { CreationsCollection } from "/{{%VERSION%}}/js/modules/Patches/CreationsCollection";
import html from '/{{%VERSION%}}/patches.html';

export const BaseEnums = Object.freeze(PatchesData.enums);

export class Main extends MainApp {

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
        super(options, PatchesData, html, PatchesToolHandler, Router);
    }

    /**
     * @param {Object} data
     * @param {Class} ToolHandler
     * @param {Class} Router
     * @param {Object} config
     */
    initApp (data, ToolHandler, Router, config) {
        app.tmpSavedData = {
            background: config.background,
            models: config.items
        };
        super.initApp(data, ToolHandler, Router, config);
    }

    /**
     * Initialize Artboard Items collection
     */
    initItemsCollection() {
        super.initItemsCollection();

        /**
         * Your Creations data
         * */
        app.creationsCollection = new CreationsCollection([], {
            model: Model,
            items: app.config.creations || []
        });
    }

    /**
     * Check if patchesLibrary has navigateAfterInit = true
     * OR only one tool is configured
     */
    navigateAfterInit() {
        if (app.config.tools.patchesLibrary && app.config.tools.patchesLibrary.navigateAfterInit) {
            app.router.navigate(app.router.ROUTE_PATH.PATCHES_LIBRARY);
        } else {
            const enabledTools = [];
            const customToolRoutes = PatchesData.getCustomToolRoutes();

            for (let toolName in app.config.tools) {
                if (app.config.tools[toolName] && Object.keys(customToolRoutes).indexOf(toolName) !== -1) {
                    enabledTools.push(toolName);
                }
            }

            if (enabledTools.length === 1) {
                // Navigate to the custom tool
                // but first wait when all saved items are rendered
                const navigateFunc = () => {
                    const toolRoute = customToolRoutes[enabledTools[0]];
                    app.router.navigate(toolRoute);
                    app.itemsCollection.off('items:rendered', navigateFunc);
                };

                if (!app.itemsCollection.allRendered) {
                    app.itemsCollection.on('items:rendered', navigateFunc, this);
                } else {
                    window.setTimeout(navigateFunc, 0);
                }
            }
        }
        return this;
    }

    /**
     * Get active tab name
     * @return {String|null}
     */
    getActiveTabName () {
        // activeTab represents stage shape for Custom Patches
        if (app.creationsCollection && app.creationsCollection.current) {
            return app.artboardShapeView ? app.artboardShapeView.shape : app.creationsCollection.current.get('data').shape;
        }
        if (app.artboard && app.artboard.type === PatchesData.enums.TYPE.PATCH) {
            return app.artboardShapeView ? app.artboardShapeView.shape : null;
        }

        return super.getActiveTabName();
    }

    /**
     * Save data temporary when switching between product/patch views
     */
    saveTempData () {
        app.tmpSavedData = {
            background: app.artboard.background.current,
            models: {}
        };
        if (app.artboard.hasTabs) {
            const tabsData = app.tabsCollection.convertToJSON();
            tabsData.forEach((tabData) => {
                app.tmpSavedData.models[tabData.tab.name] = {
                    images: tabData.images,
                    items: tabData.model.items
                };
            });
        } else {
            app.tmpSavedData.models[0] = {
                items: app.itemsCollection.convertToJSON()
            }
        }

    }

    /**
     * Change artboard type
     * @param {Object} config
     * @param {Object|null} newData
     */
    changeArtboardType (config, newData) {
        if (app.artboard.type === config.type)
            return;

        // clear existing items
        app.itemsCollection.removeTransformers();
        app.itemsCollection.clear();

        // re-init Artboard
        app.artboard.destroy();
        app.artboard = null;
        this.initArtboard(config);

        // update itemsCollection stages ref
        app.itemsCollection.setFrontBackStage(app.artboard.backStage, app.artboard.frontStage);

        // Update 'Zoom' tool refs
        app.zoomView.targetObj = app.artboard;
        app.zoomView.fitToScreen();

        // Restore data
        if (newData) {
            this.restoreSavedData(newData);
        }
    }

    /**
     * Converts artboard items to JSON-object and result image
     * @return {Object}
     */
    convertToExportJSON () {
        const productData = super.convertToExportJSON();
        const creationsData = app.creationsCollection.convertToJSON();

        return {
            productData: productData,
            creations: creationsData
        };
    }
}
