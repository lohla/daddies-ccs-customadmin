/**
 * Ihor Shamrai @ Guidance © 2019
 * Main controller / router / state manager / whatever-works-for-you
 * Handles attaching elements to the proper place, initializing views
 * */
'use strict';
import { Router } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { ArtboardTabsView } from '/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsView';
import { ArtboardDirectionView } from '/{{%VERSION%}}/js/modules/Controls/ArtboardDirection/ArtboardDirectionView';
import { ZoomView } from '/{{%VERSION%}}/js/modules/Controls/Zoom/ZoomView';
import { FaqView } from '/{{%VERSION%}}/js/modules/Controls/Faq/FaqView';
import { ClearButtonView } from '/{{%VERSION%}}/js/modules/Controls/ClearButton/ClearButtonView';
import { UploadImageView } from '/{{%VERSION%}}/js/modules/Controls/Image/UploadImageView';
import { SidebarHeaderView } from '/{{%VERSION%}}/js/modules/Sidebar/SidebarHeaderView';
import { SidebarControlsView } from '/{{%VERSION%}}/js/modules/Sidebar/SidebarControlsView';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper';
import enquire from 'enquire.js';

class UiResolver {
    constructor (routePathObj) {
        const mobilePoint = app.enums.MOBILE_BREAKPOINT;
        this.routePath = routePathObj;
        this.mediaQueries = {
            mobile: 'only screen and (max-width: ' + mobilePoint + 'px)',
            desktop: 'only screen and (min-width: ' + (mobilePoint + 1) + 'px)'
        };

        this.handlers = {};
        this.handlers[routePathObj.MAIN] = 'main';
        this.handlers[routePathObj.ADD_TEXT] = 'addText';
        this.handlers[routePathObj.EDIT_TEXT] = 'editText';
        this.handlers[routePathObj.ADD_IMAGE] = 'addImage';
        this.handlers[routePathObj.CUSTOM_TEXT] = 'customText';
        this.handlers[routePathObj.ADD_ITEMS] = 'itemsLibrary';
        this.handlers[routePathObj.ARTIST_SERIES] = 'artistSeries';
        this.handlers[routePathObj.CHANGE_IMAGE] = 'changeImage';
        this.handlers[routePathObj.COLOR_BY_NUMBER] = 'colorByNumber';
        this.handlers[routePathObj.COLOR_BY_AREA] = 'colorByArea';
        this.handlers[routePathObj.AI] = 'artificialIntelligence';
        this.handlers[routePathObj.AI_IMAGE] = 'artificialIntelligenceImage';
        this.handlers[routePathObj.BACKGROUND] = 'background';

        this.initMainControls();
        this.initSidebarTools();
	}

