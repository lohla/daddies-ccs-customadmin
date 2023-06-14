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
