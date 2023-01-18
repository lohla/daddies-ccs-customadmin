'use strict';

export const BaseData = {
    enums: {
        BODY_CSS_CLASS: 'quasi_tool_opened',
        MOBILE_BREAKPOINT: 992,
        TYPE: {
            UNDEFINED: 'UNDEFINED'
        },
        STAGE: {
            'UNDEFINED': {
                SIZE_ORIG: {
                    width: 1356,
                    height: 2034
                },
                SIZE_INIT: {
                    width: 160,
                    height: 2034 / (1356 / 160)
                }
            }
        },
        DIRECTION: {
            HORIZONTAL: 'horizontal',
            VERTICAL: 'vertical'
        },
        TOOL_TYPE: {
            IMAGE: 'image',
            TEXT: 'text'
        },
        BACKGROUND_SELECTOR_TYPE: {
            SIMPLE: 'simple',
            CUSTOM: 'custom'
        },
        IMAGE_CONTROLS_BLOCK: {
            fill: true,
            fit: true,
            scale: true,
            rotate: true,
            center: true,
            change: true,
            reset: false,
            done: true
        }
    },

    /**
     * Simple object check.
     * @param item
     * @returns {boolean}
     */
    isObject: function(item) {
        return (item && typeof item === 'object' && !Array.isArray(item));
    },

    /**
     * Deep merge two objects.
     * @param target
     * @param ...sources
     */
    mergeDeep: function(target, ...sources) {
        if (!sources.length)
            return target;

        const source = sources.shift();

        if (this.isObject(target) && this.isObject(source)) {
            for (const key in source) {
                if (this.isObject(source[key])) {
                    if (!target[key])
                        Object.assign(target, { [key]: {} });

                    this.mergeDeep(target[key], source[key]);
                } else {
                    Object.assign(target, { [key]: source[key] });
                }
            }
        }

        return this.mergeDeep(target, ...sources);
    },

    /**
     * Get stage data based on product type.
     * @param {String} type
     * @param {Boolean} useDefault
     * @return {Object|null}
     */
    getStageByType: function (type, useDefault = false) {
        let stage = this.enums.STAGE.hasOwnProperty(type) ? this.enums.STAGE[type] : null;
        if (!stage && useDefault) {
            stage = this.enums.STAGE.UNDEFINED;
        }

        return stage;
    },

    /**
     * Working area shape based on product type.
     * @param {String} type
     * @param {Object} size
     * @param {Array} ...args
     * @return {Object|Array}
     */
    getWorkingArea (type, size, ...args) {
        return {
            x: 0,
            y: 0,
            width: size.width,
            height: size.height
        }
    },

    /**
     * Background image based on product type.
     * @param {String} type
     * @param {String} color
     * @param {Array} ...args
     * @return {String}
     */
    getBackgroundImage: function (type, color, ...args) {
        const stage = this.getStageByType(type, true);
        const size = stage.SIZE_ORIG;

        return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' xml:space='preserve' version='1.1' width='" + size.width + "' height='" + size.height + "' viewBox='0 0 100 " + size.height + "'%3E%3Crect x='0' y='0' width='" + size.width + "' height='" + size.height + "' stroke-width='0' fill='" + encodeURIComponent(color) + "'/%3E%3C/svg%3E\")";
    }
}
