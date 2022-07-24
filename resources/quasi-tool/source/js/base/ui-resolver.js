'use strict';
import enquire from 'enquire.js';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { SidebarHeaderView } from '/{{%VERSION%}}/js/modules/Sidebar/SidebarHeaderView';
import { SidebarControlsView } from '/{{%VERSION%}}/js/modules/Sidebar/SidebarControlsView';

export class UiResolver {
    /**
     * @param {AppRouter} router
     */
    constructor (router) {
        const mobilePoint = app.enums.MOBILE_BREAKPOINT;
        this.mediaQueries = {
            mobile: 'only screen and (max-width: ' + mobilePoint + 'px)',
            desktop: 'only screen and (min-width: ' + (mobilePoint + 1) + 'px)'
        };

        this.router = router;
        this.routePath = router.ROUTE_PATH;
        this.handlers = this.getHandlers();

        this.mainToolsBox = app.main.el.querySelector('.bct_tools');
        this.toolsWrapper = app.main.el.querySelector('.bct_tools_wrapper');

        this.initMainControls();
        this.initSidebarTools();
    }

    getHandlers () {
        const handlers = {};
        handlers[this.routePath.MAIN] = this.main.bind(this);
        handlers[this.routePath.ADD_TEXT] = this.addText.bind(this);
        handlers[this.routePath.EDIT_TEXT] = this.editText.bind(this);
        handlers[this.routePath.ADD_IMAGE] = this.addImage.bind(this);
        handlers[this.routePath.ADD_ITEMS] = this.itemsLibrary.bind(this);
        handlers[this.routePath.BACKGROUND] = this.background.bind(this);

        return handlers;
    }

    changeTo (route, ...args) {
        const handler = this.handlers.hasOwnProperty(route) ? this.handlers[route] : null;
        if (!handler || typeof (handler) !== 'function')
            return false;

        this.unsetCurrent(true);
        enquire.register(this.mediaQueries.mobile, {
            match : function() {
                //this.unsetCurrent(false);
                handler(true, ...args);
            }.bind(this)
        });
        enquire.register(this.mediaQueries.desktop, {
            match : function() {
                //this.unsetCurrent(false);
                handler(false, ...args);
            }.bind(this)
        });
        this.setMainToolsVisibility(route);

        return true;
    }

    unsetCurrent (unsetMediaCheck) {
        if (unsetMediaCheck) {
            enquire.unregister(this.mediaQueries.mobile);
            enquire.unregister(this.mediaQueries.desktop);
        }
        if (app.toolPopup && app.toolPopup.opened) {
            app.toolPopup.close(true);
        }
    }

    /*----------- UI controls & tools -----------*/
    /**
     * Building main controls visible on all pages
     * */
    initMainControls () {
        // Main tools
        this.initializeZoom();
        this.initializeLayers();
        this.initializeArtboardDirection();

        // Faq tools
        this.initializeFaq();
        this.initializeFaqGuideline();

        // Clear button
        this.initializeClearButton();

        // Tabs
        this.initializeArtboardTabs();

        return this;
    }

    /**
     * Initialize Sidebar tools
     * @returns {UiResolver}
     */
    initSidebarTools () {
        /* Sidebar Header */
        app.sidebarHeaderView = new SidebarHeaderView();
        let nodes = app.main.el.querySelectorAll('.bct_sidebar_header');
        DomHelper.replaceNodes(nodes, app.sidebarHeaderView.el);

        /* Sidebar Done / Clear View */
        const sidebarControlsView = new SidebarControlsView({
            router : this.router
        });
        nodes = app.main.el.querySelectorAll('.CanvasSidebarControlsView');
        DomHelper.replaceNodes(nodes, sidebarControlsView.el);
        this.sidebarControls = sidebarControlsView.el;


        if (app.config.tools.backgroundSelector) {
            this.initializeBackgroundDesktop();
        }

        if (app.config.tools.addImage) {
            this.initializeUploadImage();
        }

        // Check available tools in config
        const toolElems = this.mainToolsBox.querySelectorAll('[data-tool]');
        for (let i = 0; i < toolElems.length; i++) {
            const toolKey = toolElems[i].getAttribute('data-tool');
            if (toolKey && !app.config.tools[toolKey]) {
                toolElems[i].remove();
            }
        }

        return this;
    }

