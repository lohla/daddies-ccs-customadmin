'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { FaqGuidelineContentView } from './FaqGuidelineContentView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineView.html';

export class FaqGuidelineView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'GuidelineFaqView bct_canvas_tool';
        this.events = {
            'click' : 'openPopup'
        };
        this.popup = null;
        this.contentView = new FaqGuidelineContentView();
        this.render();
        return this;
    }

    render () {
        this.template('FaqGuidelineView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.popup = new UiPopup({
                cssClass: 'guidelinePopup',
                content: this.contentView.el.outerHTML
            });
        }, console.error.bind(console));
    }

    openPopup (e) {
        e.preventDefault();
        this.popup.open(e);
    }
}
