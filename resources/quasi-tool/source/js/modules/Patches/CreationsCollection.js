'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import {app} from "/{{%VERSION%}}/js/app";

export class CreationsCollection extends Collection {
    initialize (models, options) {
        this.models = models || [];
        this.current = null;

        this.populateFromData(options.items || []);
        return this;
    }

    /**
     * Retrieve list of creations
     * @param {Array<Object>} items
     */
    populateFromData (items) {
        items.sort((a, b) => { return (a.order < b.order) ? 1 : -1; })
            .forEach((item) => {
                this.addCreation(item);
            });
    }

    /**
     * Mark creation as currently edited (used when switching artboard type)
     * @param {Object|null} creation
     */
    setCurrent (creation) {
        const model = creation ?
            this.getModelsArray().find((m) => { return m.get('name') === creation.name; }) :
            null;
        this.current = model;
    }

    /**
     * Add new creations to the collection
     * @param {Object} data
     */
    addCreation (data) {
        return this.add(new Model({
            type: data.type,
            name: data.name,
            title: data.title,
            image: data.image,
            order: data.order,
            data: data.data
        }, {
            collection : this
        }));
    }

    /**
     * Create/update creations based on current artboard
     * @param {String} type
     */
    setCreationFromArtboard (type) {
        const artboardData = app.artboard.convertToJSON();
        let result = null;

        if (this.current) {
            this.current.set('image', {
                path: null,
                src: artboardData.images[0].src
            });
            this.current.set('data', {
                shape: app.main.getActiveTabName(),
                background: artboardData.background,
                items: artboardData.items
            });

            // update tmpSavedData before restoring product page
            if (app.tmpSavedData && app.tmpSavedData.models) {
                for (let key in app.tmpSavedData.models) {
                    const savedItems = app.tmpSavedData.models[key].items || [];
                    savedItems.forEach((item) => {
                        if (item.name === this.current.get('name')) {
                            item.image = this.current.get('image');
                            item.data = this.current.get('data');
                        }
                    });
                }
            }

            result = this.current;
        } else {
            const patchNum = this.getModelsArray().length + 1;
            result = this.addCreation({
                type: type || app.enums.TOOL_TYPE.CUSTOM_PATCH,
                name: 'patch-' + Date.now(),
                title: 'Your Patch ' + patchNum,
                image: {
                    path: null,
                    src: artboardData.images[0].src
                },
                order: patchNum - 1,
                data: {
                    background: artboardData.background,
                    shape: app.main.getActiveTabName(),
                    items: artboardData.items
                }
            });
        }

        return result;
    }

    /**
     * Converts creation model to JSON-object
     * @return {Object}
     */
    convertToJSON () {
        const models = this.getModelsArray();
        return models.map((model) => model.attributes );
    }
}
