'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorSelectorView } from "/{{%VERSION%}}/js/modules/Controls/ColorSelectorView";
import template from '/{{%VERSION%}}/html/templates/BackgroundColor/BackgroundSelectorMobileView.html';

export class BackgroundSelectorMobileView extends ColorSelectorView {
    initialize (options) {
        super.initialize({
            defaultColor: '#FFFFFF',
            color: options.color
        });

        this.importTemplate = template;
        this.templateName = 'BackgroundColorSelectorMobileView';
        this.className = 'ColorSelectorMobileView backgroundColorWrap bct_tool_wrap';

        this.events = {
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done',
            //'click .color-picker_reset' : 'resetToDefaultColor'
        };
        this.on('colorChanged', this.changeBackgroundColor.bind(this));

        this.render();
        return this;
    }

    render () {
        this.template(this.templateName).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initColorPicker(this.el.querySelector('.color-input'), this.el.querySelector('.color-picker-box'), true);
        }, console.error.bind(console));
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
