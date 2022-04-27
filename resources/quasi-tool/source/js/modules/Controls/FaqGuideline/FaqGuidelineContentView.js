'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineContentView.html';

export class FaqGuidelineContentView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'GuidelineFaqExtendView';
        this.events = {
            'click' : 'silentClick'
        };
        this.render();
        return this;
    }

    render () {
        this.template('FaqGuidelineContentView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }

    silentClick (e) {
        e.preventDefault();
        e.stopPropagation();
    }
}
