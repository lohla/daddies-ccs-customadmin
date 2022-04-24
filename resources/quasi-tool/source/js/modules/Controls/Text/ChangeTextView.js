'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/ChangeTextView.html';

export class ChangeTextView extends TextControlsView {
    initialize () {
        this.className = 'changeTextView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .weirdSubMenuCancel' : 'cancel',
            'change .textAreaInput' : 'changeText',
            'keyup .textAreaInput' : 'changeText'
        };
        this.cancelSavedText = this.model.get('name');
        this.render();
        return this;
    }
    render () {
        this.template('ChangeTextView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.setFocus('.textAreaInput');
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
        this.model.setText(this.cancelSavedText);
        this.model.trigger('cancel');
    }
    changeText () {
        const text = this.el.querySelector('.textAreaInput').value;
        this.model.setText(text);
    }
}
