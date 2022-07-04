'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import QuasiUiResolver from '/{{%VERSION%}}/js/base/quasi/ui-resolver';

export default class QuasiRouter extends AppRouter {
    getRoutes () {
        return {
            MAIN: '/',
            ADD_TEXT: '/addText',
            EDIT_TEXT: '/editText',
            ADD_IMAGE: '/addImage',
            ADD_ITEMS: '/itemsLibrary',
            ARTIST_SERIES: '/artistSeries',
            CHANGE_IMAGE: '/changeImage',
            CUSTOM_TEXT: '/customText',
            COLOR_BY_NUMBER: '/colorByNumber',
            COLOR_BY_AREA: '/colorByArea',
            BACKGROUND: '/background'
        };
    }

    initUiResolver () {
        return new QuasiUiResolver(this.ROUTE_PATH);
    }
}
