'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import { SharedControlsView } from "/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js";

export class TextControlsView extends SharedControlsView {
    changeText () {
        const text = this.el.querySelector('.textInput').value;
        this.model.setText(text);
    }
    
    deleteText () {
        this.model.deleteElement();
        app.main.navigateHome();
    }
    
    changeFont (model) {
        const family = model.get('fontFamily');
        this.model.setFont(family);
    }
    
    getTextColor () {
        const hex = this.model.get('backStageItem').fill();
        return BaseHelper.isValidHex(hex) ? hex : null; // do not return 'black', 'white' etc. values
    }
    
    changeColor (color) {
        if (this.model) {
            this.model.changeColor(color);
        }
    }
    
    changeTextOrientation (e) {
        const target = this.nodeLookup(e.target, 'textOrientationOption');
        if (target) {
            const orientationValue = target.dataset.value;
            const span = target.querySelector('span').cloneNode();
            const currentNode = this.el.querySelector('.textOrientation > span.current > span');
            currentNode.parentNode.replaceChild(span, currentNode);
            this.model.changeOrientationValue(orientationValue);
        }
    }
    
    bold () {
        this.model.toggleBold();
    }
    italic () {
        this.model.toggleItalic();
    }
    underline () {
        this.model.toggleUnderline();
    }
    
    toggleFontAlignment (e) {
        const target = this.nodeLookup(e.target, 'fonAlignmentOption');
        if (target) {
            const value = target.dataset.value;
            this.removeActiveFontAlignment();
            target.classList.add('active');
            this.model.changeFontAlignment(value);
        }
    }
    removeActiveFontAlignment () {
        const nodes = this.el.querySelectorAll('.fontAlignment > div.active');
        nodes.forEach((node) => {
            node.classList.remove('active');
        });
    }
    
    nodeLookup (target, containsToken) {
        let end = false;
        while (target && !end) {
            if (target.classList.contains(containsToken)) {
                end = true;
            } else if (target === this.el) {
                end = true;
                target = null;
            } else {
                target = target.parentNode;
            }
        }
        return target;
    }
    
    setFocus(selector) {
        const input = this.el.querySelector(selector);
        if (input) {
            input.focus();
        }
    }
}