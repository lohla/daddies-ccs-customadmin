'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { throttle } from 'underscore';
import { rangeSlider } from '/{{%VERSION%}}/lib/rangeslider';
import template from '/{{%VERSION%}}/html/templates/SliderView.html';

export class SliderView extends View {
    initialize (options) {
        if (!options.maximumValue) {
            throw new window.Error('Maximum value should be provided');
        }

        this.className = options.className || 'slider';
        this.importTemplate = template;

        this._internal = {}; //Used for getters / setters and storing original values. Do not access directly
        this.delay = options.delay || 50;
        this.throttleTrigger = null;
        this.sliderObj = null;

        this.isVertical = options.isVertical || false;
        this.maximumValue = options.maximumValue;
        this.minimumValue = options.minimumValue || 0;
        this.singleStepValue = options.singleStepValue || 1;
        this.enableSliderInput = options.enableSliderInput || false;
        this.currentValue = options.currentValue || 0;
        this.getCurrentValue = options.getCurrentValue || this.getCurrentValue;

        this.render();
        return this;
    }

    get currentValue () {
        return this._internal.currentValue;
    }
    set currentValue (value) {
        if (!this.throttleTrigger) {
            this.throttleTrigger = throttle(() => {
                if (typeof (this.currentValue) !== 'undefined') {
                    this.trigger('change:currentValue', this.currentValue);
                }
            }, this.delay, { leading: false });
        }
        if (value < this.minimumValue) {
            value = this.minimumValue;
        } else if (value > this.maximumValue) {
            value = this.maximumValue;
        }
        this._internal.currentValue = value;
        this.onValueUpdated(value);
        this.throttleTrigger();
    }

    render () {
        const data = {
            enableSliderInput : this.enableSliderInput
        };
        this.template('SliderView', data, true).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            window.setTimeout(() => { /*Timeout because some time needed to parse html - elements aren't in a query yet*/
                this.initSlider();
            }, 0);
        }, console.error.bind(console));
    }

    initSlider () {
        const elem = this.el.querySelector('div.sliderInput');
        if (!elem)
            return;

        if (this.sliderObj) {
            this.destroySlider();
        }

        this.sliderObj = new rangeSlider(elem, {
            min: this.minimumValue,
            max: this.maximumValue,
            step: this.singleStepValue,
            value: this.currentValue,
            vertical: this.isVertical,
            handlerElem: 'div.sliderHandler',

            onSlide: this.onSliderPosChanged.bind(this),
            onSlideEnd: this.onSliderPosChanged.bind(this)
        });
    }

    onSliderPosChanged (position, value) {
        if (this.currentValue.toPrecision(10) !== value.toPrecision(10)) {
            this.currentValue = value;
        }
    }

    onValueUpdated (newValue) {
        const inpElem = this.el.querySelector('input.sliderValue');
        if (inpElem) {
            inpElem.value = newValue;
        }

        if (this.sliderObj) {
            const newPos = this.sliderObj.getPositionFromValue(newValue);
            this.sliderObj.setPosition(newPos);
        }
    }

    getCurrentValue () {
        return this.currentValue;
    }

    destroySlider () {
        if (this.sliderObj) {
            this.sliderObj.destroy();
            this.sliderObj = null;
        }
    }

    remove () {
        this.destroySlider();
        this.throttleTrigger = null;

        super.remove();
    }
}
