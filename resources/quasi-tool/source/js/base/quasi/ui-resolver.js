'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class QuasiUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.CUSTOM_TEXT] = this.customText.bind(this);
        handlers[this.routePath.ARTIST_SERIES] = this.artistSeries.bind(this);
        handlers[this.routePath.CHANGE_IMAGE] = this.changeImage.bind(this);
        handlers[this.routePath.COLOR_BY_NUMBER] = this.colorByNumber.bind(this);
        handlers[this.routePath.COLOR_BY_AREA] = this.colorByArea.bind(this);
        handlers[this.routePath.AI_GENERATOR] = this.aiGenerator.bind(this);
        handlers[this.routePath.AI_CREATIONS] = this.aiCreations.bind(this);
        handlers[this.routePath.AI_IMAGES] = this.aiCreationImages.bind(this);

        return handlers;
    }

    /**
     * Some actions before navigate to the new route
     * @param {Boolean} unsetMediaCheck
     * @param {String} route
     * @return {Boolean}
     */
    beforeChangeRoute (unsetMediaCheck, route) {
        const res = super.beforeChangeRoute(unsetMediaCheck, route);

        // close tool popup
        if (app.toolPopup && app.toolPopup.opened) {
            app.toolPopup.close(true);
        }

        return res;
    }

    /**
     * Initialize AI Creations List
     * @param {Boolean} mobile
     * @param {Object|null} options
     * @returns {UiResolver}
     */
    initializeAiCreations (mobile) {
        const promises = [
            import('/{{%VERSION%}}/js/modules/ArtificialIntelligence/AiCreationsView')
        ];
        Promise.all(promises).then((loader) => {
            const view = new loader[0].AiCreationsView({
                mobile: mobile,
                collection: app.aiCollection
            });

            if (mobile) {
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            } else {
                this.toolsWrapper.appendChild(view.el);
            }
        }, console.warn.bind(console));

        return this;
    }

    /*----------- HANDLERS -----------*/
    /**
     * The "home" of the tool - just a default state
     * @param {Boolean} mobile
     * @param {Object} config
     * */
    main (mobile, config) {
        const title = app.config.admin ? app.config.admin.title : 'Customization Tools';
        super.main(mobile, { title: title });

        if (app.config.tools.aiImage && app.aiCollection) {
            if (!mobile) {
                this.initializeAiCreations(mobile);
            } else {
                const creationsTool = this.mainToolsBox.querySelector('.bct_ai_creations_tool');
                if (creationsTool) {
                    creationsTool.setAttribute('data-count', app.aiCollection.getCreationsList().length);
                    creationsTool.setAttribute('data-limit', app.aiCollection.limit);
                }
            }
        }
    }

    /**
     * Add Text tool
     * */
    addText () {
        if (!app.config.tools.addText) {
            this.router.navigateHome();
            return;
        }

        super.addText();
    }

    /**
     * Edit Text tool
     * @param {Boolean} mobile
     * @param {Object} model
     * */
    editText (mobile, model) {
        if (!app.config.tools.addText) {
            this.router.navigateHome();
            return;
        }

        super.editText(mobile, model);
    }

    /**
     * Add/Edit Image tool
     * @param {Boolean} mobile
     * @param {Object} model
     * */
    addImage (mobile, model) {
        if (!app.config.tools.addImage && !app.config.tools.itemsLibrary && !app.config.tools.adminImages && !app.config.tools.adminCustomText) {
            this.router.navigateHome();
            return;
        }

        super.addImage(mobile, model);
    }

    /**
     * Items Library tool
     * @param {Boolean} mobile
     * @param {Object} config
     * */
    itemsLibrary (mobile, config) {
        if (!app.config.tools.itemsLibrary) {
            this.router.navigateHome();
            return;
        }

        super.itemsLibrary(mobile, app.config.tools.itemsLibrary);
    }

    /**
     * Artist Series tool
     * @param {Boolean} mobile
     * */
    artistSeries (mobile) {
        if (!app.config.tools.artistSeries) {
            this.router.navigateHome();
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * Change Image tool
     * @param {Boolean} mobile
     * */
    changeImage (mobile) {
        if (!app.config.tools.customImageChange) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Change Placement of Image';

        const model = app.toolHandler.initChangeImageTool(app.itemsCollection);

        model.then((imgModel) => {
            if (mobile) {
                const promises = [
                    import('/{{%VERSION%}}/js/modules/AddImage/AddImageMobileView')
                ];
                window.Promise.all(promises).then((loader) => {
                    imgModel.selectElement();

                    const mobileView = new loader[0].AddImageMobileView({
                        model : imgModel,
                        title : 'Change Image Tool'
                    });
                    DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
                }, console.warn.bind(console));
            } else {
                const promises = [
                    import('/{{%VERSION%}}/js/modules/AddImage/AddImageView')
                ];
                window.Promise.all(promises).then((loader) => {
                    imgModel.selectElement();

                    const view = new loader[0].AddImageView({
                        model : imgModel
                    });
                    DomHelper.cleanAppend(this.toolsWrapper, view.el);
                }, console.warn.bind(console));
            }
        });
    }

    /**
     * Change Text tool
     * @param {Boolean} mobile
     * */
    customText (mobile) {
        const toolConf = app.config.admin ? app.config.tools.adminCustomText : app.config.tools.customText;
        const viewName = app.config.admin ? 'CustomTextAdminView' : 'CustomTextView';
        if (!toolConf) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = app.config.admin ? 'Configure Text Styles' : 'Change Text in Each Field';
        const promises = [
            import('/{{%VERSION%}}/js/modules/CustomText/' + viewName + '.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const model = app.toolHandler.initChangeTextTool(app.itemsCollection);

            model.then((txtModel) => {
                const view = new loader[0][viewName]({
                    mobile: mobile,
                    model: txtModel
                });
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            });
        }, console.warn.bind(console));
    }

    /**
     * Color By Number tool
     * @param {Boolean} mobile
     * */
    colorByNumber (mobile) {
        if (!app.config.tools.colorByNumber) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Select a Color, Then Click an Area';
        const promises = [
            import('/{{%VERSION%}}/js/modules/ColorByNumber/ColorByNumberView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const mainModel = app.toolHandler.initColorByNumber(app.itemsCollection);
            const setSidebarView = (model) => {
                const view = new loader[0].ColorByNumberView({
                    mobile: mobile,
                    swatches: app.config.tools.colorByNumber.swatches || [],
                    model: model
                });
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            };

            mainModel.then((cbnModel) => {
                if (mobile && app.toolPopup) {
                    // mobile popup
                    app.toolPopup.open(cbnModel);
                    const popupModel = app.toolHandler.initColorByNumber(app.toolPopup.itemsCollection);
                    popupModel.then((resModel) => {
                        setSidebarView(resModel);
                    });
                } else {
                    setSidebarView(cbnModel);
                }

            });
        }, console.warn.bind(console));
    }

    /**
     * Color By Area tool
     * @param {Boolean} mobile
     * */
    colorByArea (mobile) {
        if (!app.config.tools.colorByArea) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Select a color to change';
        const promises = [
            import('/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const mainModel = app.toolHandler.initColorByArea(app.itemsCollection);
            const setSidebarView = (model) => {
                model.initialized.then(() => {
                    const view = new loader[0].ColorByAreaView({
                        mobile: mobile,
                        swatches: app.config.tools.colorByArea.swatches || [],
                        model: model
                    });
                    DomHelper.cleanAppend(this.toolsWrapper, view.el);
                });
            };

            mainModel.then((cbaModel) => {
                if (mobile && app.toolPopup) {
                    // mobile popup
                    app.toolPopup.open(cbaModel);
                    const popupModel = app.toolHandler.initColorByArea(app.toolPopup.itemsCollection);
                    popupModel.then((resModel) => {
                        setSidebarView(resModel);
                    });
                } else {
                    setSidebarView(cbaModel);
                }

            });
        }, console.warn.bind(console));
    }

    /**
     * AI Images Generator tool
     * @param {Boolean} mobile
     * @param {Object|null} model
     * */
    aiGenerator (mobile, options) {
        if (!app.config.tools.aiImage) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Enter Description';
        app.itemsCollection.removeTransformers();
        const promises = [
            import('/{{%VERSION%}}/js/modules/ArtificialIntelligence/AiGeneratorView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const view = new loader[0].AiGeneratorView({
                mobile: mobile,
                infoRequired: !!((options || {}).infoRequired),
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }

    /**
     * AI Creations tool (mobile)
     * @param {Boolean} mobile
     * */
    aiCreations (mobile) {
        if (!app.config.tools.aiImage || !mobile) {
            this.router.navigateHome();
            return;
        }

        this.initializeAiCreations(mobile);
    }

    /**
     * AI Images tool
     * @param {Boolean} mobile
     * @param {Object|null} model
     * */
    aiCreationImages (mobile, model, imageUid = null) {
        if (!app.config.tools.aiImage) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Images Generated';
        const promises = [
            import('/{{%VERSION%}}/js/modules/ArtificialIntelligence/AiCreationImagesView.js')
        ];

        window.Promise.all(promises).then((loader) => {
            const view = new loader[0].AiCreationImagesView({
                mobile: mobile,
                model: model,
                imageUid: imageUid
            });
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
        }, console.warn.bind(console));
    }
}
