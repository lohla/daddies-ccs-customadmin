'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/FaqContentView.html';
import { app } from '/{{%VERSION%}}/js/app.js';

export class FaqContentView extends View {
    initialize (options) {
        this.content = options.content || '';
        this.importTemplate = template;
        this.className = 'FaqExtendView faq_extend';
        this.events = {
            'click' : 'silentClick'
        };
        this.render();
        return this;
    }
    render () {
        this.template('FaqContentView', { content: this.content }).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.setSectionsEvents(this.el);
        }, console.error.bind(console));
    }
    toggleHidden (flag) {
        this.el.classList.toggle('hiddenCustomizationTool', flag);
    }
    
    setSectionsEvents (parent) {
        parent.querySelectorAll('.toggle').forEach(item => {
            item.addEventListener('click', this.toggleSection.bind(parent));
        });
    }
    
    toggleSection (e) {
        const activeClass = 'active';
        const isOpened = e.target.classList.contains(activeClass);
        
        this.querySelectorAll('.toggle.' + activeClass).forEach((el) => {
            el.classList.remove(activeClass);
        });
        if (!isOpened) {
            e.target.classList.add(activeClass);
        }
    }

    silentClick (e) {
        e.preventDefault();
        e.stopPropagation();
    }
}
