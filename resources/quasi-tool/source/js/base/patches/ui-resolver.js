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

    /*----------- HANDLERS -----------*/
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
