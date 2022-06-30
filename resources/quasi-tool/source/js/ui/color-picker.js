/**
 * Wrapper class that handles color-picker functionality.
 */

String.prototype.startsWith = (String.prototype.startsWith || function (needle) {
    return (this.indexOf(needle) === 0);
});
String.prototype.padStart = (String.prototype.padStart || function (len, pad) {
    let str = this;
    while (str.length < len) {
        str = pad + str;
    };
    return str;
});

class Color {
    constructor(r, g, b, a) {
        const that = this;

        function parseString(input) {
            //HSL string. Examples:
            //	hsl(120, 60%,  50%) or
            //	hsla(240, 100%, 50%, .7)
            if (input.startsWith('hsl')) {
                let [h, s, l, a] = input.match(/([\-\d\.e]+)/g).map(Number);
                if (a === undefined) {
                    a = 1;
                }

                h /= 360;
                s /= 100;
                l /= 100;
                that.hsla = [h, s, l, a];
            }

            //RGB string. Examples:
            //	rgb(51, 170, 51)
            //	rgba(51, 170, 51, .7)
            else if (input.startsWith('rgb')) {
                let [r, g, b, a] = input.match(/([\-\d\.e]+)/g).map(Number);
                if (a === undefined) {
                    a = 1;
                }

                that.rgba = [r, g, b, a];
            }

            //Hex string or color name:
            else if (input.startsWith('#')) {
                that.rgba = Color.hexToRgb(input);
            }
        }

        if (r === undefined) {
            //No color input - the color can be set later through .hsla/.rgba/.hex
        }

        //Single input - RGB(A) array
        else if (Array.isArray(r)) {
            this.rgba = r;
        }

        //Single input - CSS string
        else if (b === undefined) {
            const color = r && ('' + r);
            if (color) {
                parseString(color.toLowerCase());
            }
        } else {
            this.rgba = [r, g, b, (a === undefined) ? 1 : a];
        }
    }

    /* RGBA representation */
    get rgba() {
        if (this._rgba) {
            return this._rgba;
        }
        if (!this._hsla) {
            throw new Error('No color is set');
        }

        return (this._rgba = Color.hslToRgb(this._hsla));
    }

    set rgba(rgb) {
        if (rgb.length === 3) {
            rgb[3] = 1;
        }

        this._rgba = rgb;
        this._hsla = null;
    }

    get rgbString() {
        return this.printRGB();
    }

    get rgbaString() {
        return this.printRGB(true);
    }

    get hsla() {
        if (this._hsla) {
            return this._hsla;
        }
        if (!this._rgba) {
            throw new Error('No color is set');
        }

        return (this._hsla = Color.rgbToHsl(this._rgba));
    }

    /* HSLA representation */
    set hsla(hsl) {
        if (hsl.length === 3) {
            hsl[3] = 1;
        }

        this._hsla = hsl;
        this._rgba = null;
    }

    get hslString() {
        return this.printHSL();
    }

    get hslaString() {
        return this.printHSL(true);
    }

    get hex() {
        const rgb = this.rgba,
            hex = rgb.map((x, i) => (i < 3) ? x.toString(16)
                : Math.round(x * 255).toString(16));

        return '#' + hex.map(x => x.padStart(2, '0')).join('');
    }

    set hex(hex) {
        this.rgba = Color.hexToRgb(hex);
    }

    /* HEX representation */
    /**
     * Splits a HEX string into its RGB(A) components
     */
    static hexToRgb(input) {
        //Normalize all hex codes (3/4/6/8 digits) to 8 digits RGBA
        const hex = (input.startsWith('#') ? input.slice(1) : input)
        .replace(/^(\w{3})$/, '$1F')                   //987      -> 987F
        .replace(/^(\w)(\w)(\w)(\w)$/, '$1$1$2$2$3$3$4$4')      //9876     -> 99887766
        .replace(/^(\w{6})$/, '$1FF');                 //987654   -> 987654FF

        if (!hex.match(/^([0-9a-fA-F]{8})$/)) {
            throw new Error('Unknown hex color; ' + input);
        }

        const rgba = hex
        .match(/^(\w\w)(\w\w)(\w\w)(\w\w)$/).slice(1)  //98765432 -> 98 76 54 32
        .map(x => parseInt(x, 16));                    //Hex to decimal

        rgba[3] = rgba[3] / 255;
        return rgba;
    }

