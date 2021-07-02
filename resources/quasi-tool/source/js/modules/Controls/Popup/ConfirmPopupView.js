'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/ConfirmPopupView.html';

export class ConfirmPopupView extends View {
    initialize (options) {
        this.container = options.container || app.main.el.querySelector('.CustomizationTool');
        this.data = Object.assign({
            title: 'Are you sure?',
            message: '',
            confirmBtn: 'Confirm',
            cancelBtn: 'Cancel'
        }, options.data || {});

        this.importTemplate = template;
        this.className = 'CustomizationTool_popup';
        this.events = {
            'click' : 'close',
            'click .popup_cancel' : 'cancel',
            'click .popup_confirm' : 'confirm'
        };
        this.render();
        return this;
    }
    render () {
        if (!this.el.parentNode) {
            this.container.appendChild(this.el);
        }
        this.template('ConfirmPopupView', this.data).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    show (el) {
        const node = this.el.find('.popupContainer');
        this.cleanNode(node);
        node.appendChild(el);
    }
    cancel () {
        this.trigger('cancel');
        this.close();
    }
    confirm () {
        this.trigger('confirm');
        this.close();
    }
    close (e) {
        if(!e || e.target === this.el) {
            this.cleanNode(this.el.querySelector('.popupContainer'));
            this.trigger('close');
            this.el.classList.remove('active');
        }
    }
    remove () {
        if (this.el.parentNode) {
            this.el.remove();
        }
        super.remove();
    }
}
