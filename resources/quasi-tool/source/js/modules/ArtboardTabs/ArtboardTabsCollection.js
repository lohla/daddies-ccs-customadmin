'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';

export class ArtboardTabsCollection extends Collection {
    initialize (models, options) {
        this.tabs = options.tabs || [];
        this.models = models || [];
        this.Model = Model;

        this.populateFromData(options.items || []);

        this.activeTabModel = null;
        this.setActiveTab(this.at(0));

        app.artboard.on('clear:all', this.clearAllTabs, this);

        return this;
    }

    populateFromData (savedData) {
        this.tabs.forEach((tab) => {
            this.add(new Model({
                name: tab.name,
                title: tab.fullTitle,
                savedData: savedData[tab.name],
                active: false
            }, {
                collection : this
            }));
        });
    }

    restoreSavedData (savedData) {
        const models = this.getModelsArray();
        models.forEach((model) => {
            const modelData = savedData ? savedData[model.get('name')] : null;
            model.set('savedData', modelData || null);
        });
    }

    changeActiveTab (activeName) {
        if (this.activeTabModel && this.activeTabModel.get('name') === activeName)
            return;

        const newActive = this.findModelByName(activeName);
        if (!newActive)
            return;

        app.main.toggleOverlay(true);

        // Save current tab json & image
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
        const data = app.artboard.convertToJSON();
        this.activeTabModel.set('savedData', data);
    }

    setActiveTab (tabModel) {
        const newData = tabModel.get('savedData');

        app.artboard.changeArtboardScreenView(() => {
            this.activeTabModel = tabModel;
        }, newData);

        // set new tab active
        tabModel.set('active', true);
    }

    clearTab (tabName) {
        const model = this.findModelByName(tabName);
        if (!model)
            return;

        model.set('savedData', null);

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
                images: savedData.images,
                model: {
                    items: savedData.items
                }
            });
        });

        return result;
    }

    destroy () {
        app.artboard.off('clear:all', this.clearAllTabs);
        super.destroy();
    }
}
