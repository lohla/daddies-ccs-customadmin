'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import uuid from "uuid";

export class AiCreationsCollection extends Collection {
    initialize (models, options = null) {
        this.models = models || [];
        this.storageKey = options.storageKey || '__ccs_ai_creations';
        this.expiration = 1*60*60*1000;   // 1 hour
        this.limit = options.limit || 3;

        this.current = null;

        this.populateFromStorage();
        return this;
    }

    /**
     * Retrieve list of AI Creations
     */
    populateFromStorage () {
        let storageData = [];
        try {
            storageData = JSON.parse(window.localStorage.getItem(this.storageKey) || '[]');
        } catch (e) {
            storageData = [];
        }

        storageData.forEach((item) => {
            this.add(new Model(item), { collection: this });
        });

        // update storage in case some creations are expired
        this.filterExpiredCreations();
    }

    /**
     * Remove expired AI Creations and update storage
     */
    filterExpiredCreations () {
        const items = this.getModelsArray();
        const toRemove = items.filter((item) => {
            return this.expiration && ((Date.now() - item.get('created')) >= this.expiration);
        });

        if (toRemove.length) {
            this.remove(toRemove);
            this.updateStorage();
        }
    }

    /**
     * Filter expired creations and convert to JSON-object
     * @return {Object}
     */
    getAvailableCreations () {
        this.filterExpiredCreations();
        const models = this.getModelsArray();

        return models.map((model) => model.attributes );
    }

    /**
     * Get AI Creation by UID
     * @param {String} uid
     * @return {Model|null}
     */
    getCreationByUid (uid) {
        this.filterExpiredCreations();
        return this.getModelsArray().find((item) => { return item.get('uid') === uid });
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
                uid: uuid(),
                path: img.url,
                title: img.title || ('AI Image ' + (count + 1) + '.' + (index + 1)),
            }
        });

        if (!images.length)
            return null;

        const newItem = new Model({
            uid: uuid(),
            description: data.description,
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
        return this.getAvailableCreations().length >= this.limit;
    }

    /**
     * Save AI Creations to the local storage
     */
    updateStorage () {
        const data = this.getAvailableCreations();
        window.localStorage.setItem(this.storageKey, JSON.stringify(data));
    }
}
