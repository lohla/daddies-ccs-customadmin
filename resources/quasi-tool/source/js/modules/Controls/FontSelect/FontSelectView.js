'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FontSelect/FontSelectView.html';
export class FontSelectView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'font-option font-type-' + this.model.get('className');
        this.events = {
            'click' : 'selectFont',
        };
        this.render();
        return this;
    }

    render () {
        this.template('FontSelectView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    selectFont () {
        this.model.trigger('fontChange', this.model);
    }

}
