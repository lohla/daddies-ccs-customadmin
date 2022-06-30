'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import template from '/{{%VERSION%}}/html/templates/Controls/ClearButton/ClearButtonView.html';

export class ClearButtonView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_canvas_tools_wrap bct_clearButton';
        this.events = {
            'click' : 'openPopup'
        };
        this.popup = null;
        this.render();
        return this;
    }
    render () {
        this.template('ClearButtonView', app.config).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            const activeClassList = 'active';
            this.popup = new UiPopup({
                cssClass: 'clearPopup',
                title: 'Start from Scratch',
                content: 'Are you sure you want to clear the artboard?',
                buttons: [{
                    title: 'Cancel',
                    cssClass: 'bct_button btn_white_outline'
                }, {
                    title: 'Clear',
                    cssClass: 'bct_button btn_white',
                    callback: () => this.clearAll()
                }],
                onOpen: () => {
                    this.el.classList.add(activeClassList);
                },
                onClose: () => {
                    this.el.classList.remove(activeClassList);
                }
            });
        }, console.error.bind(console));
    }

    openPopup () {
        this.popup.open();
    }

    clearAll () {
        app.artboard.clearBackgroundColor();
        app.itemsCollection.clear();
        app.artboard.trigger('clear:all');
        this.popup.close();

        if (app.router.currentRoute !== app.router.ROUTE_PATH.MAIN) {
            app.main.navigateHome();
        }
    }
}
