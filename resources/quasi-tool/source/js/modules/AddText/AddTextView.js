'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/AddText/AddTextView.html';

export class AddTextView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_text bct_tool_wrap';
        this.events = {
            'click .nextStep' : 'initializeTextModel',
            'click .backToItems' : 'navigateHome',
            'keyup .textAreaInput' : 'handleTextArea',
            'change .textAreaInput' : 'handleTextArea'
        };

        this.render();

        return this;
    }
    render () {
        this.template('editTextView', {isActive: true}, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            app.sidebarHeaderView.title = 'Text Tool';

            this.setFocus('.textAreaInput');
        }, console.error.bind(console));
    }

    setFocus(selector) {
        const input = this.getElementBySelector(selector);

        input.focus();
    }

    handleTextArea(event) {
        let value = event.target.value.trim();
        let nextStepElement = this.el.querySelector('.nextStep');

        if(value.length) {
            nextStepElement.classList.remove('disabled');
        } else {
            nextStepElement.classList.add('disabled');
        }
    }

    navigateHome () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }

    getElementBySelector(selector) {
        return this.el.querySelector(selector);
    }

    initializeTextModel () {
        const textValue = this.getElementBySelector('.textAreaInput').value.trim();

        if(textValue) {
            app.itemsCollection.parseText(textValue)
                .then(model => model.editElement(app.router.ROUTE_PATH.ADD_TEXT));
        }
    }
}
