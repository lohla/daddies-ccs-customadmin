'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { jscolor } from '/{{%VERSION%}}/lib/jscolor.js'; /*fixme npm jscolor-picker? Not working really. Switch to custom color picker or better option altogether*/

export class ColorSelectorView extends View {
    initialize (options) {
        this.defaultColor = options.defaultColor || '#FFFFFF';
        this.currentColor = options.color || this.defaultColor;
        this.pickerSettings = options.pickerSettings || {};
        this.showOnClick = options.showOnClick;
        this.activeClassName = 'active';
        this.picker = null;
        this.globalListener = void 0;

        return this;
    }

    /**
     * Init color picker instance
     */
    initColorPicker () {
        const selectors = this.getElementsForPicker();
        
        let width = 258;
        let height = 200;
        if (!this.showOnClick) {
            const bounds = selectors.container.getBoundingClientRect();
            width = bounds.width - 80;
            height = bounds.height - 24;
        }

        this.picker = new jscolor(selectors.container, {
            container: selectors.container,
            styleElement: selectors.styleElem,
            valueElement: selectors.input,
            position: this.pickerSettings.position || '',
            width: width,
            height: height,
            backgroundColor: this.pickerSettings.background || 'transparent',
            insetColor: this.pickerSettings.border || '#000000',
            borderWidth: 0,
            borderRadius: 0,
            shadow: false,
            shadowBlur: 0,
            sliderSize: this.pickerSettings.sliderSize || 22,
            zIndex: 2147483649,
            showOnClick: this.showOnClick,
            onFineChange: this.onChange.bind(this)
        });
        this.setPickerColor(this.currentColor);
        
        if (this.showOnClick) {
            this._attachEvent (this.el, 'mousedown', selectors.triggerElem, 'toggleVisibility');
        } else {
            this.picker.hide = () => {};
            this.picker.show();
        }
    }

    getElementsForPicker() {
        return {
            container : this.el.querySelector('.color-picker_container-wrap'),
            input : this.el.querySelector('.colorSelectorPicker'),
            styleElem : this.el.querySelector('.colorSelector_selectedColor'),
            triggerElem: '.color-picker_controls'
        };
    }
    
    setPickerColor (color) {
        if (this.picker) {
            this.picker.fromString(color);
        }
    }

    onChange () {
        const color = '#' + this.picker;
        this.trigger('colorChanged', color);
    }

    resetToDefaultColor() {
        this.setPickerColor(this.defaultColor);
        this.onChange();
    }

    changeBackgroundColor (color) {
        app.artboard.setBackgroundColor({ id: color, hex: color });
    }

    /**
     * Add active class to the el & show colorPicker
     */
    showColorPicker () {
        this.el.classList.add(this.activeClassName);
        this.picker.show();
    }

    /**
     * Remove active class & hide colorPicker
     */
    hideColorPicker () {
        this.el.classList.remove(this.activeClassName);
        this.picker.hide();
        this.detachGlobalListeners();
    }

    /**
     * Show/hide colorPicker
     */
    toggleVisibility (e, target) {
        if (!target) {
            target = e.target;
        } else {
            e.preventDefault();
            e.stopPropagation();
        }

        if (target._jscControlName) { // check if target is colorPicker instance to keep the element opened
            return;
        }

        if (!this.el.classList.contains(this.activeClassName)) {
            this.attachGlobalListeners();
            this.showColorPicker();
        } else {
            this.hideColorPicker();
        }
    }

    /**
     * Attache global event to handle outer click
     */
    attachGlobalListeners () {
        this.globalListener = this.toggleVisibility.bind(this);
        document.body.addEventListener('mousedown', this.globalListener);
    }

    /**
     * Detach a global event when colorPicker has been closed
     */
    detachGlobalListeners () {
        if (this.globalListener) {
            document.body.removeEventListener('mousedown', this.globalListener);
            this.globalListener = void 0;
        }
    }
}