'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/ArtificialIntelligence/AiCreationsView.html';

export class AiCreationsView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'aiCreationsView bct_canvas_tool bct_canvas_creations';

        this.collection = options.collection;
        this.items = this.collection.getAvailableCreations();
        this.mobile = options.mobile;

        this.events = {
            'click .aiCreationItem': 'onCreationClick',
            'click .bct_done': 'navigateHome'
        };

        this.render();
        return this;
    }

    render () {
        if (!this.items.length)
            return null;

        const data = {
            title: 'Your DALL·E Creations (' + this.items.length + '/' + this.collection.limit + ')',
            items: this.items,
            mobile: this.mobile
        };
        return this.template('AiCreationsView', data).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            if (this.mobile) {
                app.sidebarHeaderView.title = data.title;
            }
        }, console.error.bind(console));
    }

    /**
     * Get creation by ID
     * @param {String} name
     * @return {Object|null}
     */
    getCreationById (id) {
        return this.items.find((item) => { return item.id === id });
    }

    /**
     * Creation click handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    onCreationClick (e, target) {
        e.preventDefault();
debugger;
        let uid = target.dataset.uid;
        // TODO: navigate creation images
        //this.selectCreation(name);
    }

    /**
     * Navigate to the main screen
     */
    navigateHome () {
        app.main.navigateHome();
    }
}