    /**
     * Initialize artboard Zoom control
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeZoom () {
        const stageSize = app.artboard.frontStage.getWorkingArea();
        const maxW = (stageSize.width * app.artboard.minParentSizePercents.x);
        const maxH = (stageSize.height * app.artboard.minParentSizePercents.y);
        const nodes = app.main.el.querySelectorAll('.bct_main ~ .bct_main_canvas_tools .ZoomView');

        const promises = [
            import('/{{%VERSION%}}/js/modules/Controls/Zoom/ZoomView')
        ];
        Promise.all(promises).then((loader) => {
            app.zoomView = new loader[0].ZoomView({
                targetObj: app.artboard,
                stageSize: { width: maxW, height: maxH },
                minimumScale : (app.enums.STAGE[app.artboard.type].ZOOM || {}).min || 0.6,
                maximumScale : (app.enums.STAGE[app.artboard.type].ZOOM || {}).max || 6
            });
            DomHelper.replaceNodes(nodes, app.zoomView.el);

            app.itemsCollection.minZoom = app.zoomView.minimumScale;
            app.itemsCollection.maxZoom = app.zoomView.maximumScale;
        }, console.warn.bind(console));
    }

    /**
     * Initialize ArtboardDirection control based on config.tools.artboardDirection parameter
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeArtboardDirection () {
        let nodes = app.main.el.querySelectorAll('.ArtboardDirectionView');

        if (app.config.tools.artboardDirection) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/Controls/ArtboardDirection/ArtboardDirectionView')
            ];
            Promise.all(promises).then((loader) => {
                app.artboardDirectionView = new loader[0].ArtboardDirectionView({
                    parentElement: app.artboard.mainElem,
                    direction: app.artboard.direction
                });
                DomHelper.replaceNodes(nodes, app.artboardDirectionView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.removeNodesFromDom(nodes);
        }

        return this;
    }

    /**
     * Initialize Layers control based on config.tools.layersList parameter
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeLayers () {
        let nodes = app.main.el.querySelectorAll('.LayersView');

        if (app.config.tools.layersList) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/Controls/Layers/LayersCollectionView')
            ];
            Promise.all(promises).then((loader) => {
                /* Layers module */
                const layersCollectionView = new loader[0].LayersCollectionView({
                    collection: app.itemsCollection
                });

                DomHelper.replaceNodes(nodes, layersCollectionView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.removeNodesFromDom(nodes);
        }

