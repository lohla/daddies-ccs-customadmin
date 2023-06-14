'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import EmbroideryUiResolver from '/{{%VERSION%}}/js/base/embroidery/ui-resolver';

export default class EmbroideryRouter extends AppRouter {
    getRoutes () {
        const routes = super.getRoutes();
        return Object.assign(routes, {
            EMBROIDERY_TEXT: '/embroideryText',
            ADD_EMBROIDERY_ICON: '/embroideryIcon',
            EDIT_EMBROIDERY_ICON: '/editEmbroideryIcon'
        });
    }

    /**
     * @return {EmbroideryUiResolver}
     */
    initUiResolver () {
        return new EmbroideryUiResolver(this);
    }
}
