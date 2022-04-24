'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextOrientationView.html';

export class TextOrientationView extends TextControlsView {
    initialize () {
        this.className = 'textOrientationView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .weirdSubMenuCancel' : 'cancel',
            'click .textOrientationLeftToRight' : 'onChange',
            'click .textOrientationUpToDown' : 'onChange'
        };
        this.render();
        this.cancelValue = this.model.get('orientation') || 'l-t-r';
        return this;
    }
    render () {
        this.template('TextOrientationView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.updateElement(this.cancelValue);
        }, console.error.bind(console));
    }
    changeOrientation (value) {
        this.model.changeOrientationValue(value);
        this.updateElement(value);
    }
    updateElement (value) {
        this.el.querySelectorAll('.bct_tool_tile').forEach((item) => {
            item.classList.toggle('active', item.getAttribute('data-value') === value);
        });
    }
    onChange (e) {
        this.changeOrientation(e.target.closest('.bct_tool_tile').getAttribute('data-value'));
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.changeOrientation(this.cancelValue);
        this.model.trigger('cancel');
    }
}
