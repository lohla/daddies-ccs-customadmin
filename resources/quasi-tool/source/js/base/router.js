'use strict';
import { Router } from '/{{%VERSION%}}/js/core/core';

export default class AppRouter extends Router {
    initialize () {
        const routes = this.getRoutes();

        this.currentRoute = null;
        this.routeToGo = null;

        this.ROUTE_PATH = Object.freeze(routes);
        this.homeRoutePath = this.ROUTE_PATH.MAIN;
        this.uiResolver = this.initUiResolver();

        this.navigateHome();

        return this;
    }

    /**
     * @return {Object}
     */
    getRoutes () {
        return {
            MAIN: '/',
            BACKGROUND: '/background',
            ADD_TEXT: '/addText',
            EDIT_TEXT: '/editText',
            ADD_IMAGE: '/addImage',
            ADD_ITEMS: '/itemsLibrary'
        };
    }

    /**
     * @return {*|null}
     */
    initUiResolver () {
        return null;
    }

    /**
     * @param {String} newHomeRoutePath
     */
    setHomeRoutePath (newHomeRoutePath) {
        if (Object.values(this.ROUTE_PATH).indexOf(newHomeRoutePath) !== -1) {
            this.homeRoutePath = newHomeRoutePath;
        }
    }

    navigateHome () {
        this.navigate(this.homeRoutePath);
    }

    /**
     * @param {String} route
     * @param {Object|null} options
     * @param {Array} args
     */
    navigate (route, options, ...args) {
        if (route && !(options || {}).silent) {
            this.routeToGo = route;

            this.trigger('navigateTo', route);
            if (this.uiResolver.changeTo(route, ...args)) {
                this.currentRoute = route;
                this.routeToGo = null;
            }
        }
    }
}
