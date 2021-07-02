'use strict';
import { ArtboardDirectionView } from './ArtboardDirectionView.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/ArtboardDirectionMobileView.html';
export class ArtboardDirectionMobileView extends ArtboardDirectionView {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'ArtboardDirectionMobileView bct_tool_wrap hidden-desktop';
        this.parentElement = options.parentElement;
        this.events = {
            'click .vertical' : 'changeToVertical',
            'click .horizontal' : 'changeToHorizontal',
            'click .weirdSubMenuDone' : 'back'
        };
        this.alignment = options.direction;
        this.globalListener = void 0;
        this.render();
        return this;
    }
    render () {
        this.template('ArtboardDirectionMobileView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.updateElement(this.alignment);
        }, console.error.bind(console));
    }
    
    updateElement (alignment) {
        this.el.querySelectorAll('.artboardOptions > div').forEach((item) => {
            item.classList.toggle('selected', item.getAttribute('data-value') === alignment);
        });
        this.updateMainCssClass(alignment);
    }
    
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }

}