    /**
     * https://gist.github.com/mjackson/5311256
     *
     * Converts an RGB color value to HSL. Conversion formula
     * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
     * Assumes r, g, and b are contained in the set [0, 255] and
     * returns h, s, and l in the set [0, 1].
     */
    static rgbToHsl([r, g, b, a]) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b),
            min = Math.min(r, g, b);
        let h,
            s,
            l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // achromatic
        } else {
            const d = max - min;
            s = (l > 0.5) ? d / (2 - max - min)
                : d / (max + min);
            switch (max) {
                case r:
                    h = (g - b) / d + (g < b ? 6 : 0);
                    break;
                case g:
                    h = (b - r) / d + 2;
                    break;
                case b:
                    h = (r - g) / d + 4;
                    break;
            }

            h /= 6;
        }

        return [h, s, l, a];
    }

    /* Conversion utils */
    /**
     * https://gist.github.com/mjackson/5311256
     *
     * Converts an HSL color value to RGB. Conversion formula
     * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
     * Assumes h, s, and l are contained in the set [0, 1] and
     * returns r, g, and b in the set [0, 255].
     */
    static hslToRgb([h, s, l, a]) {

        let r, g, b;

        if (s === 0) {
            r = g = b = l; // achromatic
        } else {
            const hue2rgb = function (p, q, t) {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1 / 6) return p + (q - p) * 6 * t;
                if (t < 1 / 2) return q;
                if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
                return p;
            };

            const q = (l < 0.5) ? l * (1 + s)
                    : l + s - (l * s),
                p = (2 * l) - q;

            r = hue2rgb(p, q, h + 1 / 3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1 / 3);
        }

        const rgba = [r * 255, g * 255, b * 255].map(Math.round);
        rgba[3] = a;

        return rgba;
    }

    printNum(num, decs = 1) {
        const str = (decs > 0) ? num.toFixed(decs).replace(/0+$/, '').replace(/\.$/, '')
            : num.toString();
        return str || '0';
    }

    printRGB() {
        const rgb = this.rgba.slice(0, 3),
            vals = rgb.map((x, i) => this.printNum(x, (i === 3) ? 3 : 0));

        return `rgb(${vals})`;
    }

    printHSL() {
        const mults = [360, 100, 100, 1],
            suff = ['', '%', '%', ''];

        const hsl = this.hsla.slice(0, 3),
            //in printNum(), use enough decimals to represent all RGB colors:
            //https://gist.github.com/mjackson/5311256#gistcomment-2336011
            vals = hsl.map((x, i) => this.printNum(x * mults[i], (i === 3) ? 3 : 1) + suff[i]);

        return `hsl(${vals})`;
    }

    printHex() {
        const hex = this.hex;
        return hex.substring(0, 7);
    }
}

