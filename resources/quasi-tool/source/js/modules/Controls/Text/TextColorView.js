'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import { TextColorSelectorMobileView } from '/{{%VERSION%}}/js/modules/Controls/ColorSelector/TextColorSelectorMobileView.js';
import template from '/{{%VERSION%}}/html/templates/TextColorView.html';

export class TextColorView extends TextControlsView {
    initialize () {
        this.className = 'imageOptions textColorView bct_tool_wrap';
        this.importTemplate = template;
        
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .weirdSubMenuCancel' : 'cancel',
            'click .color-picker_reset': 'resetColor'
        };
        
        this.colorSelectorView = null;
        this.render();
        
        return this;
    }
    render () {
        this.template('TextColorView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.colorSelectorView = new TextColorSelectorMobileView({
                color : this.getTextColor()
            });
            const node = this.el.querySelector('.TextColorSelectorMobileView');
            node.replaceWith(this.colorSelectorView.el);
            
            this.listenTo(this.colorSelectorView, 'colorChanged', this.changeColor);
        }, console.error.bind(console));
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.changeColor(this.colorSelectorView.currentColor);
        this.model.trigger('cancel');
    }

    resetColor () {
        this.colorSelectorView.resetToDefaultColor();
    }
}
