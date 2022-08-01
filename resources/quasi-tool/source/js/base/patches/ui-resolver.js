'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class PatchesUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.CUSTOM_PATCH] = this.customPatchMain.bind(this);
        handlers[this.routePath.CUSTOM_PATCH_BACKGROUND] = this.customPatchBackground.bind(this);
        handlers[this.routePath.PATCHES_LIBRARY] = this.patchesLibrary.bind(this);
        handlers[this.routePath.CREATIONS] = this.creationsList.bind(this);

        return handlers;
    }

    /**
     * Some actions before navigate to the new route
     * @param {Boolean} unsetMediaCheck
     */
    beforeChangeRoute (unsetMediaCheck) {
        super.beforeChangeRoute(unsetMediaCheck);

        // Un-highlight creations
        app.artboard.frontStage.unhighlightPlacements();
    }

    /**
     * Change artboard type (switching between product and patch views)
     * @param {String} newType
     * @param {Object} config
     * @param {Object|null} data
     */
    changeArtboardType (newType, config, data) {
        if (app.artboard.type === newType)
            return;

        // Show or hide Artboard Shape
        const shapeEnabled = newType === app.enums.TYPE.PATCH;
        this.initializeArtboardShape(shapeEnabled, data ? data.shape : null);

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
     * Initialize or unset ArtboardShape control
     * @param {Boolean} enabled
     * @param {String|null} shape
     * @returns {UiResolver}
     */
    initializeArtboardShape (enabled, shape) {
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

    /**
     * Initialize Creations List
     * @param {Boolean} mobile
     * @param {Object|null} options
     * @returns {UiResolver}
     */
    initializeCreationsList (mobile, options) {
        const promises = [
            import('/{{%VERSION%}}/js/modules/Patches/Creations/CreationsListView')
        ];
        Promise.all(promises).then((loader) => {
            const view = new loader[0].CreationsListView(Object.assign({
                mobile: mobile,
                collection: app.creationsCollection
            }, options));

            if (mobile) {
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            } else {
                this.toolsWrapper.appendChild(view.el);
            }
        }, console.warn.bind(console));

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
            this.changeArtboardType(app.config.type, {
                tabs: app.config.tabs,
                direction: app.config.direction
            }, app.tmpSavedData);

            // Restore initial homepage route path
            this.router.setHomeRoutePath(this.routePath.MAIN);
        } else {
            this.setControlsVisibility(app.artboard.type);

            const shapeEnabled = app.artboard.type === app.enums.TYPE.PATCH;
            this.initializeArtboardShape(shapeEnabled, null);
        }

        // Render default main screen
        super.main(mobile, {});

        // Init creations list view (or update counter)
        if (!mobile) {
            const creationsConfig = {
                selectedCreation: (config || {}).selectedCreation
            };
            this.initializeCreationsList(mobile, creationsConfig);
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
     * Custom Patch main screen
     * @param {Boolean} mobile
     * @param {Object} model
     * */
    customPatchMain (mobile, model) {
        if (!app.config.tools.customPatch) {
            this.router.navigateHome();
            return;
        }

        if (app.artboard.type !== app.enums.TYPE.PATCH) {
            // Save main artboard data
            app.main.saveTempData();

            // Change artboard type
            const creationData = app.creationsCollection.current ? app.creationsCollection.current.get('data') : null;
            const data = creationData ? {
                shape: creationData.shape,
                background: creationData.background,
                models: [{
                    items: creationData.items
                }]
            } : null;
            this.changeArtboardType(app.enums.TYPE.PATCH, {
                tabs: null
            }, data);

            // Update homepage route path
            this.router.setHomeRoutePath(this.routePath.CUSTOM_PATCH);
        }

        app.sidebarHeaderView.title = 'Custom Patch';
        const promises = [
            import('/{{%VERSION%}}/js/modules/Patches/Custom/CustomPatchView')
        ];

        Promise.all(promises).then((loader) => {
            const view = new loader[0].CustomPatchView({
                mobile: mobile,
                model: model
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Custom Patch background screen (mobile)
     * @param {Boolean} mobile
     **/
    customPatchBackground (mobile) {
        const bgElem = this.toolsWrapper.querySelectorAll('.bct_patch_background');

        if (!bgElem || !mobile) {
            this.router.navigateHome();
            return;
        }

        const bgConfig = {
            type: app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE
        };
        const bgColorData = app.artboard.background;
        this.initializeBackgroundColorTool(mobile, bgConfig, bgColorData, (backgroundView) => {
            DomHelper.cleanAppend(this.toolsWrapper, backgroundView.backgroundComponent.el);
        });
    }

    /**
     * Premade Patches tool
     * @param {Boolean} mobile
     * */
    patchesLibrary (mobile) {
        if (!app.config.tools.patchesLibrary) {
            this.router.navigateHome();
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
     * Your Creations
     * @param {Boolean} mobile
     * @param {Object} options
     */
    creationsList (mobile, options) {
        app.sidebarHeaderView.title = 'Your Creations';
        this.initializeCreationsList(mobile, options);
    }
}
