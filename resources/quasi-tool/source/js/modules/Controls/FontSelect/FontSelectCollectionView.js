'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { FontSelectView } from './FontSelectView.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import template from '/{{%VERSION%}}/html/templates/Controls/FontSelect/FontSelectCollectionView.html';

export class FontSelectCollectionView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'FontSelectCollectionView';
        this.render().then(() => {
            this.collection.on('add', this.addOne, this);
            this.collection.on('reset', this.render, this);
            this.collection.on('fontChange', this.changeCurrentFont, this);
        });
        this.fontDropdown = null;
        return this;
    }


    render () {
        return this.template('FontSelectCollectionView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.collection.models.forEach(this.addOne, this);

            this.initFontSelectDropdown();
        }, console.error.bind(console));
    }

    addOne (model) {
        let view = new FontSelectView({model : model});
        this.el.querySelector('.fontsList').appendChild(view.el);
    }

    initFontSelectDropdown () {
        this.fontDropdown = new UiDropdown(this.el, {
            options: '.font-option',
            closeOnSelectOption: true
        });
    }
    /*
    * TODO what is the expected behavior when nothing is present?
    * */
    checkVisibility () {
        let flag = !this.collection.models.size;
        this.el.classList.toggle('hiddenCustomizationTool', flag);
        return flag;
    }

    changeCurrentFont (model) {
        const span = document.createElement('span');
        span.classList.add('font-value', 'font-type-' + model.get('className'));
        span.innerHTML = model.get('name');
        const node = this.el.querySelector('.font-value');
        node.parentNode.replaceChild(span, node);
    }

    setCurrentByFontFamily (fontFamily) {
        const models = this.collection.models.filter((m) => { return m.get('fontFamily') === fontFamily });
        if (models.length) {
            this.changeCurrentFont(models[0]);
        }
    }

    remove () {
        this.collection.off('add', this.addOne);
        this.collection.off('reset', this.render);
        this.collection.off('fontChange', this.changeCurrentFont);
        if (this.fontDropdown) {
            this.fontDropdown.destroy();
        }

        super.remove();
    }
}
