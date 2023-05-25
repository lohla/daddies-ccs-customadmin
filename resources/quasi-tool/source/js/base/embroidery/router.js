'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import EmbroideryUiResolver from '/{{%VERSION%}}/js/base/embroidery/ui-resolver';

export default class EmbroideryRouter extends AppRouter {
    getRoutes () {
        const routes = super.getRoutes();
        return Object.assign(routes, {
            EMBROIDERY_TEXT: '/embroideryText',
            EMBROIDERIES_LIBRARY: '/embroideriesLibrary'
        });
    }

    /**
     * @return {EmbroideryUiResolver}
     */
    initUiResolver () {
        return new EmbroideryUiResolver(this);
    }
}
