'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Faq/FaqView.html';

export class FaqView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'FaqView bct_canvas_tool';

        this.contentBaseUrl = options.contentBaseUrl || '';
        this.showDropdown = !!options.showDropdown;
        this.content = '';

        if (this.showDropdown) {
            this.dropdown = null;
        } else {
            this.events = {
                'click' : 'openPopup'
            };
            this.popup = null;
        }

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
            this.content = '<div class="FaqContentView">' + content + '</div>'

            const tmplData = {
                showDropdown: this.showDropdown,
                content: this.content
            }
            this.template('FaqView', tmplData).then((html) => {
                this.appendNodesToThisEl(this.parseHtmlString(html));
                this.initFaqControl();
            }, console.error.bind(console));
        }, console.warn.bind(console));
    }

    loadContent () {
        const contentRequest = (isDefault = false) => {
            const contentUrl = this.contentBaseUrl + '/' + (isDefault ? 'default' : app.config.type.toLowerCase()) + '.html';
            return fetch(contentUrl, {
                //mode: 'no-cors'
            });
        };

        return new Promise((resolve) => {
            contentRequest(false)
                .then((res) => {
                    if (res.ok) {
                        resolve(res.text());
                    } else {
                        contentRequest(true).then((res) => {
                            resolve(res.text());
                        });
                    }
                })
                .catch(function(err) {
                    contentRequest(true).then((res) => {
                        resolve(res.text());
                    });
                });
        });
    }

    initFaqControl () {
        if (this.showDropdown) {
            this.dropdown = new UiDropdown(this.el, {});
        }

        this.initMobileTool();
    }

    initMobileTool () {
        const tool = document.querySelector('.bct_faq_tool.hidden-desktop');
        if (tool) {
            tool.classList.remove('hiddenCustomizationTool');
            tool.addEventListener('click', this.openPopup.bind(this));
        }
    }

    openPopup (e) {
        e.preventDefault();

        if (this.content) {
            if (!this.popup) {
                this.popup = new UiPopup({
                    cssClass: 'faqPopup',
                    title: 'Frequently Asked Questions',
                    content: this.content
                });
            }

            this.popup.open(e);
        }
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }

        if (this.popup) {
            this.popup.close(null);
        }

        super.remove();
    }
}
