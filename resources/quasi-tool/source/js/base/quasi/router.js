'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import QuasiUiResolver from '/{{%VERSION%}}/js/base/quasi/ui-resolver';

export default class QuasiRouter extends AppRouter {
    getRoutes () {
        const routes = super.getRoutes();
        return Object.assign(routes, {
            ARTIST_SERIES: '/artistSeries',
            CHANGE_IMAGE: '/changeImage',
            CUSTOM_TEXT: '/customText',
            COLOR_BY_NUMBER: '/colorByNumber',
            COLOR_BY_AREA: '/colorByArea',
            AI_GENERATOR: '/aiGenerator',
            AI_COLLECTIONS: '/aiCollections',
            AI_IMAGES: '/aiImages'
        });
    }

    /**
     * @return {QuasiUiResolver}
     */
    initUiResolver () {
        return new QuasiUiResolver(this);
    }
}
