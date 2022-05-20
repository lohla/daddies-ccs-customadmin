'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineMobileView.html';

export class FaqGuidelineMobileView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'GuidelineFaqView bct_canvas_tool hidden-desktop';
        this.content = options.content;
        this.render();
        return this;
    }

    render () {
        const data = { content: this.content };
        this.template('FaqGuidelineMobileView', data).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.initDropdown();
        }, console.error.bind(console));
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {});
    }
}
