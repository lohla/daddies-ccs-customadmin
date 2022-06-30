'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import template from '/{{%VERSION%}}/html/templates/Sidebar/SidebarControlsView.html';

export class SidebarControlsView extends View {
    initialize () {
        this.importTemplate = template;
        this.busy = false;
        this.className = 'bct_sidebar_footer_controls CanvasSidebarControlsView';
        this.events = {
            'click .exportResult' : 'exportResult',
            'click .bct_close-btn' : 'openPopup'
        };
        this.popup = null;
        this.render();
        return this;
    }
    render () {
        this.template('CanvasSidebarControlsView', app.config).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.popup = new UiPopup({
                cssClass: 'closePopup',
                title: 'Close this popup?',
                content: 'Your recent changes will will not be saved.',
                buttons: [{
                    title: 'Cancel',
                    cssClass: 'bct_button btn_white_outline'
                }, {
                    title: 'Close',
                    cssClass: 'bct_button btn_white',
                    callback: () => this.closeTool()
                }]
            });
            app.main.refreshBoardView();
        }, console.error.bind(console));
    }

    /**
     * Export result on Done
     */
    exportResult () {
        if (!this.busy) {
            app.itemsCollection.removeTransformers();
            app.main.exportResult();
        }
    }

    openPopup () {
        this.popup.open();
    }

    /**
     * Close tool
     */
    closeTool() {
        app.itemsCollection.removeTransformers();
        app.main.closeTool(this);
        this.popup.close();
    }
}
