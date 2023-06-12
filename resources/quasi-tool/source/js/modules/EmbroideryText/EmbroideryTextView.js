'use strict';
import { AddTextView } from '/{{%VERSION%}}/js/modules/AddText/AddTextView.js';
import template from '/{{%VERSION%}}/html/templates/AddText/AddTextView.html';

export class EmbroideryTextView extends AddTextView {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_text bct_tool_wrap';
        this.events = {
            'keyup .textAreaInput': 'handleTextArea',
            'change .textAreaInput': 'handleTextArea',
            'input .textAreaInput': 'handleTextArea',
            'click .nextStep': 'onComplete',
            'click .backToItems': 'onCancel'
        };

        this.render();

        return this;
    }

    handleTextArea(event) {
        super.handleTextArea(event);
        const newText = event.target.value.trim();

        this.model.setText(newText);
        this.model.selectElement();

    }

    onComplete () {
        this.model.editElement();
    }

    onCancel () {
        this.model.trigger('delete:textModel', this);
    }
}
