'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import PatchesUiResolver from '/{{%VERSION%}}/js/base/patches/ui-resolver';

export default class PatchesRouter extends AppRouter {
    getRoutes () {
        return {
            MAIN: '/',
            BACKGROUND: '/background',
            CUSTOM_PATCH: '/customPatch',
            CUSTOM_EMBROIDERY: '/customEmbroidery',
            PATCHES_LIBRARY: '/premadePatches'
        };
    }

    initUiResolver () {
        return new PatchesUiResolver(this.ROUTE_PATH);
    }
}
