'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorSelectorView } from "./ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/BackgroundSelectorView.html';

export class BackgroundSelectorView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#FFFFFF',
            color: options.color,
            pickerSettings: {
                position: options.pickerPos || 'bottom',
                background: '#EBEBEB',
                border: '#BBBBBB'
            },
            showOnClick: true
        });
        this.importTemplate = template;
        this.templateName = 'BackgroundSelectorView';
        this.className = 'BackgroundSelectorView bct_background colorSelector hidden-mobile';
        
        this.events = {
            'click .colorSelector_extend': 'silentClick',
            'mousedown .color-picker_reset': 'resetToDefaultColor'
        };
        this.on('colorChanged', this.changeBackgroundColor.bind(this));
        app.artboard.on('background:cleared', this.setPickerColor, this);

        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker();
            this.el.classList.add(this.pickerSettings.position);
        }, console.error.bind(console));
    }

    remove () {
        app.artboard.off('background:cleared', this.setPickerColor);
        super.remove();
    }
}
