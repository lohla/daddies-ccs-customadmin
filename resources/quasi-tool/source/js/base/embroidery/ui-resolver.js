'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class EmbroideryUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.EMBROIDERY_TEXT] = this.embroideryTextResolver.bind(this);
        handlers[this.routePath.ADD_EMBROIDERY_ICON] = this.addEmbroideryIcon.bind(this);
        handlers[this.routePath.EDIT_EMBROIDERY_ICON] = this.editEmbroideryIcon.bind(this);

        return handlers;
    }

    /**
     * Initialize Sidebar tools
     * @returns {UiResolver}
     */
    initSidebarTools () {
        super.initSidebarTools();

        // Enable/disable main tools
        app.itemsCollection.on('update', this.setMainToolsAvailability, this);
        this.setMainToolsAvailability();

        return this;
    }

    /**
     * Some actions before navigate to the new route
     * @param {Boolean} unsetMediaCheck
     * @param {String} route
     * @return {Boolean}
     */
    beforeChangeRoute (unsetMediaCheck, route) {
        let res = super.beforeChangeRoute(unsetMediaCheck, route);

        // Check tool availability and show warning if not
        if (res) {
            let checkToolType = null;
            switch (route) {
                case this.routePath.EMBROIDERY_TEXT:
                    checkToolType = app.enums.TOOL_TYPE.EMBROIDERY_TEXT;
                    break;
                case this.routePath.ADD_EMBROIDERY_ICON:
                case this.routePath.EDIT_EMBROIDERY_ICON:
                    checkToolType = app.enums.TOOL_TYPE.EMBROIDERY_ICON;
                    break;
            }
            if (checkToolType) {
                res = !app.main.checkToolIsDisabled(checkToolType, app.itemsCollection, true);
            }
        }

        // Zoom-in to fit working area (or zoom-out to fit entire stage)
        if (res && app.zoomView && route !== this.routePath.BACKGROUND) {
            const fitWorkingArea = route !== this.routePath.MAIN;
            const zoomAnimation = fitWorkingArea;
            app.zoomView.fitToScreen(fitWorkingArea, zoomAnimation);
        }

        return res;
    }

    /**
     * Disable main tools in sidebar based on added items
     */
    setMainToolsAvailability() {
        const sidebarTools = this.mainToolsBox.querySelectorAll('.bct_tool_item[data-tool]');

        sidebarTools.forEach((toolElem) => {
            const isDisabled = app.main.checkToolIsDisabled(toolElem.dataset.tool, app.itemsCollection, false);
            if (isDisabled) {
                toolElem.setAttribute('disabled', 'disabled');
            } else {
                toolElem.removeAttribute('disabled')
            }
        });
    }

    /*----------- UI controls & tools (overrides) -----------*/
    /**
     * Initialize Clear control
     * @returns {UiResolver}
     */
    initializeClearButton() {
        let nodes = app.main.el.querySelectorAll('.bct_main_canvas_tools .ClearButton');

        const promises = [
            import('/{{%VERSION%}}/js/modules/Controls/ClearButton/ClearButtonView')
        ];
        Promise.all(promises).then((loader) => {
            const clearButtonView = new loader[0].ClearButtonView({
                mobile: false
            });
            DomHelper.replaceNodes(nodes, clearButtonView.el);
        }, console.warn.bind(console));

        return this;
    }

    /**
     * Initialize Faq control if it's not Admin View
     * otherwise insert admin instructions
     * @returns {UiResolver}
     */
    initializeFaq() {
        const nodes = app.main.el.querySelectorAll('.FaqView');
        const promises = [
            import('/{{%VERSION%}}/js/modules/Controls/Faq/FaqView')
        ];
        Promise.all(promises).then((loader) => {
            const faqView = new loader[0].FaqView({
                contentBaseUrl: app.config.faqContentBaseUrl,
                showDropdown: app.main.isMobile()
            });
            DomHelper.replaceNodes(nodes, faqView.el);
        }, console.warn.bind(console));

        return this;
    }

    /**
     * Initialize Artboard Tabs based on config.tabs parameter
     * otherwise delete the control
     * @returns {UiResolver}
     */
    initializeArtboardTabs () {
        if (!app.main.isMobile()) {
            super.initializeArtboardTabs();
            return this;
        }

        const tabsWrapper = app.main.el.querySelector('.TabsButton');
        if ((app.config.tabs || []).length > 1) {
            const tabsContent = tabsWrapper.querySelector('.TabsDropdownView');
            const promises = [
                import('/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsDropdownView')
            ];
            Promise.all(promises).then((loader) => {
                app.artboardTabsView = new loader[0].ArtboardTabsDropdownView({
                    tabs: app.config.tabs,
                    collection: app.tabsCollection,
                    className: 'TabsDropdownView',
                    parentElem: tabsWrapper,
                    tabsCarousel: false,
                    dropdownOpen: true
                });
                DomHelper.replaceNodes([tabsContent], app.artboardTabsView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.cleanNode(tabsWrapper);
        }

        return this;
    }

    /*----------- HANDLERS -----------*/
    /**
     * Embroidery Text tool
     * @param {Boolean} mobile
     * */
    embroideryTextResolver (mobile) {
        if (!app.config.tools.embroideryText) {
            this.router.navigateHome();
            return;
        }

        let model = app.itemsCollection.findModelByKey('type', app.enums.TOOL_TYPE.EMBROIDERY_TEXT);
        if (model) {
            window.setTimeout(() => model.editElement(), 0);
        } else {
            app.toolHandler.parseText(app.itemsCollection, { name: '' }).then((textModel) => {
                this.addEmbroideryText(mobile, textModel);
            });
        }
    }

    /**
     * Add Embroidery Text tool
     * @param {Boolean} mobile
     * @param {Object} model
     * */
    addEmbroideryText (mobile, model) {
        app.sidebarHeaderView.title = 'Text Tool';
        const promises = [
            import('/{{%VERSION%}}/js/modules/EmbroideryText/EmbroideryTextView.js')
        ];
        window.Promise.all(promises).then((loader) => {
            const view = new loader[0].EmbroideryTextView({
                model: model,
                attachedElement: app.artboard.mainElem
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Add Embroidery Icon
     * @param {Boolean} mobile
     * */
    addEmbroideryIcon (mobile) {
        if (!app.config.tools.embroideryIcon) {
            this.router.navigateHome();
            return;
        }

        const model = app.itemsCollection.findModelByKey('type', app.enums.TOOL_TYPE.EMBROIDERY_ICON);
        if (model) {
            window.setTimeout(() => model.editElement(), 0);
            return;
        }

        const promises = [
            import('/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryAddIconView')
        ];
        Promise.all(promises).then((loader) => {
            const view = new loader[0].EmbroideryAddIconView({
                mobile: mobile,
                items: app.config.tools.embroideryIcon.items || [],
                sidebarConf: app.config.tools.embroideryIcon.sidebar
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Edit Embroidery Icon
     * @param {Boolean} mobile
     * @param {Object} model
     * */
    editEmbroideryIcon (mobile, model) {
        if (!app.config.tools.embroideryIcon) {
            this.router.navigateHome();
            return;
        }

        const promises = [
            import('/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryEditIconView')
        ];
        Promise.all(promises).then((loader) => {
            const view = new loader[0].EmbroideryEditIconView({
                mobile: mobile,
                model: model
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
            app.sidebarHeaderView.title = 'Add Icon';
        }, console.warn.bind(console));
    }
}
