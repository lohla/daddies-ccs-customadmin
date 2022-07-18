'use strict';
import { Router } from '/{{%VERSION%}}/js/core/core';

export default class AppRouter extends Router {
    initialize () {
        const routes = this.getRoutes();

        this.currentRoute = null;
        this.routeToGo = null;

        this.ROUTE_PATH = Object.freeze(routes);
        this.uiResolver = this.initUiResolver();

        this.navigate(this.ROUTE_PATH.MAIN);

        return this;
    }

    getRoutes () {
        return {
            MAIN: '/'
        };
    }

    initUiResolver () {
        return null;
    }

    navigate (route, options, ...args) {
        if (route && !(options || {}).silent) {
            this.routeToGo = route;

            if (this.uiResolver.changeTo(route, ...args)) {
                this.currentRoute = route;
                this.routeToGo = null;
            }
        }
    }

    navigateHome () {
        this.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
