'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextStyleView.html';

export class TextStyleView extends TextControlsView {
    initialize () {
        this.className = 'textStyleView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .bold' : 'bold',
            'click .italic' : 'italic',
            'click .underline' : 'underline'
        };
        this.render();
        this.model.on('change', this.render, this);
        return this;
    }
    render () {
        const data = Object.assign({}, this.model.attributes);
        data.underline = data.underline || '';
        data.italic = data.italic || '';
        data.bold = data.bold || '';
        this.template('TextStyleView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }

    remove () {
        this.model.off('change', this.render);

        super.remove();
    }
}
