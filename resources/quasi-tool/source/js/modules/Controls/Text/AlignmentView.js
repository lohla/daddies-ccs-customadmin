'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/AlignmentView.html';

export class AlignmentView extends TextControlsView {
    initialize () {
        this.className = 'alignmentView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .weirdSubMenuCancel' : 'cancel',
            'click .fontAlignment > div' : 'toggleFontAlignment'
        };
        this.render();
        this.cancelValue = this.model.get('fontAlignment');
        return this;
    }
    render () {
        let data = Object.assign({}, this.model.attributes);
        data.fontAlignment = data.fontAlignment || 'left';
        this.template('AlignmentView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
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
        this.model.changeFontAlignment(this.cancelValue);
        this.model.trigger('done');
    }
}
