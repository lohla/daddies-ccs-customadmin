'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { LayersView } from '/{{%VERSION%}}/js/modules/Controls/Layers/LayersView.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/LayersCollectionView.html';

export class LayersCollectionView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_layers hidden-mobile';
        this.events = {
            'click .layersExpandable' : 'changeActiveState'
        };
        this.views = [];
        this.render().then(() => {
            this.collection.on('add', this.addOne, this);
            this.collection.on('reset', this.render, this);
        });
        return this;
    }

    render () {
        return this.template('LayersCollectionView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.collection.models.forEach(this.appendOne, this);
        }, console.error.bind(console));
    }
    appendOne (model) {
        let view = new LayersView({model : model});
        this.el.querySelector('.layersList').appendChild(view.el);
        this.views.unshift(view);
    }
    addOne (model) {
        let view = new LayersView({model : model});
        this.el.querySelector('.layersList').prepend(view.el);
        this.views.push(view);
    }
    /*
    * TODO what is the expected behavior when nothing is present?
    * */
    checkVisibility () {
        let flag = !this.collection.models.size;
        this.el.classList.toggle('hiddenCustomizationTool', flag);
        return flag;
    }
    changeActiveState (e) {
        const flagTarget = this.el.querySelector('.layersExpandable');
        const expandedTarget = this.el.querySelector('.layersList');
        let flag = !flagTarget.classList.contains('active');
        flagTarget.classList.toggle('active', flag);
        expandedTarget.classList.toggle('hiddenCustomizationTool', !flag);
    }
    
    removeViews () {
        this.views.forEach((view) => {
            view.remove();
        });
        this.views = [];
    }
    remove () {
        this.removeViews();
        this.collection.off('add', this.addOne);
        this.collection.off('reset', this.render);

        super.remove();
    }
}