import { app } from "/{{%VERSION%}}/js/app";
import { View } from "/{{%VERSION%}}/js/core/core/View";
import { UploadImageView } from "/{{%VERSION%}}/js/modules/Controls/Image/UploadImageView";
import { BackgroundSelector } from "/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolver";
import { PatchShapeView } from "/{{%VERSION%}}/js/modules/Controls/PatchShape/PatchShapeView";
import { DomHelper } from "/{{%VERSION%}}/js/Helpers/Dom";
import template from "/{{%VERSION%}}/html/templates/Patches/CustomPatchView.html";

export class CustomPatchView extends View {
    initialize (options) {
        this.className = 'bct_custom_patch bct_tool_wrap';
        this.importTemplate = template;
        this.type = options.type || app.enums.TOOL_TYPE.CUSTOM_PATCH;
        this.mobile = options.mobile;
        this.events = {
            'click .bct_done' : 'onComplete',
            'click .bct_cancel' : 'onCancel'
        };

        this.render();
        return this;
    }

    render () {
        this.template('CustomPatchView', { isNew: this.isNewPatch() }, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.initUploadImageTool();
            this.initBackgroundTool();
            this.initPatchShapeTool();
        }, console.error.bind(console));
    }

    initUploadImageTool () {
        const imgElem = this.el.querySelector('.bct_addImage_tool');
        const uploadImageView = new UploadImageView();
        DomHelper.replaceNodes([imgElem], uploadImageView.el);
    }

    initBackgroundTool () {
        const bgElem = this.el.querySelector('.backgroundColorTool');

        if (!this.mobile) {
            const backgroundSelector = new BackgroundSelector({
                type: app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE,
                config: {},
                colorData: app.artboard.background
            });
            DomHelper.replaceNodes([bgElem], backgroundSelector.backgroundComponent.el);
        } else {
            DomHelper.cleanNode(bgElem);
        }
    }

    initPatchShapeTool () {
        const shapeElem = this.el.querySelector('.patchShapeTool');

        if (!this.mobile) {
            const patchShapeView = new PatchShapeView({
                shape: app.artboard.shape,
                mobile: this.mobile
            });
            DomHelper.replaceNodes([shapeElem], patchShapeView.el);
        } else {
            DomHelper.cleanNode(shapeElem);
        }
    }

    /**
     * Return patch is new or previously created
     * @return {boolean}
     */
    isNewPatch () {
        return !app.creationsCollection.current;
    }

    /**
     * Add new creation to the first available place
     * @param {Model} creation
     * @return {null|Promise<T>}
     */
    addPatchToArtboard (creation) {
        const addFunction = () => {
            const placement = app.artboard.frontStage.getFirstAvailablePlacement();
            if (placement) {
                const config = {
                    type: creation.get('type'),
                    image: creation.get('image'),
                    name: creation.get('name'),
                    placement: placement.name()
                };

                app.toolHandler.initPatchModel(app.itemsCollection, config.image, config, true);
            } else {
                if (this.mobile) {
                    const options = {
                        selectedCreation: creation.get('name')
                    };
                    app.router.navigate(app.router.ROUTE_PATH.CREATIONS, { silent: false }, options);
                } else {
                    app.creationsCollection.trigger('creation:select', creation.get('name'));
                }
            }

            app.itemsCollection.off('items:rendered', addFunction);
        };

        if (!app.itemsCollection.allRendered) {
            app.itemsCollection.on('items:rendered', addFunction, this);
        } else {
            addFunction();
        }
    }

    /**
     * Create/edit event handler
     */
    onComplete () {
        const creation = app.creationsCollection.setCreationFromArtboard(this.type);
        let navigateOptions = null;

        if (this.isNewPatch()) {
            // Add new creation to the first available place
            navigateOptions = {
                callback: () => {
                    this.addPatchToArtboard(creation);
                }
            };
        }
        this.navigateMainScreen(navigateOptions);
    }

    /**
     * Cancel event handler
     */
    onCancel () {
        this.navigateMainScreen();
    }

    /**
     * Navigate to the main product screen
     * @param {Object|null} options
     */
    navigateMainScreen (options = null) {
        app.creationsCollection.setCurrent(null);
        app.router.navigate(app.router.ROUTE_PATH.MAIN, { force: true }, options);
    }
}
