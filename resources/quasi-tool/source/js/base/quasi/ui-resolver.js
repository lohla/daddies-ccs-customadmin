'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class QuasiUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.ADD_TEXT] = this.addText.bind(this);
        handlers[this.routePath.EDIT_TEXT] = this.editText.bind(this);
        handlers[this.routePath.ADD_IMAGE] = this.addImage.bind(this);
        handlers[this.routePath.CUSTOM_TEXT] = this.customText.bind(this);
        handlers[this.routePath.ADD_ITEMS] = this.itemsLibrary.bind(this);
        handlers[this.routePath.ARTIST_SERIES] = this.artistSeries.bind(this);
        handlers[this.routePath.CHANGE_IMAGE] = this.changeImage.bind(this);
        handlers[this.routePath.COLOR_BY_NUMBER] = this.colorByNumber.bind(this);
        handlers[this.routePath.COLOR_BY_AREA] = this.colorByArea.bind(this);
        handlers[this.routePath.BACKGROUND] = this.background.bind(this);

        return handlers;
    }

    /*----------- HANDLERS -----------*/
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
                DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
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
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
                    model : model
                });
                DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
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
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
                DomHelper.cleanAppend(this.toolsWrapper, mobileView.el);
            }, console.warn.bind(console));
        } else {
            const promises = [
                import('/{{%VERSION%}}/js/modules/AddText/EditTextView.js')
            ];
            window.Promise.all(promises).then((loader) => {
                const view = new loader[0].EditTextView({
                    model : model
                });
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
            DomHelper.cleanAppend(this.toolsWrapper, view.el);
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
                DomHelper.cleanAppend(this.toolsWrapper, view.el);
            });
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
