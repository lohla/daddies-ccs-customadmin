'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import uuid from "uuid";

export class ArtboardTabsCollection extends Collection {
    initialize (models, options) {
        this.models = models || [];
        this.Model = Model;

        this.populateFromData(options.tabs, options.items || []);

        this.activeTabModel = null;
        this.setActiveTab(this.at(0));

        app.artboard.on('clear:all', this.clearAllTabs, this);

        return this;
    }

    populateFromData (tabs, savedData) {
        tabs.forEach((tab) => {
            this.add(new Model({
                name: tab.name,
                title: tab.fullTitle,
                group: tab.group,
                preview: tab.preview || null,
                savedData: savedData[tab.name],
                active: false
            }, {
                collection : this
            }));
        });
    }

    changeActiveTab (activeName) {
        if (this.activeTabModel && this.activeTabModel.get('name') === activeName)
            return;

        const newActive = this.findModelByName(activeName);
        if (!newActive)
            return;

        app.main.toggleOverlay(true);

        // Save current tab json & preview
        if (this.activeTabModel) {
            this.saveActiveTabData();
            this.activeTabModel.set('active', false);
        }

        // set new tab active
        this.setActiveTab(newActive);

        if (app.router.currentRoute !== app.router.ROUTE_PATH.MAIN) {
            app.main.navigateHome();
        }

        app.main.toggleOverlay(false);
    }

    saveActiveTabData () {
        const tabData = app.itemsCollection.convertToJSON();
        const tabPreview = app.artboard.convertToPreview({ width: 200, height: 200 });
        const tabImage = app.artboard.convertToImage();
        this.activeTabModel.set('savedData', {
            items: tabData,
            image: {
                src: tabImage,
                name: uuid() + '.png'
            }
        });
        this.activeTabModel.set('preview', tabPreview);
    }

    setActiveTab (tabModel) {
        // clear artboard
        app.itemsCollection.clear();

        // refresh artboard view based on new tab
        this.activeTabModel = tabModel;
        app.artboard.refreshArtboardFrontBack();

        // restore new tab data
        const newData = tabModel.get('savedData');
        if (newData && newData.items && (newData.items || []).length) {
            app.itemsCollection.restoreSavedData(newData.items);
        }

        // set new tab active
        tabModel.set('active', true);
    }

    clearTab (tabName) {
        const model = this.findModelByName(tabName);
        if (!model)
            return;

        model.set('savedData', null);
        model.set('preview', null);

        if (this.activeTabModel.get('name') === model.get('name')) {
            app.itemsCollection.clear();
        }

        if (app.router.currentRoute !== app.router.ROUTE_PATH.MAIN) {
            app.main.navigateHome();
        }
    }

    clearAllTabs () {
        const models = this.getModelsArray();
        models.forEach((model) => {
            model.set('savedData', null);
            model.set('preview', null);
        });

        this.changeActiveTab(models[0].get('name'));
        this.trigger('refresh');

        if (app.router.currentRoute !== app.router.ROUTE_PATH.MAIN) {
            app.main.navigateHome();
        }
    }

    findModelByName (name) {
        return this.getModelsArray().find(x => x.get('name') === name);
    }

    convertToJSON () {
        this.saveActiveTabData();

        const models = this.getModelsArray();
        let result = [];

        models.forEach((model) => {
            const savedData = model.get('savedData');
            if (!savedData || !(savedData.items || []).length)
                return null;

            result.push({
                tab: {
                    name: model.get('name'),
                    title: model.get('title')
                },
                image: savedData.image,
                model: {
                    items: savedData.items
                }
            })
        });

        return result;
    }

    destroy () {
        app.artboard.off('clear:all', this.clearAllTabs);
        super.destroy();
    }
}