const utils = {
    EventBucket: class EventBucket {
        constructor()
        {
            this._events = [];
        }

        static _doRemove(target, type, handler)
        {
            target.removeEventListener(type, handler, false);
        }

        add(target, type, handler)
        {
            target.addEventListener(type, handler, false);
            this._events.push({
                target,
                type,
                handler,
            });
        }

        remove(target, type, handler)
        {
            this._events = this._events.filter(e => {
                let isMatch = true;
                if (target && (target !== e.target)) {
                    isMatch = false;
                }
                if (type && (type !== e.type)) {
                    isMatch = false;
                }
                if (handler && (handler !== e.handler)) {
                    isMatch = false;
                }

                if (isMatch) {
                    EventBucket._doRemove(e.target, e.type, e.handler);
                }
                return !isMatch;
            });
        }

        destroy()
        {
            this._events.forEach(e => EventBucket._doRemove(e.target, e.type, e.handler));
            this._events = [];
        }
    },

    parseHTML: (htmlString) => {
        //https://stackoverflow.com/questions/494143/creating-a-new-dom-element-from-an-html-string-using-built-in-dom-methods-or-pro
        const div = document.createElement('div');
        div.innerHTML = htmlString;
        return div.firstElementChild;
    },

    dragTrack: (eventBucket, area, callback) => {
        var dragging = false;

        function clamp(val, min, max) {
            return Math.max(min, Math.min(val, max));
        }

        function onMove(e, info, starting) {
            if (starting) {
                dragging = true;
            }
            if (!dragging) {
                return;
            }

            e.preventDefault();

            var bounds = area.getBoundingClientRect(),
                w = bounds.width,
                h = bounds.height,
                x = info.clientX,
                y = info.clientY;

            var relX = clamp(x - bounds.left, 0, w),
                relY = clamp(y - bounds.top, 0, h);

            callback(relX / w, relY / h);
        }

        function onMouse(e, starting) {
            var button = (e.buttons === undefined) ? e.which : e.buttons;
            if (button === 1) {
                onMove(e, e, starting);
            }
            //`mouseup` outside of window:
            else {
                dragging = false;
            }
        }

        function onTouch(e, starting) {
            if (e.touches.length === 1) {
                onMove(e, e.touches[0], starting);
            }
            //Don't interfere with pinch-to-zoom etc:
            else {
                dragging = false;
            }
        }

        //Notice how we must listen on the whole window to really keep track of mouse movements,
        //while touch movements "stick" to the original target from `touchstart` (which works well for our purposes here):
        //
        //  https://stackoverflow.com/a/51750458/1869660
        //  "Mouse moves = *hover* like behavior. Touch moves = *drags* like behavior"
        //
        eventBucket.add(area, 'mousedown', function (e) {
            onMouse(e, true);
        });
        eventBucket.add(area, 'touchstart', function (e) {
            onTouch(e, true);
        });
        eventBucket.add(window, 'mousemove', onMouse);
        eventBucket.add(area, 'touchmove', onTouch);
        eventBucket.add(window, 'mouseup', function (e) {
            dragging = false;
        });
        eventBucket.add(area, 'touchend', function (e) {
            dragging = false;
        });
        eventBucket.add(area, 'touchcancel', function (e) {
            dragging = false;
        });
    }
}

export class UiColorPicker {

    /**
     * Create a color-picker.
     *
     * @param {Object} options  The configuration options
     * @param {HTMLElement}  options.parent           - Which element the color-picker should be attached to.
     * @param {string}       options.color          - Initial color for the color-picker.
     * @param {string}       options.defaultColor   - Default color for the color-picker used for Reset functionality.
     * @param {HTMLElement}  options.sampleElement  - Which element should represent selected color.
     * @param {boolean}      options.editor=true    - Whether to show a text field for color value editing.
     * @param {('hex'|'hsl'|'rgb')}
     *                       options.editorFormat=hex] - How to display the selected color in the text field (the text field still supports *input* in any format).
     * @param {object}       options.resetButton      - Whether to have a "Reset" button ({ enabled: true, title: 'Reset' }).
     * @param {function}     options.onChange         - @see {@linkcode UiColorPicker#onChange|onChange}
     * @param {function}     options.onReset          - @see {@linkcode UiColorPicker#onReset|onReset}
     *
     * @example
     * var picker = new UiColorPicker(myParentElement);
     * picker.onChange = function(color) {
     *     myParentElement.style.backgroundColor = color.rgbaString;
     * };
     *
     * @example
     * var picker = new UiColorPicker({
     *     parent: myParentElement,
     *     color: '#123456',
     *     onChange: function(color) {
     *         myParentElement.style.backgroundColor = color.rgbaString;
     *     },
     * });
     */
    constructor(options) {

        //Default settings
        this.settings = {
            parent: document.body,
            color: null,
            defaultColor: '#000000',
            sampleElement: null,
            editor: true,
            editorFormat: 'hex',
            resetButton: {
                enabled: true,
                title: 'Reset'
            }
        };

        this._events = new utils.EventBucket();

        /**
         * Callback whenever the color changes.
         * @member {UiColorPicker~colorCallback}
         */
        this.onChange = null;

        /**
         * Callback when the user clicks "Reset".
         * @member {UiColorPicker~colorCallback}
         */
        this.onReset = null;

        this.setOptions(options);
    }


