'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { FaqGuidelineContentView } from './FaqGuidelineContentView.js';
import template from '/{{%VERSION%}}/html/templates/FaqGuidelineView.html';

export class FaqGuidelineView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'GuidelineFaqView bct_canvas_tool';
        this.events = {
            'click' : 'toggleVisibility'
        };
        this.contentView = new FaqGuidelineContentView();
        this.globalListener = void 0;
        this.render();
        return this;
    }
    render () {
        this.template('FaqGuidelineView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            const node = this.el.querySelector('.GuidelineFaqExtendView');

            node.parentNode.replaceChild(this.contentView.el, node);
        }, console.error.bind(console));
    }
    
    toggleVisibility (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        
        if (app.main.isMobile()) {
            app.main.openPopup(this.contentView.el.cloneNode(true));
        } else {
            let flag = forceHide ? false : !target.classList.contains('active');
            target.classList.toggle('active', flag);
            this.contentView.toggleHidden(!flag);
            
            if (this.globalListener) {
                document.body.removeEventListener('click', this.globalListener);
                this.globalListener = void 0;
            }
    
            if (flag) {
                this.globalListener = this.toggleVisibility.bind(this, e, target, true);
                document.body.addEventListener('click', this.globalListener);
            }
        }
    }

}