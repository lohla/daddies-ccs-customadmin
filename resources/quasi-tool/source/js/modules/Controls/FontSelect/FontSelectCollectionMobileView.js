'use strict';
import { FontSelectCollectionView } from './FontSelectCollectionView.js';
import { FontSelectView } from './FontSelectView.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/FontSelectCollectionMobileView.html';
export class FontSelectCollectionMobileView extends FontSelectCollectionView {
    initialize () {
        this.importTemplate = template;
        this.className = 'FontSelectCollectionMobileView bct_tool_content';
        this.events = {

        };
        this.render().then(() => {
            this.collection.on('add', this.addOne, this);
            this.collection.on('reset', this.render, this);
            this.collection.on('fontChange', this.changeCurrentFont, this);
        });
        return this;
    }

    render () {
        return this.template('FontSelectCollectionView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.collection.models.forEach(this.addOne, this);
            
            app.main.refreshBoardView();
        }, console.error.bind(console));
    }
    
    getSelectWrap () {
        return this.el.querySelector('.fontSelect');
    }

    addOne (model) {
        let view = new FontSelectView({model : model});
        this.getSelectWrap().appendChild(view.el);
    }
    
    changeCurrentFont (model, scrollToSelected) {
        const wrap = this.getSelectWrap();
        if (!wrap)
            return;
        
        const items = wrap.querySelectorAll('.fontSelectOption');
        const selectedItem = wrap.querySelector('.fontSelector-' + model.get('className'));
        const cssClass = 'current';
        
        items.forEach((item) => {
            if (item === selectedItem) {
                item.classList.add(cssClass);
            } else {
                item.classList.remove(cssClass);
            }
        });
        
        if (selectedItem && scrollToSelected) {
            wrap.scrollTop = Math.max(0, selectedItem.offsetTop - selectedItem.clientHeight);
        } else {
            wrap.scrollTop = 0;
        }
    }
    setCurrentByFontFamily (fontFamily) {
        const models = this.collection.models.filter((m) => m.get('fontFamily') === fontFamily);

        if (models.length) {
            this.changeCurrentFont(models[0], true);
        }
    }

    remove () {
        this.collection.off('add', this.addOne);
        this.collection.off('reset', this.render);
        this.collection.off('fontChange', this.changeCurrentFont);

        super.remove();
    }
}
