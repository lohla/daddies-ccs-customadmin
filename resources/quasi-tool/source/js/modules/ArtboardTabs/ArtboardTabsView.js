'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { UiCarousel } from '/{{%VERSION%}}/js/ui/carousel';
import template from '/{{%VERSION%}}/html/templates/ArtboardTabs/ArtboardTabsView.html';

export class ArtboardTabsView extends View {
    initialize (options) {
        this.tabs = options.tabs || [];
        this.importTemplate = template;
        this.className = 'bct_artboard_tabs';
        this.activeClass = 'active';

        this.events = {
            'click .tab-item-clear-btn' : 'clearTab',
            'click .tab-item' : 'selectTab'
        };

        this.collection.on('refresh', this.refreshTabsView, this);

        this.popup = null;
        this.render();

        return this;
    }

    render () {
        this.template('ArtboardTabsView', { tabs: this.tabs }).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.refreshTabsView();

            this.initTabsCarousel();
        }, console.error.bind(console));
    }

    initTabsCarousel () {
        const tabElems = this.el.querySelectorAll('.tab-item');
        this.carousel = new UiCarousel(this.el, {
            slides: tabElems,
            prevButton: '.tab-prev-btn',
            nextButton: '.tab-next-btn',
            onChanged: (slideElem) => {
                this.collection.changeActiveTab(slideElem.getAttribute('data-name'));
                this.refreshTabsView();
            }
        });

        // set `min-width` for desktop view (depends on tabs title)
        const minWidth = ('Editing: ' + this.tabs[0].title + ' Clear').length;
        this.el.querySelector('.tabs-section').style.minWidth = minWidth + 'ex';
    }

    refreshTabsView () {
        const models = this.collection.getModelsArray();

        // unselect all tabs
        this.el.querySelectorAll('.tab-item').forEach((elem) => {
            elem.classList.remove(this.activeClass)
        });

        models.forEach((model) => {
            const elem = this.el.querySelector('div.tab-item-' + model.get('name'));
            if (!elem)
                return;

            const active = model.get('active');
            const itemRes = ((model.get('savedData') || {}).items || []).length;

            elem.classList.toggle(this.activeClass, active);
            elem.querySelector('a.tab-item-clear-btn').classList.toggle('hiddenCustomizationTool', !itemRes);
        });
    }

    selectTab (e, target) {
        e.preventDefault();
        if (e.target.tagName.toLocaleLowerCase() === 'a' && e.target.classList.contains('tab-item-clear-btn'))
            return;

        this.collection.changeActiveTab(target.getAttribute('data-name'));
        this.refreshTabsView();
    }

    clearTab (e, target) {
        e.preventDefault();
        e.stopPropagation();

        const title = 'Clear "' + this.collection.activeTabModel.get('title') + '" work?';
        if (this.popup) {
            this.popup.title = title;
        } else {
            this.popup = new UiPopup({
                cssClass: 'clearTabPopup',
                title: title,
                content: 'It will not be saved.',
                buttons: [{
                    title: 'Cancel',
                    cssClass: 'bct_button btn_white_outline'
                }, {
                    title: 'Clear',
                    cssClass: 'bct_button btn_white',
                    callback: () => {
                        const tabName = this.collection.activeTabModel.get('name');
                        this.collection.clearTab(tabName);
                        this.refreshTabsView();
                        this.popup.close();
                    }
                }]
            });
        }
        this.popup.open();
    }
    remove () {
        this.collection.off('refresh', this.refreshTabsView);
        super.remove();
    }
}
