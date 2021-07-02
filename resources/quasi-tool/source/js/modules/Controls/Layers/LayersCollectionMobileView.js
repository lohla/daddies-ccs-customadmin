'use strict';
import { LayersCollectionView } from './LayersCollectionView.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/LayersCollectionMobileView.html';

export class LayersCollectionMobileView extends LayersCollectionView {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_layers bct_layers_mobile bct_tool_wrap';
        this.views = [];

        this.render().then(() => {
            this.collection.on('add', this.addOne, this);
            this.collection.on('reset', this.render, this);
        });
        this.events = {
            'click .weirdSubMenuDone' : 'back'
        };
        return this;
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}