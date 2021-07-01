'use strict';
import { ColorSelectorView } from "./ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/TextColorSelectorMobileView.html';

export class TextColorSelectorMobileView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#000000',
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
}
