'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { FaqContentView } from './FaqContentView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Faq/FaqView.html';

export class FaqView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'FaqView bct_canvas_tool';
        this.events = {
            'click' : 'openPopup'
        };

        this.contentBaseUrl = options.contentBaseUrl || '';
        this.popup = null;

            this.render();
        return this;
    }

    render () {
        this.loadContent().then((content) => {
            if (!content) {
                console.warn('FAQ Content was not found or empty');
                this.el.style.display = 'none';
                return;
            }

            this.contentView = new FaqContentView({
                content: content
            });

            this.template('FaqView').then((html) => {
                this.appendNodesToThisEl(this.parseHtmlString(html));
                this.popup = new UiPopup({
                    cssClass: 'faqPopup',
                    title: 'Frequently Asked Questions',
                    content: this.contentView.el.outerHTML,
                    onOpen: (elem) => {
                        this.contentView.setSectionsEvents(elem);
                    }
                });

                this.initMobileTool();
            }, console.error.bind(console));
        }, console.warn.bind(console));
    }

    loadContent () {
        const contentUrl = this.contentBaseUrl + '/' + app.config.type.toLowerCase() + '.html';

        return fetch(contentUrl, {
            //mode: 'no-cors'
        }).then(res => {
            return res.text();
        }).catch(function(err) {
            console.warn(err)
        });
    }

    initMobileTool () {
        const tool = document.querySelector('.bct_faq_tool.hidden-desktop');
        tool.classList.remove('hiddenCustomizationTool');
        tool.addEventListener('click', this.openPopup.bind(this));
    }

    openPopup (e) {
        e.preventDefault();

        if (this.contentView && this.contentView.el) {
            this.popup.open(e);
        }
    }
}
