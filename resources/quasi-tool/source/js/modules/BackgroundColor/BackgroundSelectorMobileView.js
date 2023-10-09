'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorPickerView } from "/{{%VERSION%}}/js/modules/Controls/ColorSelector/ColorPickerView";
import template from '/{{%VERSION%}}/html/templates/BackgroundColor/BackgroundSelectorMobileView.html';

export class BackgroundSelectorMobileView extends ColorPickerView {
    initialize (options) {
        super.initialize({
            defaultColor: options.defaultColor || '#FFFFFF',
            color: options.color
        });

        this.importTemplate = template;
        this.templateName = 'BackgroundColorSelectorMobileView';
        this.className = 'ColorSelectorMobileView backgroundColorWrap bct_tool_wrap';

        this.events = {
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done'
        };
        this.on('colorChanged', this.changeBackgroundColor.bind(this));

        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker(this.el.querySelector('.color-picker-box'), null,true);
        }, console.error.bind(console));
    }

    changeBackgroundColor (color) {
        app.artboard.setBackgroundColor(color);
    }

    cancel () {
        this.trigger('colorChanged', this.currentColor);
        this.back();
    }
    done () {
        this.back();
    }
    back () {
        app.main.navigateHome();
    }
}
