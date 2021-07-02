'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { FontSelectView } from './FontSelectView.js';
import template from '/{{%VERSION%}}/html/templates/FontSelectCollectionView.html';
export class FontSelectCollectionView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'FontSelectCollectionView';
        this.events = {
            'click .fontSelect' : 'changeActiveState'
        };
        this.render().then(() => {
            this.collection.on('add', this.addOne, this);
            this.collection.on('reset', this.render, this);
            this.collection.on('fontChange', this.changeCurrentFont, this);
        });
        this.globalListener = null;
        return this;
    }


    render () {

        return this.template('FontSelectCollectionView').then((html) => {

            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.collection.models.forEach(this.addOne, this);
        }, console.error.bind(console));
    }

    addOne (model) {
        let view = new FontSelectView({model : model});
        this.el.querySelector('.fontSelectExpandable').appendChild(view.el);
    }
    /*
    * TODO what is the expected behavior when nothing is present?
    * */
    checkVisibility () {
        let flag = !this.collection.models.size;
        this.el.classList.toggle('hiddenCustomizationTool', flag);
        return flag;
    }
    changeActiveState (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        target = target || e.target;
        while (target) {
            if (target.classList.contains('expandable')) {
                const flag = forceHide? false : !target.classList.contains('active');
                target.classList.toggle('active', flag);
                target = null;
                this.removeGlobalListener();

                if (flag) {
                    this.globalListener = this.changeActiveState.bind(this, e, target, true);
                    document.body.addEventListener('click', this.globalListener);
                }
            } else {
                target = target === this.el ? null : target.parentNode;
            }
        }
    }
    removeGlobalListener () {
        if ( this.globalListener ) {
            document.body.removeEventListener('click', this.globalListener);
            this.globalListener = null;
        }
    }
    changeCurrentFont (model) {
        const span = document.createElement('span');
        span.classList.add('expandable_label', 'current', 'fontSelector-' + model.get('className'));
        span.innerHTML = model.get('name');
        const node = this.el.querySelector('.current');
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

        super.remove();
    }
}