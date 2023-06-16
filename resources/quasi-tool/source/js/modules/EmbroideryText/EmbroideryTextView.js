'use strict';
import { app } from "/{{%VERSION%}}/js/app";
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

        this.listenTo(app.router, 'navigateTo', this.onNavigateAway);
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
        if (this.model) {
            this.model.trigger('delete:textModel', this);
        }
    }

    onNavigateAway (route) {
        if (route !== app.router.ROUTE_PATH.EMBROIDERY_TEXT
            && (this.model && !this.model.get('name').length)) {
            this.onCancel();
        }
    }

    remove () {
        this.stopListening(app.router, 'navigateTo', this.onNavigateAway);
        super.remove();
    }
}
