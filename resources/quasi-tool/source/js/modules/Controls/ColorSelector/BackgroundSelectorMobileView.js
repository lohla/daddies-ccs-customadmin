'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorSelectorView } from "./ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/BackgroundSelectorMobileView.html';

export class BackgroundSelectorMobileView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#FFFFFF',
            color: options.color,
            pickerSettings: {
                position: 'relative',
                background: 'transparent',
                border: '#000000',
                sliderSize: 40
            },
            showOnClick: false
        });
        
        this.importTemplate = template;
        this.templateName = 'TextColorSelectorMobileView';
        this.className = 'TextColorSelectorMobileView bct_tool_wrap';
        
        this.events = {
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done',
            'click .color-picker_reset' : 'resetToDefaultColor'
        };
        this.on('colorChanged', this.changeBackgroundColor.bind(this));
        
        this.render();
        return this;
    }
    
    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker();
        }, console.error.bind(console));
    }
    
    getElementsForPicker() {
        return {
            container: this.el.querySelector('.colorPickerMobileWrapper'),
            input: this.el.querySelector('.colorSelectorPicker'),
            styleElem: null
        };
    }
    
    cancel () {
        this.trigger('colorChanged', this.currentColor);
        this.back();
    }
    done () {
        this.back();
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
