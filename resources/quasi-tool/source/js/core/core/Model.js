/**
 * Ihor Shamrai @ Guidance © 2019
 * A simple Model
 * usage - instance of an object. "Person", "Book" etc.
 * Handles data - transform, getting, setting and interactions with the server
 * */
'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core.js';
export class Model extends Abstract {
    constructor (data, options) {
        super();
        options = options || {};
        this.collection = options.collection || null;
        this._internal = {}; //Used for getters / setters and storing original values. Do not access directly
        this._pending = false; //used to delay events
        this._silent = false; //used to silence events
        this.attributes = new Proxy({}, { //TODO change attributes type to Map/WeakMap instead of Object? More flexibility.
            set: this._set.bind(this) //this should always reference current instance
        });
        this.set(data);
        return this.initialize(options);
    }
    initialize () {
        return this;
    }
    get id () {
        return this._internal.id || null;
    }
    set id (id) {
        this._internal.id = id;
        return this._internal.id;
    }
    get (name) {
        return this.attributes[name];
    }
    /**
     * proxy call set (target, name, value, receiver)
     * call set on this (prop, value, [options])
     * call set on this alternative ({prop: value}, [{options}])
     * TODO deep proxy?
    * */
    set (key, value, options) {
        let attrs;
        if (typeof key === 'object') {
            attrs = key;
            options = value;
        } else {
            (attrs = {})[key] = value;
        }
        options = options || {};
        this._silent = options.silent || false;
        this._pending = true;
        let changedFlag = false;
        for (let attr in attrs) {

            if (attrs.hasOwnProperty(attr) && attrs[attr] !== this.get(attr)) {
                changedFlag = true;
                this.attributes[attr] = attrs[attr]; //FIXME prettier solution?
            }
        }

        if (!this._silent && changedFlag) {

            this.trigger('change', this, options);
        }
        this._pending = false;
        this._silent = false;
        return this.attributes; //Backbone returns this, probably for chaining. I think returning representation of the current model attributes will fit better
    }
    _set (target, name, value) {
        //FIXME support for deep proxy!!! Objects, Arrays, Map, Set, WeakMap. Killer-feature.
        //TODO check if value were actually changed
        target[name] = value;

        if (!this._silent) {
            let event = 'change:'+name;

            this.trigger(event, this, {}, value);

            if (!this._pending) {
                this.trigger('change', this, {});
            }
        }
        return target;
    }
}