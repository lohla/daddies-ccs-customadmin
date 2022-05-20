'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import template from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineView.html';

export class FaqGuidelineView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'GuidelineFaqView bct_canvas_tool hidden-mobile';
        this.events = {
            'click' : 'openPopup'
        };
        this.popup = null;
        this.content = options.content;
        this.render();
        return this;
    }

    render () {
        this.template('FaqGuidelineView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.popup = new UiPopup({
                cssClass: 'guidelinePopup',
                content: this.content
            });
        }, console.error.bind(console));
    }

    openPopup (e) {
        e.preventDefault();
        this.popup.open(e);
    }
}
