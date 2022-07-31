'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class PatchesUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.BACKGROUND] = this.background.bind(this);
        handlers[this.routePath.CUSTOM_PATCH] = this.customPatch.bind(this);
        //handlers[this.routePath.CUSTOM_EMBROIDERY] = this.customEmbroidery.bind(this);
        handlers[this.routePath.PATCHES_LIBRARY] = this.patchesLibrary.bind(this);

        return handlers;
    }

    unsetCurrent (unsetMediaCheck) {
        super.unsetCurrent(unsetMediaCheck);

        // Un-highlight creations
        app.artboard.frontStage.highlightPlacements([], false);
    }

    changeScreenType (newType, config, data) {
        if (app.artboard.type === newType)
            return;

        // Show or hide Artboard Shape
        const shapeEnabled = newType === app.enums.TYPE.PATCH;
        this.setArtboardShape(shapeEnabled, data ? data.shape : null);

        // Show hide main controls depending on artboard type
        this.setControlsVisibility(newType);

        // Change stage type
        const artboardConfig = Object.assign({
            type: newType
        }, config);
        if (data && data.background) {
            artboardConfig.background = data.background;
        }

        app.main.changeArtboardType(artboardConfig, data ? data.models : null);
    }


    /*----------- UI controls & tools -----------*/
    /**
     * Show/hide main controls depending on artboard type
     * @param {String} type
     */
    setControlsVisibility (type) {
        const controlsVisible = type === app.enums.TYPE.PATCH;
        app.artboard.mainElem.classList.toggle('bct_main_controls_hidden', !controlsVisible);
        app.artboard.mainElem.classList.toggle('bct_main_with_desc', !controlsVisible);
    }

    /**
     * Initialize or remove ArtboardShape control
     * @param {Boolean} enabled
     * @param {String|null} shape
     * @returns {UiResolver}
     */
    setArtboardShape (enabled, shape) {
        const nodes = app.main.el.querySelectorAll('.ArtboardShapeView');

        if (enabled) {
            const promises = [
                import('/{{%VERSION%}}/js/modules/Controls/ArtboardShape/ArtboardShapeView')
            ];
            Promise.all(promises).then((loader) => {
                app.artboardShapeView = new loader[0].ArtboardShapeView({
                    parentElement: app.artboard.mainElem,
                    shape: shape
                });
                DomHelper.replaceNodes(nodes, app.artboardShapeView.el);
            }, console.warn.bind(console));
        } else {
            DomHelper.cleanNode(nodes[0]);
            app.artboardShapeView = null;
        }

        return this;
    }

    /*----------- HANDLERS -----------*//**
     * The "home" of the tool - just a default state
     * @param {Boolean} mobile
     * @param {Object} config
     * */
    main (mobile, config) {
        if (app.artboard.type !== app.config.type) {
            // Restore initial artboard type
            this.changeScreenType(app.config.type, {
                tabs: app.config.tabs,
                direction: app.config.direction
            }, app.tmpSavedData);

            // Restore initial homepage route path
            this.router.setHomeRoutePath(this.routePath.MAIN);
        } else {
            this.setControlsVisibility(app.artboard.type);

            const shapeEnabled = app.artboard.type === app.enums.TYPE.PATCH;
            this.setArtboardShape(shapeEnabled, null);
        }

        // Render default main screen
        super.main(mobile, {});

        // Init creations list view (or update counter)
        if (!mobile) {
            const creationsConfig = {
                selectedCreation: (config || {}).selectedCreation
            };
            this.creationsList(mobile, creationsConfig);
        } else {
            const creationsTool = this.mainToolsBox.querySelector('.bct_creations_tool');
            if (creationsTool) {
                creationsTool.setAttribute('data-count', app.creationsCollection.getModelsArray().length);
            }
        }

        // Run callbacks
        if (config && typeof (config.callback) === 'function') {
            config.callback.apply(this);
        }
    }

    /**
     * Custom Patch tool
     * */
    customPatch (mobile) {
        if (!app.config.tools.customPatch) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Premade Patches';

        /*const promises = [
            import('/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].ItemsLibraryView({
                mobile: mobile,
                items: app.config.tools.patchesLibrary.items || [],
                sidebarConf: app.config.tools.patchesLibrary.sidebar,
                maxItemSize: app.config.tools.patchesLibrary.maxItemSize
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));*/
    }

    /**
     * Premade Patches tool
     * */
    patchesLibrary (mobile) {
        if (!app.config.tools.patchesLibrary) {
            app.router.navigate(this.routePath.MAIN);
            return;
        }

        app.sidebarHeaderView.title = 'Premade Patches';

        const promises = [
            import('/{{%VERSION%}}/js/modules/Patches/Premade/PremedePatchesView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].PremadePatchesView({
                mobile: mobile,
                items: app.config.tools.patchesLibrary.items || [],
                sidebarConf: app.config.tools.patchesLibrary.sidebar,
                maxItemSize: app.config.tools.patchesLibrary.maxItemSize
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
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

            DomHelper.cleanAppend(this.toolsWrapper, backgroundSelector.backgroundComponent.el);
        }, console.warn.bind(console));
    }
}