        return this;
    }

    /**
     * Initialize Faq control if it's not Admin View
     * otherwise insert admin instructions
     * @returns {UiResolver}
     */
    initializeFaq() {
        const nodes = app.main.el.querySelectorAll('.FaqView');
        if (!app.config.admin) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/Controls/Faq/FaqView')
            ];
            Promise.all(promises).then((loader) => {
                const faqView = new loader[0].FaqView({
                    contentBaseUrl: app.config.faqContentBaseUrl
                });
                DomHelper.replaceNodes(nodes, faqView.el);
            }, console.warn.bind(console));
        } else if (app.config.admin.instructions) {
            nodes[0].remove();
            document.querySelector('.bct_tools_info').innerHTML = '<div class="bct_admin_info">' + app.config.admin.instructions + '</div>';
        }

        return this;
    }

    /**
     * Initialize FaqGuideline control if a type is "SKATEBOARD"
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeFaqGuideline() {
        const desktopEl = app.main.el.querySelector('.GuidelineFaqView.hidden-mobile');
        const mobileEl = app.main.el.querySelector('.GuidelineFaqView.hidden-desktop');
        let nodes = [desktopEl, mobileEl];

        if (app.config.type === app.enums.TYPE.SKATEBOARD || app.config.type === app.enums.TYPE.GRIPTAPE) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/Controls/FaqGuideline/FaqGuidelineView'),
                import('/{{%VERSION%}}/js/modules/Controls/FaqGuideline/FaqGuidelineMobileView'),
                import('/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineContentView.html')
            ];
            Promise.all(promises).then((loader) => {
                const faqGuidelineContent = loader[2].default;

                const faqGuidelineView = new loader[0].FaqGuidelineView({
                    content: faqGuidelineContent
                });
                DomHelper.replaceNodes([desktopEl], faqGuidelineView.el);

                const faqGuidelineMobileView = new loader[1].FaqGuidelineMobileView({
                    content: faqGuidelineContent
                });
                DomHelper.replaceNodes([mobileEl], faqGuidelineMobileView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.removeNodesFromDom(nodes);
        }

        return this;
    }

    /**
     * Initialize Clear control
     * @returns {UiResolver}
     */
    initializeClearButton() {
        let nodes = app.main.el.querySelectorAll('.bct_clearButton');

        const promises = [
            import('/{{%VERSION%}}/js/modules/Controls/ClearButton/ClearButtonView')
        ];
        Promise.all(promises).then((loader) => {
            const clearButtonView = new loader[0].ClearButtonView();
            DomHelper.replaceNodes(nodes, clearButtonView.el);
        }, console.warn.bind(console));

        return this;
    }

    /**
     * Initialize Artboard Tabs based on config.tabs parameter
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeArtboardTabs () {
        let wrapper = app.main.el.querySelector('.bct_artboard_tabs_wrapper');

        if ((app.config.tabs || []).length > 1) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsView')
            ];
            Promise.all(promises).then((loader) => {
                app.artboardTabsView = new loader[0].ArtboardTabsView({
                    tabs: app.config.tabs,
                    collection: app.tabsCollection
                });
                DomHelper.replaceNodes([wrapper], app.artboardTabsView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.cleanNode(wrapper);
        }

        return this;
    }

    /**
     * Initialize Background selector
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeBackgroundDesktop () {
        const bgElem = this.mainToolsBox.querySelector('div.backgroundColorTool');

        if (!app.config.tools.backgroundSelector) {
            DomHelper.cleanNode(bgElem);
            return;
        }

        const promises = [
            import('/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolver')
        ];
        Promise.all(promises).then((loader) => {
            /* Background select */
            if (app.config.tools.backgroundSelector) {
                const backgroundSelector = new loader[0].BackgroundSelector({
                    type: app.config.tools.backgroundSelector.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE,
                    config: app.config.tools.backgroundSelector,
                    colorData: app.artboard.background
                });

                DomHelper.replaceNodes([bgElem], backgroundSelector.backgroundComponent.el);
                //this.cleanAppend(this.toolsWrapper, backgroundSelector.backgroundComponent.el);
            }

        }, console.warn.bind(console));
    }

    /**
     * Initialize Upload Image tool
     * @returns {UiResolver}
     */
    initializeUploadImage () {
        const nodes = this.mainToolsBox.querySelectorAll('.UploadImage');

        const promises = [
            import('/{{%VERSION%}}/js/modules/Controls/Image/UploadImageView')
        ];
        Promise.all(promises).then((loader) => {
            const uploadImageView = new loader[0].UploadImageView();
            DomHelper.replaceNodes(nodes, uploadImageView.el);
        }, console.warn.bind(console));
    }

    setMainToolsVisibility (route) {
        const isMain = route === this.routePath.MAIN;

        this.mainToolsBox.classList.toggle('hiddenCustomizationTool', !isMain);
        this.sidebarControls.classList.toggle('hiddenCustomizationTool', !isMain);
    }

    /*----------- HANDLERS -----------*/
    /**
     * The "home" of the tool - just a default state
     * @param {Boolean} mobile
     * @param {Object} config
     * */
    main (mobile, config) {
        app.sidebarHeaderView.title = config.title || 'Customization Tools';
        app.itemsCollection.removeTransformers();
        DomHelper.cleanNode(this.toolsWrapper);
    }

    /**
     * Background color mobile tool
     * @param {Boolean} mobile
     * @param {Object} config
     * @param {Object} colorData
     * */
    backgroundColor (mobile, config, colorData) {
        const promises = [
            import('/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolver' + (mobile ? 'Mobile' : '')),
        ];
        Promise.all(promises).then((loader) => {
            const viewName = 'BackgroundSelector' + (mobile ? 'Mobile' : '');
            const backgroundSelector = new loader[0][viewName]({
                type: config.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE,
                config: config,
                colorData: colorData
            });

            DomHelper.cleanAppend(this.toolsWrapper, backgroundSelector.backgroundComponent.el);
        }, console.warn.bind(console));
    }

    /**
     * Background mobile tool
     * @param {Boolean} mobile
     * @param {Object} config
     * @param {Object} colorData
     * */
    background (mobile) {
        const backgroundSelector = app.config.tools.backgroundSelector;

        if (!backgroundSelector || !mobile) {
            this.router.navigateHome();
            return;
        }

        this.backgroundColor(mobile, app.config.tools.backgroundSelector, app.artboard.background);
    }

    /**
     * Add Text tool
     * */
    addText () {
        app.sidebarHeaderView.title = 'Add Text';
        const promises = [
            import('/{{%VERSION%}}/js/modules/AddText/AddTextView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const view = new loader[0].AddTextView({
                attachedElement: app.artboard.mainElem
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Edit Text tool
     * */
    editText (mobile, model) {
        app.sidebarHeaderView.title = 'Edit text';
        if (mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddText/EditTextMobileView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const mobileView = new loader[0].EditTextMobileView({
                    model: model
                });
                DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddText/EditTextView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].EditTextView({
                    model: model
                });
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

    /**
     * Add/Edit Image tool
     * */
    addImage (mobile, model) {
        app.sidebarHeaderView.title = 'Image Tool';
        if (mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageMobileView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const mobileView = new loader[0].AddImageMobileView({
                    model: model
                });
                DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
                //node.appendChild(mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].AddImageView({
                    model: model
                });
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

    /**
     * Items Library tool
     * @param {Boolean} mobile
     * @param {Object} config
     * */
    itemsLibrary (mobile, config) {
        app.sidebarHeaderView.title = 'Drag & Drop Tool';

        const promises = [
            import('/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].ItemsLibraryView({
                mobile: mobile,
                items: config.items || [],
                sidebarConf: config.sidebar,
                maxItemSize: config.maxItemSize
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }
}
