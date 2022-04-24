'use strict';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { ColorSelectorView } from "/{{%VERSION%}}/js/modules/Controls/ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/Controls/TextColor/TextColorSelectorView.html';
import {app} from "/{{%VERSION%}}/js/app";

export class TextColorSelectorView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#000000',
            color: options.color
        });
        this.importTemplate = template;
        this.templateName = 'TextColorSelectorView';
        this.className = 'TextColorWrapper';
        this.dropdown = null;

        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.initColorPicker(this.el.querySelector('.color-input'), this.el.querySelector('.color-picker-box'));
            this.initDropwdown();
        }, console.error.bind(console));
    }

    initDropwdown () {
        this.dropdown = new UiDropdown(this.el, {
            closeOnSelectOption: false
        });
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
        }
        super.remove();
    }
}
