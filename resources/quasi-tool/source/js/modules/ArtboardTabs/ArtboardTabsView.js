'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup';
import { UiCarousel } from '/{{%VERSION%}}/js/ui/carousel';
import template from '/{{%VERSION%}}/html/templates/ArtboardTabs/ArtboardTabsView.html';

export class ArtboardTabsView extends View {
    initialize (options) {
        this.tabs = options.tabs || [];
        this.importTemplate = template;
        this.className = options.className || 'bct_artboard_tabs_wrapper';
        this.activeClass = 'active';

        this.tabsCarousel = !!options.tabsCarousel;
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
            this.afterTabsRender();
        }, console.error.bind(console));
    }

    /**
     * Init Tabs UI (simple list or mobile-slides)
     */
    afterTabsRender () {
        this.refreshTabsView();

        if (this.tabsCarousel) {
            this.initTabsCarousel();
        }
    }

    /**
     * Update Tabs UI based on currently active tab
     */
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
            const resultEl = elem.querySelector('div.tab-item-result');

            elem.classList.toggle(this.activeClass, active);

            if (active) {
                resultEl.innerHTML = 'Editing';
            } else {
                resultEl.innerHTML = itemRes ? 'Edit' : 'Add Artwork';
            }

            //elem.querySelector('a.tab-item-clear-btn').classList.toggle('hiddenCustomizationTool', !itemRes);
        });
    }

    /**
     * Init Tabs slider (mobile view)
     */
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
        })
    }

    /**
     * Select Tab event-handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    selectTab (e, target) {
        e.preventDefault();
        if (e.target.tagName.toLocaleLowerCase() === 'a' && e.target.classList.contains('tab-item-clear-btn'))
            return;

        this.collection.changeActiveTab(target.getAttribute('data-name'));
        this.refreshTabsView();
    }

    /**
     * Clear Tab event-handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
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
