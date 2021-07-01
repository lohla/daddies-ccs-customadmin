/**
 * rangeSlider - JavaScript Slider plugin
 *
 * This is slightly modified version of rangeslider.js
 * Original code:
 * rangeslider.js - v2.3.2
 * https://github.com/andreruffert/rangeslider.js
 * Copyright (c) 2018 @andreruffert
 * Licensed under the MIT license
 */

'use strict';
export const rangeSlider = (function () {
    /**
     * Capitalize the first letter of string
     *
     * @param  {String} str
     * @return {String}
     */
    function ucfirst(str) {
        return str.charAt(0).toUpperCase() + str.substr(1);
    }

    /**
     * Check if a `element` is visible in the DOM
     *
     * @param  {Element}  element
     * @return {Boolean}
     */
    function isHidden(element) {
        return (
            element && (
                element.offsetWidth === 0 ||
                element.offsetHeight === 0 ||
                // Also Consider native `<details>` elements.
                element.open === false
            )
        );
    }

    /**
     * Get hidden parentNodes of an `element`
     *
     * @param  {Element} element
     * @return {[type]}
     */
    function getHiddenParentNodes(element) {
        var parents = [],
            node    = element.parentNode;

        while (isHidden(node)) {
            parents.push(node);
            node = node.parentNode;
        }
        return parents;
    }

    /**
     * Returns dimensions for an element even if it is not visible in the DOM.
     *
     * @param  {Element} element
     * @param  {String}  key     (e.g. offsetWidth …)
     * @return {Number}
     */
    function getDimension(element, key) {
        var hiddenParentNodes       = getHiddenParentNodes(element),
            hiddenParentNodesLength = hiddenParentNodes.length,
            inlineStyle             = [],
            dimension               = element[key];

        // Used for native `<details>` elements
        function toggleOpenProperty(element) {
            if (typeof element.open !== 'undefined') {
                element.open = (element.open) ? false : true;
            }
        }

        if (hiddenParentNodesLength) {
            for (var i = 0; i < hiddenParentNodesLength; i++) {

                // Cache style attribute to restore it later.
                inlineStyle[i] = hiddenParentNodes[i].style.cssText;

                // visually hide
                if (hiddenParentNodes[i].style.setProperty) {
                    hiddenParentNodes[i].style.setProperty('display', 'block', 'important');
                } else {
                    hiddenParentNodes[i].style.cssText += ';display: block !important';
                }
                hiddenParentNodes[i].style.height = '0';
                hiddenParentNodes[i].style.overflow = 'hidden';
                hiddenParentNodes[i].style.visibility = 'hidden';
                toggleOpenProperty(hiddenParentNodes[i]);
            }

            // Update dimension
            dimension = element[key];

            for (var j = 0; j < hiddenParentNodesLength; j++) {

                // Restore the style attribute
                hiddenParentNodes[j].style.cssText = inlineStyle[j];
                toggleOpenProperty(hiddenParentNodes[j]);
            }
        }
        return dimension;
    }

    var SLIDER_ORIENTATION = {
        HORIZONTAL: 'horizontal',
        VERTICAL: 'vertical'
    }

    /**
     * RangeSlider
     * @param {String} element
     * @param {Object} options
     */
    function RangeSlider(element, options) {
        var constants = {
            orientation: {
                horizontal: {
                    dimension: 'width',
                    direction: 'left',
                    directionStyle: 'left',
                    coordinate: 'x'
                },
                vertical: {
                    dimension: 'height',
                    direction: 'top',
                    directionStyle: 'bottom',
                    coordinate: 'y'
                }
            }
        };

        this.options = {
            orientation: options.orientation || 'horizontal',
            disabledClass: options.disabledClass || 'rangeslider-disabled',
            activeClass: options.activeClass || 'rangeslider-active',
            horizontalClass: options.horizontalClass || 'rangeslider-horizontal',
            verticalClass: options.verticalClass || 'rangeslider-vertical',
            fillElem: options.fillElem || 'div.rangeslider-fill',
            handlerElem: options.handlerElem || 'div.rangeslider-handler'
        };

        this.min         = options.min || 0;
        this.max         = options.max || 100;
        this.value       = options.value || 0;
        this.step        = options.step || 1;
        this.orientation = options.vertical ? SLIDER_ORIENTATION.VERTICAL : SLIDER_ORIENTATION.HORIZONTAL;
        this.onInit      = options.onInit;
        this.onSlide     = options.onSlide;
        this.onSlideEnd  = options.onSlideEnd;

        this.DIMENSION          = constants.orientation[this.orientation].dimension;
        this.DIRECTION          = constants.orientation[this.orientation].direction;
        this.DIRECTION_STYLE    = constants.orientation[this.orientation].directionStyle;
        this.COORDINATE         = constants.orientation[this.orientation].coordinate;

        this.startEvents = {
            'mousedown': this.handleDown.bind(this),
            'touchstart': this.handleDown.bind(this)
        };
        this.moveEvents = {
            'mousemove': this.handleMove.bind(this),
            'touchmove': this.handleMove.bind(this)
        };
        this.endEvents = {
            'mouseup': this.handleEnd.bind(this),
            'touchend': this.handleEnd.bind(this)
        };
        this.toFixed    = (this.step + '').replace('.', '').length - 1;

        this.element	= element;
        this.inputElem	= this.element.querySelector('input');
        this.fillElem   = typeof(this.options.fillElem) === 'string' ? this.element.querySelector(this.options.fillElem) : this.options.fillElem;
        this.handlerElem = typeof(this.options.handlerElem) === 'string' ? this.element.querySelector(this.options.handlerElem) : this.options.handlerElem;

        element.classList.add(this.options[this.orientation + 'Class']);

        this.init();

        // Attach Events
        for (var evt in this.startEvents) {
            this.element.addEventListener(evt, this.startEvents[evt]);
        }

        if (this.inputElem) {
            // Listen to programmatic value changes
            this.inputElem.addEventListener('change', this.onInputChanged.bind(this));
        }
    }

    RangeSlider.prototype.init = function() {
        this.handleDimension    = getDimension(this.handlerElem, 'offset' + ucfirst(this.DIMENSION));
        this.rangeDimension     = getDimension(this.element, 'offset' + ucfirst(this.DIMENSION));
        this.maxHandlePos       = this.rangeDimension - this.handleDimension;
        this.grabPos            = this.handleDimension / 2;
        this.position           = this.getPositionFromValue(this.value);

        // Consider disabled state
        if (this.inputElem && this.inputElem.disabled) {
            this.element.classList.add(this.options.disabledClass);
        } else {
            this.element.classList.remove(this.options.disabledClass);
        }

        this.setPosition(this.position, false);

        if (this.onInit && typeof this.onInit === 'function') {
            this.onInit();
        }
    };

    RangeSlider.prototype.handleDown = function(e) {
        e.preventDefault();

        // Only respond to mouse main button clicks (usually the left button)
        if (e.button && e.button !== 0) { return; }

        for (var evt in this.moveEvents) {
            this.element.addEventListener(evt, this.moveEvents[evt]);
        }
        for (var evt in this.endEvents) {
            this.element.addEventListener(evt, this.endEvents[evt]);
        }

        // add active class because Firefox is ignoring
        // the handle:active pseudo selector because of `e.preventDefault();`
        this.element.classList.add(this.options.activeClass);

        // If we click on the handle don't set the new position
        if ((' ' + e.target.className + ' ').replace(/[\n\t]/g, ' ').indexOf(this.options.handleClass) > -1) {
            return;
        }

        var pos         = this.getRelativePosition(e),
            rangePos    = this.element.getBoundingClientRect()[this.DIRECTION],
            handlePos   = this.getPositionFromNode(this.handlerElem) - rangePos,
            setPos      = (this.orientation === SLIDER_ORIENTATION.VERTICAL) ? (this.maxHandlePos - (pos - this.grabPos)) : (pos - this.grabPos);

        this.setPosition(setPos);

        if (pos >= handlePos && pos < handlePos + this.handleDimension) {
            this.grabPos = pos - handlePos;
        }
    };

    RangeSlider.prototype.handleMove = function(e) {
        e.preventDefault();
        var pos = this.getRelativePosition(e);
        var setPos = (this.orientation === SLIDER_ORIENTATION.VERTICAL) ? (this.maxHandlePos - (pos - this.grabPos)) : (pos - this.grabPos);
        this.setPosition(setPos);
    };

    RangeSlider.prototype.handleEnd = function(e) {
        e.preventDefault();
        for (var evt in this.moveEvents) {
            this.element.removeEventListener(evt, this.moveEvents[evt]);
        }
        for (var evt in this.endEvents) {
            this.element.removeEventListener(evt, this.moveEvents[evt]);
        }

        this.element.classList.remove(this.options.activeClass);

        // Ok we're done fire the change event
        if (this.inputElem) {
            this.onInputChanged(null, { origin: this.element });
        }

        if (this.onSlideEnd && typeof this.onSlideEnd === 'function') {
            this.onSlideEnd(this.position, this.value);
        }
    };

    RangeSlider.prototype.onInputChanged = function (e, data) {
        if (data && data.origin === this.element) {
            return;
        }

        var value = e.target.value,
            pos = this.getPositionFromValue(value);
        this.setPosition(pos);
    };

    RangeSlider.prototype.cap = function(pos, min, max) {
        if (pos < min) { return min; }
        if (pos > max) { return max; }
        return pos;
    };

    RangeSlider.prototype.setPosition = function(pos, triggerSlide) {
        var value, newPos;

        if (triggerSlide === undefined) {
            triggerSlide = true;
        }

        // Snapping steps
        value = this.getValueFromPosition(this.cap(pos, 0, this.maxHandlePos));
        newPos = this.getPositionFromValue(value);

        // Update ui
        if (this.fillElem) {
            this.fillElem.style[this.DIMENSION] = (newPos + this.grabPos) + 'px';
        }
        this.handlerElem.style[this.DIRECTION_STYLE] = newPos + 'px';
        this.setValue(value);

        // Update globals
        this.position = newPos;
        this.value = value;

        if (triggerSlide && this.onSlide && typeof this.onSlide === 'function') {
            this.onSlide(newPos, value);
        }
    };

    // Returns element position relative to the parent
    RangeSlider.prototype.getPositionFromNode = function(node) {
        var i = 0;
        while (node !== null) {
            i += node.offsetLeft;
            node = node.offsetParent;
        }
        return i;
    };

    RangeSlider.prototype.getRelativePosition = function(e) {
        // Get the offset DIRECTION relative to the viewport
        var ucCoordinate = ucfirst(this.COORDINATE),
            rangePos = this.element.getBoundingClientRect()[this.DIRECTION],
            pageCoordinate = 0;

        if (typeof e['client' + ucCoordinate] !== 'undefined') {
            pageCoordinate = e['client' + ucCoordinate];
        }
        else if (
            e.touches &&
            e.touches[0] &&
            typeof e.touches[0]['client' + ucCoordinate] !== 'undefined'
        ) {
            pageCoordinate = e.touches[0]['client' + ucCoordinate];
        } else if (e.currentPoint && typeof e.currentPoint[this.COORDINATE] !== 'undefined') {
            pageCoordinate = e.currentPoint[this.COORDINATE];
        }

        return pageCoordinate - rangePos;
    };

    RangeSlider.prototype.getPositionFromValue = function(value) {
        var percentage, pos;
        percentage = (value - this.min)/(this.max - this.min);
        pos = (!Number.isNaN(percentage)) ? percentage * this.maxHandlePos : 0;
        return pos;
    };

    RangeSlider.prototype.getValueFromPosition = function(pos) {
        var percentage, value;
        percentage = ((pos) / (this.maxHandlePos || 1));
        value = this.step * Math.round(percentage * (this.max - this.min) / this.step) + this.min;
        return Number((value).toFixed(this.toFixed));
    };

    RangeSlider.prototype.setValue = function(value) {
        if (value === this.value && this.inputElem && this.inputElem.value !== '') {
            return;
        }

        // Set the new value and fire the `input` event
        if (this.inputElem) {
            this.inputElem.value = value;
            this.onInputChanged(null, { origin: this.element });
        }
    };

    RangeSlider.prototype.destroy = function() {
        for (var evt in this.startEvents) {
            this.element.removeEventListener(evt, this.startEvents[evt]);
        }
        for (var evt in this.moveEvents) {
            this.element.removeEventListener(evt, this.moveEvents[evt]);
        }
        for (var evt in this.endEvents) {
            this.element.removeEventListener(evt, this.moveEvents[evt]);
        }

        if (this.inputElem) {
            this.inputElem.removeEventListener('change', this.onInputChanged.bind(this));
        }
    };

    return RangeSlider;
})();