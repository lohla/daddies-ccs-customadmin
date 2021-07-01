'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/ArtboardDirectionView.html';
export class ArtboardDirectionView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'ArtboardDirectionView bct_canvas_alignment hidden-mobile';
        this.parentElement = options.parentElement;
        this.events = {
            'click .bct_select' : 'toggleVisibility',
            'click .bct_select_extend > div.vertical' : 'changeToVertical',
            'click .bct_select_extend > div.horizontal' : 'changeToHorizontal'
        };
        this.alignment = options.direction;
        this.globalListener = void 0;
        this.render();
        return this;
    }
    render () {
        this.template('ArtboardDirectionView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.updateElement(this.alignment);
        }, console.error.bind(console));
    }
    toggleVisibility (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        
        let flag = forceHide ? false : !target.classList.contains('active');
        target.classList.toggle('active', flag);
        
        if (this.globalListener) {
            document.body.removeEventListener('click', this.globalListener);
            this.globalListener = void 0;
        }

        if (flag) {
            this.globalListener = this.toggleVisibility.bind(this, e, target, true);
            document.body.addEventListener('click', this.globalListener);
        }
    }
    changeToVertical () {
        this.changeDirection(this.vertical.bind(this));
    }
    changeToHorizontal () {
        this.changeDirection(this.horizontal.bind(this));
    }
    changeDirection (directionFunc) {
        const alignment = directionFunc();
        if (alignment) {
            app.artboard.setDirection(this.alignment);
            this.updateElement(this.alignment);
        }
    }
    updateElement (alignment) {
        this.el.querySelectorAll('.bct_select_extend > div').forEach((item) => {
            item.classList.toggle('selected', item.getAttribute('data-value') === alignment);
        });
        
        const el = this.el.querySelector('.bct_select_icon');
        if (el) {
            el.setAttribute('title', alignment);
        }
        this.updateMainCssClass(alignment);
    }
    updateMainCssClass (alignment) {
        this.parentElement.classList.remove(app.enums.DIRECTION.HORIZONTAL, app.enums.DIRECTION.HORIZONTAL);
        this.parentElement.classList.add(alignment);
    }
    vertical () {
        if (this.alignment !== app.enums.DIRECTION.VERTICAL) {
            this.alignment = app.enums.DIRECTION.VERTICAL;
            return this.alignment;
        }
    }
    horizontal () {
        if (this.alignment !== app.enums.DIRECTION.HORIZONTAL) {
            this.alignment = app.enums.DIRECTION.HORIZONTAL;
            return this.alignment;
        }
    }
}
