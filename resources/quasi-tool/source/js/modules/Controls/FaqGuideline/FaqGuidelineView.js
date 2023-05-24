'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineView.html';
import contentTmpl from '/{{%VERSION%}}/html/templates/Controls/FaqGuideline/FaqGuidelineContentView.html';

export class FaqGuidelineView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'GuidelineFaqView bct_canvas_tool';
        this.mobile = options.mobile;

        if (this.mobile) {
            this.dropdown = null;
        } else {
            this.events = {
                'click' : 'openDesktopPopup'
            };
            this.popup = null;
        }

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            content: contentTmpl
        };
        this.template('FaqGuidelineView', data).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            if (this.mobile) {
                this.initMobileDropdown();
            } else {
                this.initDesktopPopup();
            }
        }, console.error.bind(console));
    }

    initMobileDropdown () {
        this.dropdown = new UiDropdown(this.el, {});
    }

    initDesktopPopup () {
        this.popup = new UiPopup({
            cssClass: 'guidelinePopup',
            content: contentTmpl
        });
    }

    openDesktopPopup (e) {
        e.preventDefault();
        this.popup.open(e);
    }
}