    /**
     * Set the color-picker options.
     */
    setOptions(options) {
        if (!options) {
            return;
        }
        const settings = this.settings;

        function transfer(source, target, skipKeys) {
            for (const key in source) {
                if (skipKeys && (skipKeys.indexOf(key) >= 0)) {
                    continue;
                }

                target[key] = source[key];
            }
        }

        //New parent?
        if (settings.parent && options.parent && (settings.parent !== options.parent)) {
            this._events.remove(settings.parent);
        }

        transfer(options, settings/*, skipKeys*/);

        //Event callbacks. Hook these up before setColor() below,
        //because we'll need to fire onChange() if there is a color in the options
        if (options.onChange) {
            this.onChange = options.onChange;
        }
        if (options.onReset) {
            this.onReset = options.onReset;
        }

        //Note: Look for color in 'options', as a color value in 'settings' may be an old one we don't want to revert to.
        const col = options.color || options.colour;
        if (col) {
            this._setColor(col);
        }

        this.build();
    }

    /**
     * Set/initialize the color-picker's color.
     *
     * @param {string}  color  - Color name, RGBA/HSLA/HEX string, or RGBA array.
     * @param {boolean} silent - If true, won't trigger onChange.
     */
    setColor(color, silent) {
        this._setColor(color, {silent: silent});
    }

    _setColor(color, flags) {
        if (typeof color === 'string') {
            color = color.trim();
        }
        if (!color) {
            return;
        }

        flags = flags || {};
        let c;
        try {
            //Will throw on unknown colors:
            c = new Color(color);
        } catch (ex) {
            if (flags.failSilently) {
                return;
            }
            throw ex;
        }

        // No alpha channel
        /*const hsla = c.hsla;
        hsla[3] = 1;
        c.hsla = hsla;*/

        this.colour = this.color = c;
        this._setHSLA(null, null, null, null, flags);
    }

    /**
     * Build the color-picker html.
     */
    build() {
        const parent = this.settings.parent;
        if (!parent) {
            return false;
        }

        if (this.domElement) {
            //Things could have changed through setOptions():
            this._setPosition();
            return true;
        }

        const wrapper = utils.parseHTML(`
        <div class="color-pcr-wrap" tabindex="-1">
            <div class="color-pcr-selection">
                <div class="color-pcr-palette">
                    <div class="picker_selector color-pcr-handler"></div>
                </div>
                <div class="picker_hue color-pcr-hue picker_slider">
                    <div class="picker_selector color-pcr-handler"></div>
                </div>
            </div>
            <div class="color-pcr-interaction">
                <label>Hex #</label>
                <input type="text" class="color-pcr-result" aria-label="Type color hex value" />
                <input type="button" class="color-pcr-reset" value="Reset to Default" aria-label="Reset to Default" />
            </div>
        </div>`);

        this.domElement = wrapper;
        this._domH = wrapper.querySelector('.color-pcr-hue');
        this._domSL = wrapper.querySelector('.color-pcr-palette');
        this._domEdit = wrapper.querySelector('input.color-pcr-result');
        this._domReset = wrapper.querySelector('input.color-pcr-reset');
        this._domSample = this.settings.sampleElement;

        if (this._domSample) {
            this._domSample.classList.add('color-pcr-sample');
        }

        if (!this.settings.editor) {
            wrapper.classList.add('no-pcr-editor');
        }
        if (!this.settings.resetButton.enabled) {
            wrapper.classList.add('no-pcr-reset-btn');
        } else if (this.settings.resetButton.title) {
            this._domReset.value = this.settings.resetButton.title;
        }

        this._setPosition();

        if (this.colour) {
            this._updateUI();
        } else {
            this._setColor(this.settings.defaultColor);
        }
        this._bindEvents();

        return true;
    }

    /**
     * Release all resources used by this color-picker instance.
     */
    destroy() {
        this._events.destroy();
        if (this.domElement) {
            this.settings.parent.removeChild(this.domElement);
        }
    }

