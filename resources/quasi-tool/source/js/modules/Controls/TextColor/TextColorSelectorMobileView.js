'use strict';
import { ColorSelectorView } from "/{{%VERSION%}}/js/modules/Controls/ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/Controls/TextColor/TextColorSelectorMobileView.html';

export class TextColorSelectorMobileView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#000000',
            color: options.color
        });

        this.importTemplate = template;
        this.templateName = 'TextColorSelectorMobileView';
        this.className = 'ColorSelectorMobileView bct_tool_wrap';

        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker(this.el.querySelector('.color-input'), this.el.querySelector('.color-picker-box'), true);
        }, console.error.bind(console));
    }
}
