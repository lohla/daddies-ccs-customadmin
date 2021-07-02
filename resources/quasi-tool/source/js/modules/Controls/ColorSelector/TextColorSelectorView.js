'use strict';
import { ColorSelectorView } from "./ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/TextColorSelectorView.html';

export class TextColorSelectorView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#000000',
            color: options.color,
            pickerSettings: {
                position: 'bottom',
                background: '#EBEBEB',
                border: '#BBBBBB'
            },
            showOnClick: true
        });
        this.importTemplate = template;
        this.templateName = 'TextColorSelectorView';
        this.className = 'TextColorSelectorView colorSelector';
        
        this.events = {
            'click .colorSelector_extend': 'silentClick',
            'mousedown .color-picker_reset': 'resetToDefaultColor'
        };
        
        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker();
            this.el.classList.add('left');
        }, console.error.bind(console));
    }
}
