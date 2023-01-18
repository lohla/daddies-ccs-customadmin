'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { LayersView } from '/{{%VERSION%}}/js/modules/Controls/Layers/LayersView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Layers/LayersCollectionView.html';

export class LayersCollectionView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'LayersView bct_canvas_tool bct_canvas_layers';
        this.views = [];
        this.dropdown = null;

        this.render().then(() => {
            //this.collection.on('add', this.addOne, this);
            this.collection.on('items:rendered', this.render, this);
            this.collection.on('reset', this.render, this);
            this.collection.on('update', this.updateCount, this);
        });
        return this;
    }

    render () {
        return this.template('LayersCollectionView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.updateCount();

            this.initDropdown();
        }, console.error.bind(console));
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {
            onOpen: () => {
                this.collection.models.forEach(this.appendOne, this);
                this.updateCount();
            },
            onClose: () => {
                this.removeViews();
            }
        });
    }

    updateCount () {
        this.el.querySelector('.icon-layers').setAttribute('data-count', (this.collection.models || []).length);
    }

    appendOne (model) {
        let view = new LayersView({model : model});
        this.el.querySelector('.layersList').appendChild(view.el);
        this.views.unshift(view);
        this.updateCount();
    }
    addOne (model) {
        let view = new LayersView({model : model});
        this.el.querySelector('.layersList').prepend(view.el);
        this.views.push(view);
        this.updateCount();
    }
    /*
    * TODO what is the expected behavior when nothing is present?
    * */
    checkVisibility () {
        let flag = !this.collection.models.size;
        this.el.classList.toggle('hiddenCustomizationTool', flag);
        return flag;
    }

    removeViews () {
        this.views.forEach((view) => {
            view.remove();
        });
        this.views = [];
        this.updateCount();
    }

    remove () {
        this.removeViews();
        this.collection.off('add', this.addOne);
        this.collection.off('reset', this.render);
        if (this.dropdown) {
            this.dropdown.destroy();
        }

        super.remove();
    }
}
