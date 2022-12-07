'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import uuid from "uuid";

export class AiCreationsCollection extends Collection {
    initialize (models, options = null) {
        this.models = models || [];
        this.storageKey = options.storageKey || '__ccs_ai_creations';
        this.expiration = options.expiration || 1*24*60*60*100;
        this.limit = options.limit || 3;

        this.populateFromStorage();
        return this;
    }

    /**
     * Retrieve list of AI Creations
     */
    populateFromStorage () {
        const storageData = this.getFromStorage();

        storageData.forEach((item) => {
            this.add(new Model(item), { collection: this });
        });

        // update storage in case some creations are expired
        this.updateStorage();
    }

    /**
     * Get AI Creations from the local storage
     */
    getFromStorage () {
        const storageData = JSON.parse(window.localStorage.getItem(this.storageKey) || '[]');
        return storageData.filter((item) => {
            return !this.expiration || ((Date.now() - item.created) < this.expiration);
        });
    }

    /**
     * Add new AI Creation to the collection
     * @param {Object} data
     * @return {Model|null}
     */
    addCreation (data) {
        const count = this.getModelsArray().length;
        const images = (data.images || []).map((img, index) => {
            return {
                id: uuid(),
                path: img.url,
                title: img.title || ('AI Image ' + (count + 1) + '.' + (index + 1)),
            }
        });

        if (!images.length)
            return null;

        const newItem = new Model({
            id: uuid(),
            title: data.title,
            created: data.created || Date.now(),
            images: images
        }, {
            collection: this
        });

        this.add(newItem);
        this.updateStorage();

        return newItem;
    }

    /**
     * Check AI Creations limit is exceeded
     * @return {Boolean}
     */
    isLimitExceeded () {
        return this.getModelsArray().length >= this.limit;
    }

    /**
     * Converts creation model to JSON-object
     * @return {Object}
     */
    convertToJSON () {
        const models = this.getModelsArray();
        return models.map((model) => model.attributes );
    }

    /**
     * Save AI Creations to the local storage
     */
    updateStorage () {
        const data = this.convertToJSON();
        window.localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
}
