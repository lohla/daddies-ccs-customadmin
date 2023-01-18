'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { Artboard } from '/{{%VERSION%}}/js/modules/Artboard/Artboard';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel';
import { ItemsCollection } from '/{{%VERSION%}}/js/modules/Base/ItemsCollection';
import { ArtboardTabsCollection } from "/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsCollection";
import mainStyle from '/{{%VERSION%}}/design/styles/main.scss';

export class Main {

    /**
     * Constructor for a Customization Tool.
     *
     * @param {HTMLElement} options.el The HTMLElement object representing the Customization Tool popup
     *
     * @param {Object} options.config The configuration information for the Customization Tool
     * @param {String}      options.config.type                 Product type
     * @param {String}      options.config.direction            Artboard direction (vertical orr horizontal)
     * @param {String|null} options.config.background           Product background color
     * @param {String|null} options.config.initBackground       Product initial background color
     * @param {Boolean}     options.config.exportWithBackground Flag controls result image background transparency
     * @param {String|null} options.config.preview              Preview image URL
     * @param {String|null} options.config.faqContentBaseUrl    URL to load product specific FAQ
     * @param {Object}      options.config.tools                List of available tools
     * @param {Array|null}  options.config.tabs                 List of tabs
     * @param {Array|null}  options.config.items                Previously saved data
     *
     * @param {Function|null} options.exportResult Called when Done button is clicked.
     *
     * @param {Function|null} options.closeTool Called when Cancel button is clicked.
     *
     * @param {Function|null} options.onBackgroundChanged Called when background color is changed.
     *
     * --------------------
     * @param {Object} data Object contains Customization Tool enums and information about artboard
     * @param {Object}      data.enums              List of enums for available product types, tools etc.
     * @param {Function}    data.getWorkingArea     Called to define working area based on product type
     * @param {Function}    data.getBackgroundImage Called to define background image based on product type
     *
     * @param {String} html HTML-string with content for the Customization Tool popup.
     *
     * @param {Class} toolHandlerClass ToolHandler class to be initialized
     *
     * @param {Class} routerClass Router class to be initialized
     */
    constructor (options, data, html, toolHandlerClass, routerClass) {
        if (!options.el) {
            throw new Error('"el" property is required');
        }

        this.el = options.el; // main element to attach to

        this.exportFunc = options.exportResult || this.exportDefault;
        this.closeTool = options.closeTool || this.closeTool;
        this.onBackgroundChanged = typeof (options.onBackgroundChanged) === 'function' ?
            options.onBackgroundChanged.bind(this) :
            function () { };

        this.initMainElem(html);
        this.initApp(data, toolHandlerClass, routerClass, options.config);
        this.updateBodyAndMeta(true);

        this.navigateAfterInit();
    }

    /**
     * Initialize Customization Tool html-content and navigation
     * @param {String} html
     */
    initMainElem (html) {
        this.el.innerHTML = html;
        this.wrappers = {
            main: this.el.querySelector('.bct_main'),
            parent: this.el.querySelector('.bct_canvas_wrapper'),
            backStage: this.el.querySelector('.bct_canvas_main'),
            frontStage: this.el.querySelector('.bct_canvas_front'),
            frontImg: this.el.querySelector('.bct_canvas_front_img')
        };

        // init routes navigation
        this._navigationHandler = this.navigationHandler.bind(this);
        this.el.addEventListener('click', this._navigationHandler);
    }

    /**
     * @param {Object} data
     * @param {Class} ToolHandler
     * @param {Class} Router
     * @param {Object} config
     */
    initApp (data, ToolHandler, Router, config) {
        app.config = config;
        app.data = data;
        app.enums = data.enums;
        app.main = this;
        //app.export = this.export;

        // Konva canvas initializing
        this.initArtboard(config);

        // Global modules
        this.initItemsCollection();
        app.toolHandler = new ToolHandler();

        if (app.artboard.hasTabs) {
            app.tabsCollection = new ArtboardTabsCollection([], {
                tabs: app.config.tabs,
                items: app.config.items || {}
            });
        } else {
            app.tabsCollection = null;
            this.restoreSavedData(app.config.items);
        }

        this.beforeRouterStart(config);

        /**
         * Kickstart the app
         * */
        app.router = new Router();
    }

    /**
     * Initialize main Artboard canvas
     * @param {Object} config
     */
    initArtboard (config) {
        app.artboard = new Artboard({
            mainElem: this.wrappers.main,
            parentElem: this.wrappers.parent,
            backStageElem: this.wrappers.backStage,
            frontStageElem: this.wrappers.frontStage,
            frontImgElem: this.wrappers.frontImg,
            type: config.type || app.enums.TYPE.UNDEFINED,
            direction: config.direction || app.enums.DIRECTION.VERTICAL,
            background: config.background || null,
            hasTabs: (config.tabs || []).length > 1,
            shape: config.shape || null
        });
    }

    /**
     * Initialize Artboard Items collection
     */
    initItemsCollection () {
        app.itemsCollection = new ItemsCollection([], {
            model: ItemModel,
            backStage: app.artboard.backStage,
            frontStage: app.artboard.frontStage
        });
    }

