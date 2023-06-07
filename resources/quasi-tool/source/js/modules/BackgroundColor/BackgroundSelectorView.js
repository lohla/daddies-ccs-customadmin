'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { ColorPickerView } from "/{{%VERSION%}}/js/modules/Controls/ColorSelector/ColorPickerView";
import template from '/{{%VERSION%}}/html/templates/BackgroundColor/BackgroundSelectorView.html';

export class BackgroundSelectorView extends ColorPickerView {
    initialize (options) {
        super.initialize({
            defaultColor: options.defaultColor || '#FFFFFF',
            color: options.color
        });
        this.importTemplate = template;
        this.templateName = 'BackgroundSelectorView';
        this.className = 'backgroundColorTool backgroundColorWrap hidden-mobile';

        this.on('colorChanged', this.changeBackgroundColor.bind(this));
        app.artboard.on('background:cleared', this.onClear, this);

        this.dropdown = null;
        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.initColorPicker(this.el.querySelector('.color-picker-box'), this.el.querySelector('.bg-color-icon'));
            this.initDropwdown();
        }, console.error.bind(console));
    }

    initDropwdown () {
        this.dropdown = new UiDropdown(this.el, {
            closeOnSelectOption: false
        });
    }

    changeBackgroundColor (color) {
        app.artboard.setBackgroundColor(color);
    }

    onClear (color) {
        this.setSelectedColor(color);
    }

    remove () {
        app.artboard.off('background:cleared', this.onClear);
        if (this.dropdown) {
            this.dropdown.destroy();
        }
        super.remove();
    }
}
