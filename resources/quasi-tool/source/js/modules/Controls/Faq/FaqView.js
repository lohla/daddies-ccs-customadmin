'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { FaqContentView } from './FaqContentView.js';
import template from '/{{%VERSION%}}/html/templates/FaqView.html';

export class FaqView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'FaqView bct_canvas_tool';
        this.events = {
            'click' : 'toggleVisibility'
        };

        this.contentBaseUrl = options.contentBaseUrl || '';
        this.globalListener = void 0;
        this.render();
        return this;
    }
    render () {
        this.loadContent().then((content) => {
            if (!content) {
                console.warn('FAQ Content was not found or empty');
                return;
            }

            this.contentView = new FaqContentView({
                content: content
            });

            this.template('FaqView').then((html) => {
                this.appendNodesToThisEl(this.parseHtmlString(html));
                let node = this.el.querySelector('.FaqExtendView');
                node.parentNode.replaceChild(this.contentView.el, node);
                this.initMobileEvents();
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
    initMobileEvents () {
        document.querySelector('.bct_faq_tool.hidden-desktop').addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const contentCopy = this.contentView.el.cloneNode(true);
            this.contentView.setSectionsEvents(contentCopy);
            app.main.openPopup(contentCopy);
        }.bind(this));
    }
    toggleVisibility (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        let flag = forceHide ? false : !target.classList.contains('active');
        target.classList.toggle('active', flag);
        //this.faqExtendView.toggleHidden(!flag);

        if ( this.globalListener ) {
            document.body.removeEventListener('click', this.globalListener);
            this.globalListener = void 0;
        }

        if (flag) {
            this.globalListener = this.toggleVisibility.bind(this, e, target, true);
            document.body.addEventListener('click', this.globalListener);
        }
    }
}
