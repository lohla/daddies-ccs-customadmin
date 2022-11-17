'use strict';
import AppRouter from '/{{%VERSION%}}/js/base/router';
import PatchesUiResolver from '/{{%VERSION%}}/js/base/patches/ui-resolver';

export default class PatchesRouter extends AppRouter {
    getRoutes () {
        const routes = super.getRoutes();
        return Object.assign(routes, {
            CUSTOM_PATCH: '/customPatch',
            PATCH_BACKGROUND: '/patch/background',
            PATCH_SHAPE: '/patch/shape',
            CUSTOM_EMBROIDERY: '/customEmbroidery',
            PATCHES_LIBRARY: '/premadePatches',
            CREATIONS: '/creations'
        });
    }

    /**
     * @return {PatchesUiResolver}
     */
    initUiResolver () {
        return new PatchesUiResolver(this);
    }

    /**
     * @param {String} route
     * @param {Object|null} options
     * @param {Array} args
     */
    navigate (route, options, ...args) {
        // When inside Custom Patch or Embroidery Patch - navigate to it's main screen
        // unless there is `force` flag
        if (!(options || {}).force && route === this.ROUTE_PATH.MAIN && this.homeRoutePath !== this.ROUTE_PATH.MAIN) {
            route = this.homeRoutePath;
        }

        super.navigate(route, options, ...args);
    }
}
