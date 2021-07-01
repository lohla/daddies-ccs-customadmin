'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import template from '/{{%VERSION%}}/html/templates/CustomTextView.html';

export class CustomTextView extends View {
    initialize (options) {
        this.className = 'bct_custom_text bct_tool_wrap';
        this.importTemplate = template;
        this.mobile = options.mobile;
        this.selectedIndex = null;
        this.selectedBtnClass = 'btn_gray';
        
        this.events = {
            'change .textInput' : 'changeText',
            'keyup .textInput' : 'changeText',
            'click .bct_custom_text_btn' : 'selectItem',
            'click .bct_custom_text_reset': 'reset',
            'click .weirdSubMenuDone' : 'back'
        };
        
        this.render();
        return this;
    }
    
    render () {
        const tmplModel = {
            items: this.model.get('items'),
            mobile: this.mobile,
            controlsBlockEnabled: this.model.controlsBlockEnabled
        };
        this.template('CustomTextView', tmplModel, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    
    /**
     * Select item on "Edit" click
     * @param {Event} e
     */
    selectItem (e) {
        e.preventDefault();
        
        const itemIndex = e.target.getAttribute('data-index');
        const item = (this.model.get('items') || [])[itemIndex] || null;
        
        if (!item)
            return;
            
        this.unselectItems();
        const inputElem = e.target.parentElement.querySelector('input');
        inputElem.disabled = false;
        e.target.classList.add(this.selectedBtnClass);
        this.selectedIndex = itemIndex;
        
        inputElem.selectionStart = inputElem.selectionEnd = inputElem.value.length;
        inputElem.focus();
    }
    
    /**
     * Unselect all items
     */
    unselectItems () {
        this.selectedIndex = null;
        
        this.el.querySelectorAll('.bct_custom_text_item').forEach((el) => {
            el.querySelector('input').setAttribute('disabled', 'disabled');
            el.querySelector('.bct_custom_text_btn').classList.remove(this.selectedBtnClass);
        });
    }
    
    /**
     * Change item text
     * @param {Event} e
     */
    changeText (e) {
        const inputElem = e.target;
        if (this.selectedIndex === null || inputElem.disabled || inputElem.name !== ('textItem[' + this.selectedIndex + ']'))
            return;
        
        const item = (this.model.get('items') || [])[this.selectedIndex] || null;
        if (!item || item.text === inputElem.value)
            return;

        inputElem.value = inputElem.value.toUpperCase();

        this.model.setText(this.selectedIndex, inputElem.value);
    }
    
    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    reset (e) {
        e.preventDefault();

        this.unselectItems();
        this.model.resetElement();
        this.render();
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