    /*
     * Handle user input.
     * @private
     */
    _bindEvents() {
        const that = this,
            dom = this.domElement,
            events = this._events;

        function addEvent(target, type, handler) {
            events.add(target, type, handler);
        }

        //Prevent clicks while dragging from bubbling up to the parent:
        addEvent(dom, 'click', e => e.preventDefault());

        /* Draggable color selection */
        //Select hue
        utils.dragTrack(events, this._domH, (x, y) => {
            this._setHSLA(1 - y);

            if (this.color.rgba[0] === 255 && this.color.rgba[1] === 255 && this.color.rgba[2] === 255) {
                // if color is white
                this._setHSLA(1 - y, 0.5, 0.8);
            } else if (this.color.rgba[0] === 0 && this.color.rgba[1] === 0 && this.color.rgba[2] === 0) {
                // if color is black
                this._setHSLA(1 - y, 0.5, 0.25);
            }
        });

        //Select saturation/lightness
        utils.dragTrack(events, this._domSL, (x, y) => this._setHSLA(null, x, 1 - y));

        /* Direct color value editing */
        //Always init the editor, for accessibility and screen readers (we'll hide it with CSS if `!settings.editor`)
        const editInput = this._domEdit;
        if (editInput) {
            addEvent(editInput, 'keypress', function (e) {
                var regex = new RegExp("^[a-fA-F0-9]+$");
                var str = String.fromCharCode(!e.charCode ? e.which : e.charCode);

                if (!regex.test(str)) {
                    e.preventDefault();
                    return false;
                }

                return true;
            });
            addEvent(editInput, 'input', function (e) {
                if (this.value.length >= 6) {
                    this.value = this.value.substring(0, 6);
                }
                that._setColor('#' + this.value, {fromEditor: true, failSilently: true});
            });
            //Select all text on focus:
            addEvent(editInput, 'focus', function (e) {
                const input = this;
                //If no current selection:
                if (input.selectionStart === input.selectionEnd) {
                    input.select();
                }
            });
        }

        /* Color-picker "Reset" button */
        const onResetProxy = (e) => {
            this.setColor(this.settings.defaultColor, false);

            if (this.onReset) {
                this.onReset(this.colour);
            }
        };
        addEvent(this._domReset, 'click', onResetProxy);
    }

    /*
     * Position the color-picker on screen.
     * @private
     */
    _setPosition() {
        const parent = this.settings.parent,
            elm = this.domElement;

        if (parent !== elm.parentNode) {
            parent.appendChild(elm);
        }
    }

    /*
     * "Hub" for all color changes
     * @private
     */
    _setHSLA(h, s, l, a, flags) {
        flags = flags || {};

        const col = this.colour,
            hsla = col.hsla;

        [h, s, l, a].forEach((x, i) => {
            if (x || (x === 0)) {
                hsla[i] = x;
            }
        });
        col.hsla = hsla;

        this._updateUI(flags);

        if (this.onChange && !flags.silent) {
            this.onChange(col);
        }
    }

    /*
     * Update inline css-styles
     * @private
     */
    _updateUI(flags) {
        if (!this.domElement) {
            return;
        }
        flags = flags || {};

        const col = this.colour,
            hsl = col.hsla,
            hues = 360,
            cssHue = `hsl(${hsl[0] * hues}, 100%, 50%)`,
            cssHSL = col.hslString,
            cssHSLA = col.hslaString;

        const uiH = this._domH,
            uiSL = this._domSL,
            thumbH = uiH.querySelector('.color-pcr-handler'),
            thumbSL = uiSL.querySelector('.color-pcr-handler');

        function posX(parent, child, relX) {
            child.style.left = (relX * 100) + '%'; //(parent.clientWidth * relX) + 'px';
        }

        function posY(parent, child, relY) {
            child.style.top = (relY * 100) + '%'; //(parent.clientHeight * relY) + 'px';
        }

        /* Hue */
        //posX(uiH, thumbH, hsl[0]);
        posY(uiH, thumbH, 1 - hsl[0]);

        //Use the fully saturated hue on the SL panel and Hue thumb:
        this._domSL.style.backgroundColor = this._domH.style.color = cssHue;

        /* S/L */
        posX(uiSL, thumbSL, hsl[1]);
        posY(uiSL, thumbSL, 1 - hsl[2]);

        //Use the opaque HSL on the SL thumb:
        uiSL.style.color = cssHSL;

        /* Editable value */
        //Don't update the editor if the user is typing.
        //That creates too much noise because of our auto-expansion of 3/4/6 -> 8 digit hex codes.
        if (!flags.fromEditor) {
            const format = this.settings.editorFormat;

            let value;
            switch (format) {
                case 'rgb':
                    value = col.printRGB(false);
                    break;
                case 'hsl':
                    value = col.printHSL(false);
                    break;
                default:
                    value = col.printHex(false);
            }
            this._domEdit.value = (value || '').replace("#", "");
        }

        /* Sample swatch */
        if (this._domSample) {
            this._domSample.style.color = cssHSLA;
            this._domSample.style.background = cssHSLA;
        }
    }
}
