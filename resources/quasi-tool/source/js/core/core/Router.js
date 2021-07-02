/**
 * Ihor Shamrai @ Guidance © 2019
 * A simple Router / State Manager
 * */
'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core.js';
export class Router extends Abstract {
    
    constructor (options) {
        super();
        options = options || {};
        this.routes = {};
        return this.initialize(options);
    }
    
    initialize () {
        return this;
    }
    /**
     * Just a simple navigate function
     * A former glory of the similar Backbone function
     * */
    navigate (route, options, ...args) {
        options = options || {};
        let keys = Object.keys(this.routes),
            index;

        if((index = keys.indexOf(route)) >= 0){
            //this.pushHistory({}, this.routes[keys[index]], keys[index]);
            if (!options.silent) {
                this[this.routes[keys[index]]](...args);
                this.trigger('route', route);
            }

            return true;
        } else {

            console.warn('route "'+route+'" does not exist, falling to default');

            if (this.routes.default) {
                if (!options.silent) {
                    this[this.routes.default]();
                    this.trigger('route', this.routes.default);
                }
                //this.pushHistory({}, this.routes.default, '/'); //default url?
                return true;
            } else {

                throw new Error('Route: "'+route+'" does not exist. Default is undefined');
            }
        }
    }
    pushHistory (data, route, url) {
        this.trigger('route', route, url, data);
        window.history.pushState(data, route, url);
    }
}