    changeTo (route, ...args) {
        const handler = this.handlers.hasOwnProperty(route) ? this.handlers[route] : null;
		if (!handler || typeof (this[handler]) !== 'function')
			return false;

		this.unsetCurrent(true);
		enquire.register(this.mediaQueries.mobile, {
			match : function() {
				//this.unsetCurrent(false);
				this[handler](true, ...args);
			}.bind(this)
		});
		enquire.register(this.mediaQueries.desktop, {
			match : function() {
				//this.unsetCurrent(false);
				this[handler](false, ...args);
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

    replaceNodes (nodes, node) {
        for (let i = 0, length = nodes.length; i < length; i++) {
            nodes[i].parentNode.replaceChild(node, nodes[i]);
        }
    }
    cleanAppend (node, child) {
        this.cleanNode(node);
        node.appendChild(child);
    }
    cleanNode (node) {
        while (node.firstChild) {
            node.removeChild(node.firstChild);
        }
    }
    /**
     * Remove nodes from DOM
     * @param {Array} nodes
     * @returns {UiResolver}
     */
    removeNodesFromDom (nodes) {
        if (nodes.length) {
            for (let node of nodes) {
                node.remove();
            }
        }

        return this;
    }

	/**
     * Building main controls visible on all pages
     * */
	initMainControls () {
        let nodes = null;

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
        let nodes = document.querySelectorAll('.bct_sidebar_header');
        this.replaceNodes(nodes, app.sidebarHeaderView.el);

        /* Sidebar Done / Clear View */
        const sidebarControlsView = new SidebarControlsView({
            router : app.router
        });
        nodes = app.main.el.querySelectorAll('.CanvasSidebarControlsView');
        this.replaceNodes(nodes, sidebarControlsView.el);

        /* UploadImage View */
        if (app.config.tools.addImage) {
            const uploadImageView = new UploadImageView();
            nodes = app.main.el.querySelectorAll('.UploadImage');
            this.replaceNodes(nodes, uploadImageView.el);
        }

        this.mainToolsBox = document.querySelector('.bct_tools');
        this.toolsWrapper = document.querySelector('.bct_tools_wrapper');
        this.sidebarControls = sidebarControlsView.el;

        if(app.config.tools.backgroundSelector) {
            this.initializeBackgroundDesktop();
            //this.adjustBgControl();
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
        const maxH = (stageSize.height * app.artboard.minParentSizePercents.y)

        app.zoomView = new ZoomView({
            targetObj: app.artboard,
            stageSize: { width: maxW, height: maxH },
            minimumScale : (app.enums.STAGE[app.artboard.type].ZOOM || {}).min || 0.6,
            maximumScale : (app.enums.STAGE[app.artboard.type].ZOOM || {}).max || 6
        });
        let nodes = app.main.el.querySelectorAll('.bct_main ~ .bct_main_canvas_tools .ZoomView');
        this.replaceNodes(nodes, app.zoomView.el);

        app.itemsCollection.minZoom = app.zoomView.minimumScale;
        app.itemsCollection.maxZoom = app.zoomView.maximumScale;
    }

    /**
     * Initialize ArtboardDirection control based on config.tools.artboardDirection parameter
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeArtboardDirection () {
        let nodes = app.main.el.querySelectorAll('.ArtboardDirectionView');

        if (app.config.tools.artboardDirection) {
            app.artboardDirectionView = new ArtboardDirectionView({
                parentElement: app.artboard.mainElem,
                direction: app.artboard.direction
            });

            this.replaceNodes(nodes, app.artboardDirectionView.el);
        } else {
           this.removeNodesFromDom(nodes);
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

                this.replaceNodes(nodes, layersCollectionView.el);
            }, console.warn.bind(console));
        } else {
            this.removeNodesFromDom(nodes);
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
            const faqView = new FaqView({
                contentBaseUrl: app.config.faqContentBaseUrl
            });
            this.replaceNodes(nodes, faqView.el);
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
                this.replaceNodes([desktopEl], faqGuidelineView.el);

                const faqGuidelineMobileView = new loader[1].FaqGuidelineMobileView({
                    content: faqGuidelineContent
                });
                this.replaceNodes([mobileEl], faqGuidelineMobileView.el);
            }, console.warn.bind(console));
        } else {
            this.removeNodesFromDom(nodes);
        }

        return this;
    }

    /**
     * Initialize Clear control
     * @returns {UiResolver}
     */
    initializeClearButton() {
        let nodes = app.main.el.querySelectorAll('.bct_clearButton');

        const clearButtonView = new ClearButtonView();
        this.replaceNodes(nodes, clearButtonView.el);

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
            app.artboardTabsView = new ArtboardTabsView({
                tabs: app.config.tabs,
                collection: app.tabsCollection
            });

            this.replaceNodes([wrapper], app.artboardTabsView.el);
        } else {
	        this.cleanNode(wrapper);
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
            this.cleanNode(bgElem);
            return;
        }

        const promises = [
            import('/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolver')
        ];
        Promise.all(promises).then((loader) => {
            /* Background select */
            if (app.config.tools.backgroundSelector) {
                const backgroundSelector = new loader[0].BackgroundSelector({
                    type: app.config.tools.backgroundSelector.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE
                });

                this.replaceNodes([bgElem], backgroundSelector.backgroundComponent.el);
                //this.cleanAppend(this.toolsWrapper, backgroundSelector.backgroundComponent.el);
            }

        }, console.warn.bind(console));
    }

    /**
     * Update Custom Background tool title & color icon
     * @returns {UiResolver}
     */
    adjustBgControl () {
        const label = app.config.tools.backgroundSelector.label || 'Background Color';
        const bgControl = this.mainToolsBox.querySelector('.bct_backgroundSelector_tool');
        const backgroundSelector = app.config.tools.backgroundSelector;

        bgControl.innerText = label;

        if (backgroundSelector.type === app.enums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            const previewElem = document.createElement('span');
            previewElem.classList.add('bct_dropdown_preview');
            previewElem.setAttribute('nav-link', bgControl.getAttribute('href'));
            bgControl.appendChild(previewElem);
            bgControl.classList.add('bct_backgroundSelector_custom');

            const item = BaseHelper.findById(backgroundSelector.colors, backgroundSelector.defaultOptionId);

            if (item) {
                previewElem.style.backgroundColor = item.hex;
            }
        }
    }

    setMainToolsVisibility (route) {
        const isMain = route === this.routePath.MAIN;

        this.mainToolsBox.classList.toggle('hiddenCustomizationTool', !isMain);
        this.sidebarControls.classList.toggle('hiddenCustomizationTool', !isMain);
    }

    /*----------- HANDLERS -----------*/
	/**
     * The "home" of the tool - just a default state
     * */
	main (mobile) {
        app.sidebarHeaderView.title = app.config.admin ? app.config.admin.title : 'Customization Tools';
        app.itemsCollection.removeTransformers();
        this.cleanNode(this.toolsWrapper);
    }

	/**
     * Add/Edit Image tool
     * */
    addImage (mobile, model) {
        if (!app.config.tools.addImage && !app.config.tools.itemsLibrary && !app.config.tools.adminImages && !app.config.tools.adminCustomText) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Image Tool';
        if (mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageMobileView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const mobileView = new loader[0].AddImageMobileView({
                    model : model
                });
                this.cleanAppend(this.toolsWrapper, mobileView.el);
                //node.appendChild(mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].AddImageView({
                    model : model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }


    /**
     * Items Library tool
     * */
    itemsLibrary (mobile) {
        if (!app.config.tools.itemsLibrary) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Drag & Drop Tool';

        const promises = [
            import('/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].ItemsLibraryView({
                mobile: mobile,
                items: app.config.tools.itemsLibrary.items || [],
                sidebarConf: app.config.tools.itemsLibrary.sidebar,
                maxItemSize: app.config.tools.itemsLibrary.maxItemSize
            });
            this.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Artist Series tool
     * */
    artistSeries (mobile) {
        if (!app.config.tools.artistSeries) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Drag & Drop';

        const promises = [
            import('/{{%VERSION%}}/js/modules/ArtistSeries/ArtistSeriesView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].ArtistSeriesView({
                mobile: mobile,
                items: app.config.tools.artistSeries.items || [],
                sidebarConf: app.config.tools.artistSeries.sidebar || null,
                maxItemSize: app.config.tools.artistSeries.maxItemSize || null
            });
            this.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Change Image tool
     * */
    changeImage (mobile) {
        if (!app.config.tools.customImageChange) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Change Placement of Image';

        const model = app.itemsCollection.initChangeImage();

        if (mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageMobileView')
            ];
            window.Promise.all(promises).then((loader) => {
                model.selectElement();

                const mobileView = new loader[0].AddImageMobileView({
                    model : model,
                    title : 'Change Image Tool'
                });
                this.cleanAppend(this.toolsWrapper, mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddImage/AddImageView')
            ];
            window.Promise.all(promises).then((loader) => {
                model.selectElement();

                const view = new loader[0].AddImageView({
                    model : model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

	/**
     * Add Text tool
     * */
    addText () {
        if (!app.config.tools.addText) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Add Text';
        const promises = [
            import('/{{%VERSION%}}/js/modules/AddText/AddTextView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const view = new loader[0].AddTextView({
                attachedElement: app.artboard.mainElem
            });
            this.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

	/**
     * Edit Text tool
     * */
    editText (mobile, model) {
        if (!app.config.tools.addText) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Edit text';
        if (mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddText/EditTextMobileView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const mobileView = new loader[0].EditTextMobileView({
                    model : model
                });
                this.cleanAppend(this.toolsWrapper, mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddText/EditTextView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].EditTextView({
                    model : model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

    /**
     * Change Text tool
     * */
    customText (mobile) {
        const toolConf = app.config.admin ? app.config.tools.adminCustomText : app.config.tools.customText;
        const viewName = app.config.admin ? 'CustomTextAdminView' : 'CustomTextView';
        if (!toolConf) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = app.config.admin ? 'Configure Text Styles' : 'Change Text in Each Field';
        const promises = [
            import('/{{%VERSION%}}/js/modules/CustomText/' + viewName + '.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const model = app.itemsCollection.initCustomText();

            const view = new loader[0][viewName]({
                mobile: mobile,
                model: model
            });
            this.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Color By Number tool
     * */
    colorByNumber (mobile) {
        if (!app.config.tools.colorByNumber) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Select a Color, Then Click an Area';
        const promises = [
            import('/{{%VERSION%}}/js/modules/ColorByNumber/ColorByNumberView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            let model = app.itemsCollection.initColorByNumber();

            if (mobile && app.toolPopup) {
                app.toolPopup.open(model);
                model = app.toolPopup.itemsCollection.initColorByNumber();
            }

            const view = new loader[0].ColorByNumberView({
                mobile: mobile,
                swatches: app.config.tools.colorByNumber.swatches || [],
                model: model
            });
            this.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Color By Area tool
     * */
    colorByArea (mobile) {
        if (!app.config.tools.colorByArea) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Select a color to change';
        const promises = [
            import('/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            let model = app.itemsCollection.initColorByArea();

            if (mobile && app.toolPopup) {
                app.toolPopup.open(model);
                model = app.toolPopup.itemsCollection.initColorByArea();
            }

            model.initialized.then(() => {
                const view = new loader[0].ColorByAreaView({
                    mobile: mobile,
                    swatches: app.config.tools.colorByArea.swatches || [],
                    model: model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            });
        }, console.warn.bind(console));
    }

    /**
     * Artificial Intelligence tool
     * */
    artificialIntelligence (mobile, model) {
        app.sidebarHeaderView.title = 'AI Image Tool';
        if (!mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/ArtificialIntelligence/AIView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].AIView({
                    model: model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

    /**
     * Artificial Intelligence Image tool
     * */
    artificialIntelligenceImage (mobile, model) {
        app.sidebarHeaderView.title = 'AI Image Tool';
        if (!mobile) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/ArtificialIntelligence/AIImageView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].AIImageView({
                    model: model
                });
                this.cleanAppend(this.toolsWrapper, view.el);
            }, console.warn.bind(console));
        }
    }

    /**
     * Background mobile tool
     * */
    background (mobile) {
        const backgroundSelector = app.config.tools.backgroundSelector;

        if (!backgroundSelector || !mobile) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        const promises = [
            import('/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolverMobile'),
        ];
        Promise.all(promises).then((loader) => {
            const backgroundSelector = new loader[0].BackgroundSelectorMobile({
                type: app.config.tools.backgroundSelector.type || app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE
            });

            this.cleanAppend(this.toolsWrapper, backgroundSelector.backgroundComponent.el);
        }, console.warn.bind(console));
    }
}

export default class AppRouter extends Router {
    initialize () {
        this.ROUTE_PATH = Object.freeze({
            MAIN: '/',
            ADD_TEXT: '/addText',
            EDIT_TEXT: '/editText',
            ADD_IMAGE: '/addImage',
            ADD_ITEMS: '/itemsLibrary',
            ARTIST_SERIES: '/artistSeries',
            CHANGE_IMAGE: '/changeImage',
            CUSTOM_TEXT: '/customText',
            COLOR_BY_NUMBER: '/colorByNumber',
            COLOR_BY_AREA: '/colorByArea',
            AI: '/ai',
            AI_IMAGE: '/aiImage',
            BACKGROUND: '/background'
        });

        this.uiResolver = new UiResolver(this.ROUTE_PATH);
        this.navigate(this.ROUTE_PATH.MAIN);

        return this;
    }

    navigate (route, options, ...args) {
        if (route && !(options || {}).silent) {
            this.routeToGo = route;

            if (this.uiResolver.changeTo(route, ...args)) {
                this.currentRoute = route;
                this.routeToGo = null;
            }
        }
    }
}
