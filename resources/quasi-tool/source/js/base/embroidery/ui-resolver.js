'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { DomHelper } from '/{{%VERSION%}}/js/Helpers/Dom';
import { UiResolver } from '/{{%VERSION%}}/js/base/ui-resolver';

export default class EmbroideryUiResolver extends UiResolver {

    getHandlers () {
        const handlers = super.getHandlers();
        handlers[this.routePath.EMBROIDERY_TEXT] = this.embroideryText.bind(this);
        handlers[this.routePath.EMBROIDERY_ICON] = this.embroideryIcon.bind(this);

        return handlers;
    }

    /**
     * Some actions before navigate to the new route
     * @param {Boolean} unsetMediaCheck
     */
    /*beforeChangeRoute (unsetMediaCheck) {
        super.beforeChangeRoute(unsetMediaCheck);

        // close tool popup
        if (app.toolPopup && app.toolPopup.opened) {
            app.toolPopup.close(true);
        }
    }*/


    /*----------- HANDLERS -----------*/
    /**
     * Add Text tool
     * @param {Boolean} mobile
     * */
    embroideryText (mobile) {
        this.addText(mobile);
        return;

        if (!app.config.tools.embroideryText) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Add Text';

        /*const promises = [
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
        }, console.warn.bind(console));*/
    }

    /**
     * Add Icon tool
     * @param {Boolean} mobile
     * */
    embroideryIcon (mobile) {
        if (!app.config.tools.embroideryIcon) {
            this.router.navigateHome();
            return;
        }

        app.sidebarHeaderView.title = 'Add Icon';

        /*const promises = [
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
        }, console.warn.bind(console));*/
    }
}