    /**
     * Binding to have proper state management based on links
     * will listen to all clicks on the element and trigger route navigate
     * @param {Event} event
     **/
    navigationHandler (event) {
        let target = event.target,
            href = target.getAttribute('href');

        if (!href && target.tagName.toLowerCase() !== 'a') {
            href = target.getAttribute('nav-link');
            // try to find closest parent link
            if (!href && target.closest('a[href]')) {
                target = target.closest('a[href]');
                href = target.getAttribute('href')
            }
        }

        if ((!target.hostname || target.hostname === window.location.hostname)
            && target.getAttribute('target') !== '_blank'
            && href && href !== '#') {
            event.preventDefault();
            app.router.navigate(href);
        }
    }

    /**
     * Restore data from JSON-object
     * @param {Object|Array} data
     */
    restoreSavedData (data) {
        if (app.artboard.hasTabs) {
            app.tabsCollection.restoreSavedData(data || {});
            app.tabsCollection.setActiveTab(app.tabsCollection.activeTabModel);
        } else {
            const savedConf = data[0] || {};
            app.itemsCollection.restoreSavedData(savedConf.items || []);
        }
    }

    /**
     * Responsible for adding/removing specific class to the body tag
     * and making sure <meta name="viewport" /> is accurate for mobile devices
     * */
    updateBodyAndMeta (open) {
        let metaViewport = document.head.querySelector('meta[name=viewport]');
        if (!metaViewport) {
            metaViewport = document.createElement('meta');
            metaViewport.name = 'viewport';
            metaViewport.setAttribute('content', 'width=device-width');
            document.head.appendChild(metaViewport);
        }
        if (!window._quasi_meta_viewport_orig) {
            window._quasi_meta_viewport_orig = metaViewport.getAttribute('content');
        }

        if (open) {
            document.body.classList.add(app.enums.BODY_CSS_CLASS);
            if (this.isMobile()) {
                metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=0, minimal-ui');
            }
        } else {
            document.body.classList.remove(app.enums.BODY_CSS_CLASS);
            if (this.isMobile()) {
                metaViewport.setAttribute('content', window._quasi_meta_viewport_orig);
            }
        }
    }

    /**
     * Init additional items before kickstart of the app
     * @param {Object} config
     */
    beforeRouterStart () {

    }

    /**
     * Navigate to the specific route after app is initialized
     */
    navigateAfterInit () {

    }

    isMobile () {
        const elem = document.createElement("div");
        elem.classList.add('hidden-mobile');

        this.el.appendChild(elem);
        const res = window.getComputedStyle(elem).display === "none";

        elem.remove();
        return res;
    }

    /**
     * Get active tab name
     * @return {String|null}
     */
    getActiveTabName () {
        return app.config.tabs && app.tabsCollection ?
            app.tabsCollection.activeTabModel.get('name') :
            null
    }

    /**
     * Navigate to the homepage
     */
    navigateHome () {
        app.router.navigateHome();
    }

    /**
     * Show/hide loader overlay
     * @param show
     */
    toggleOverlay (show) {
        this.el.querySelector('.bct_overlay').style.display = show ? 'block' : 'none';
    }

    refreshBoardView (fitToScreen) {
        // TODO: why do we need it ???
        if (fitToScreen) {
            app.zoomView.fitToScreen();
        } else {
            app.artboard.refreshStages();
        }
    }

    /**
     * Converts artboard items to JSON-object and result image
     * @return {Object}
     */
    convertToExportJSON () {
        let data = [];
        if ((app.config.tabs || []).length > 1) {
            data = app.tabsCollection.convertToJSON();
        } else {
            let resItems = app.itemsCollection.convertToJSON(),
                resBg = app.artboard.frontStage.fillColor,
                hasChanges = (resItems || []).length > 0;

            if (!hasChanges && app.config.exportWithBackground) {
                const initBg = app.config.initBackground || app.artboard.frontStage.defaultFillColor;
                hasChanges = resBg && resBg.toLowerCase() !== initBg.toLowerCase();
            }

            // Export result if there are some items OR background is changed
            // In other case return previous saved data
            data = hasChanges ? [{
                tab: null,
                images: app.artboard.convertToImage(true),
                model: {
                    background: resBg,
                    items: resItems
                }
            }] : [];
        }

        return data;
    }

    /**
     * Export result handler
     */
    exportResult () {
        this.toggleOverlay(true);

        const data = this.convertToExportJSON();
        this.exportFunc(data, () => {
            this.toggleOverlay(false);
        });
    }

    /**
     * Default export result callback
     * @param data
     * @param callback
     */
    exportDefault (data, callback) {
        data.forEach((d) => {
            const link = window.document.createElement('a');
            link.download = d.image.name;
            link.href = d.image.src;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
        callback();
    }

    /**
     * Close tool
     */
    closeTool () {
        const modalElement = document.querySelector('.customPopup');

        app.itemsCollection.removeTransformers();
        this.navigateHome();

        if (modalElement) {
            modalElement.remove();
        }
        this.updateBodyAndMeta(false);
    }

    /**
     * Destroy all models/collections/views
     */
    destroy () {
        if (app.tabsCollection) {
            app.tabsCollection.clearAllTabs();
            app.tabsCollection.destroy();
        }
        // TODO: move to uiResolver
        if (app.artboardTabsView) {
            app.artboardTabsView.destroy();
        }

        app.itemsCollection.removeTransformers();
        app.itemsCollection.destroy();

        app.artboard.destroy();
        app.router = null;

        this.el.innerHTML = '';
        this.el.removeEventListener('click', this._navigationHandler);
        this._navigationHandler = null;

        this.updateBodyAndMeta(false);
    }
}
