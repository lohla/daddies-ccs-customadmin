'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { ConfirmPopupView } from '/{{%VERSION%}}/js/modules/Controls/Popup/ConfirmPopupView';
import template from '/{{%VERSION%}}/html/templates/ArtboardTabs/ArtboardTabsView.html';

export class ArtboardTabsView extends View {
    initialize (options) {
        this.tabs = options.tabs || [];
        this.importTemplate = template;
        this.className = 'bct_artboard_tabs_wrapper';
        this.activeClass = 'active';
        
        this.events = {
            'click .tab-item-clear-btn' : 'clearTab',
            'click .tab-item' : 'selectTab'
        };
        
        this.collection.on('refresh', this.refreshTabsView, this);
        
        this.render();
        
        return this;
    }
    
    render () {
        let viewModel = this.tabs.reduce((res, item) => {
            res[item.group] = [...res[item.group] || [], item];
            return res;
        }, {});

        this.template('ArtboardTabsView', { tabs: viewModel }).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.refreshTabsView();
        }, console.error.bind(console));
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
            const resultEl = elem.querySelector('div.tab-item-result');
            
            elem.classList.toggle(this.activeClass, active);
            
            if (active) {
                resultEl.innerHTML = 'Editing';
            } else {
                resultEl.innerHTML = itemRes ? ('<img src="' + model.get('preview') + '" alt="" />') : 'Add Artwork';
            }
            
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

        const popup = new ConfirmPopupView({
            data: {
                title: 'Clear "' + this.collection.activeTabModel.get('title') + '" work?',
                message: 'It will not be saved.',
                confirmBtn: 'Clear'
            }
        });
        popup.on('confirm', () => {
            const tabElem = target.parentElement.parentElement;
            this.collection.clearTab(tabElem.getAttribute('data-name'));
            this.refreshTabsView();
        });
        popup.on('close', () => {
            popup.remove();
        });
    }
    remove () {
        this.collection.off('refresh', this.refreshTabsView);
        super.remove();
    }
}