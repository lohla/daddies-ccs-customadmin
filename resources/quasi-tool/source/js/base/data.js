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
        },

        TEXT_CONTROLS: {
            fontFamily: true,
            fontSize: true,
            fontStyle: true,
            color: {
                simple: true,
                palette: null
            },
            textAlign: false,
            textEffect: false,
            orientation: true,
            scale: true,
            rotate: true
        },
        TEXT_FONT_SIZES: {
            DEFAULT: [
                { value: 12, label: '12px' },
                { value: 16, label: '16px' },
                { value: 18, label: '18px' },
                { value: 20, label: '20px' },
                { value: 24, label: '24px' },
                { value: 30, label: '30px' },
                { value: 36, label: '36px' },
                { value: 42, label: '42px', default: true },
                { value: 48, label: '48px' },
                { value: 60, label: '60px' },
                { value: 72, label: '72px' },
                { value: 96, label: '96px' }
            ]
        },
        TEXT_FONT_FAMILIES: {
            DEFAULT: [
            {
                name: 'A Love of Thunder',
                fontFamily: 'A love of Thunder',
                className: 'aloveofthunder'
            },
            {
                name: 'Arcade Classic',
                fontFamily: 'Arcade Classic',
                className: 'arcadeclassic'
            },
            {
                name: 'Arial',
                fontFamily: 'Arial',
                className: 'arial',
                default: true
            },
            {
                name: 'Arial Black',
                fontFamily: 'Arial Black',
                className: 'arialblack'
            },
            {
                name: 'Banco',
                fontFamily: 'Banco',
                className: 'banco'
            },
            {
                name: 'Broadway Bold',
                fontFamily: 'Broadway Bold',
                className: 'broadwaybold'
            },
            {
                name: 'Comic Sans MS',
                fontFamily: 'Comic Sans MS',
                className: 'comicsansms'
            },
            {
                name: 'Cooper Black',
                fontFamily: 'Cooper Black',
                className: 'cooperblack'
            },
            {
                name: 'Courier',
                fontFamily: 'Courier',
                className: 'courier'
            },
            {
                name: 'Duke Fill',
                fontFamily: 'Duke Fill',
                className: 'dukefill'
            },
            {
                name: 'Eames Century Modern-Stencil',
                fontFamily: 'Eames Century Modern-Stencil',
                className: 'eamescenturymodernstencil'
            },
            {
                name: 'Edosz',
                fontFamily: 'Edosz',
                className: 'edosz'
            },
            {
                name: 'Ex Rounded Bold',
                fontFamily: 'Ex Rounded Bold',
                className: 'exroundedbold'
            },
            {
                name: 'Futura LT Bold',
                fontFamily: 'Futura LT Bold',
                className: 'futuraltbold'
            },
            {
                name: 'Hucklebuck JF Regular',
                fontFamily: 'Hucklebuck JF Regular',
                className: 'hucklebuckjfregular'
            },
            {
                name: 'Impact',
                fontFamily: 'Impact',
                className: 'impact'
            },
            {
                name: 'Legend M54',
                fontFamily: 'Legend M54',
                className: 'legendm54'
            },
            {
                name: 'Pacifico',
                fontFamily: 'Pacifico',
                className: 'pacifico'
            },
            {
                name: 'Times New Roman',
                fontFamily: 'Times New Roman',
                className: 'timesnewroman'
            }
        ]}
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
    },

    /**
     * Get default min|max zoom level.
     * @return {{min: number, max: number}}
     */
    getMinMaxZoom: function () {
        return { min: 0.6, max: 6 }
    },

    /**
     * Get "Add Text" tool Font Family options.
     * @param {String} type
     * @return {Array}
     */
    getTextToolFontFamilies: function (type) {
        return this.enums.TEXT_FONT_FAMILIES.hasOwnProperty(type) ?
            this.enums.TEXT_FONT_FAMILIES[type] :
            this.enums.TEXT_FONT_FAMILIES.DEFAULT;
    },

    /**
     * Get "Add Text" tool Font Size options.
     * @param {String} type
     * @return {Array}
     */
    getTextToolFontSizes: function (type) {
        return this.enums.TEXT_FONT_SIZES.hasOwnProperty(type) ?
            this.enums.TEXT_FONT_SIZES[type] :
            this.enums.TEXT_FONT_SIZES.DEFAULT;
    },

    /**
     * Get "Add Text" tool Color Palette.
     * @param {Object} controlsConfig
     * @return {Array|null}
     */
    getTextToolColorPalette: function (controlsConfig) {
        if (!controlsConfig) {
            controlsConfig = this.enums.TEXT_CONTROLS;
        }

        let colorPalette = null;
        if (controlsConfig?.constructor && !controlsConfig.color.simple && controlsConfig.color.palette) {
            colorPalette = typeof (controlsConfig.color.palette) === 'function' ?
                controlsConfig.color.palette() :
                controlsConfig?.color.palette;
        }

        return colorPalette;
    }
}
