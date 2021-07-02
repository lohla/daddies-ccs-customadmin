'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { ConfirmPopupView } from '/{{%VERSION%}}/js/modules/Controls/Popup/ConfirmPopupView';
import template from '/{{%VERSION%}}/html/templates/SidebarControlsView.html';

export class SidebarControlsView extends View {
    initialize () {
        this.importTemplate = template;
        this.busy = false;
        this.className = 'bct_sidebar_footer_controls CanvasSidebarControlsView';
        this.events = {
            'click .exportResult' : 'exportResult',
            'click .clearImages' : 'clearAll',
            'click .bct_close-btn' : 'closeTool'
        };
        this.render();
        return this;
    }
    render () {
        this.template('CanvasSidebarControlsView', app.config).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            app.main.refreshBoardView();
        }, console.error.bind(console));
    }
    exportResult () {
        if (!this.busy) {
            app.itemsCollection.removeTransformers();
            app.main.exportResult();
        }
    }
    clearAll () {
        const popup = new ConfirmPopupView({
            data: {
                title: 'Clear your work?',
                message: 'It will not be saved.',
                confirmBtn: 'Clear'
            }
        });
        popup.on('confirm', () => {
            app.artboard.clearBackgroundColor();
            app.itemsCollection.clear();
            app.artboard.trigger('clear:all');
            popup.remove();

            if (app.router.currentRoute !== app.router.ROUTE_PATH.MAIN) {
                app.main.navigateHome();
            }
        });
        popup.on('close', () => {
            popup.remove();
        });
    }

    /**
     * Close tool
     */
    closeTool() {
        const popup = new ConfirmPopupView({
            data: {
                title: 'Close this popup?',
                message: 'Your recent changes will will not be saved.',
                confirmBtn: 'Close'
            }
        });
        popup.on('confirm', () => {
            app.itemsCollection.removeTransformers();
            app.main.closeTool(this);
        });
        popup.on('close', () => {
            popup.remove();
        });
    }
}
