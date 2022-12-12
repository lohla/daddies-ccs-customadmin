'use strict';
import { Collection, Model } from '/{{%VERSION%}}/js/core/core.js';
import uuid from "uuid";

export class AiCreationsCollection extends Collection {
    initialize (models, options = null) {
        this.models = models || [];
        this.storageKey = options.storageKey || '__ccs_ai_creations';
        this.expiration = 1*24*60*60*1000;   // 1 day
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

        // update collection in case some creations are expired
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
        }
    }

    /**
     * Get AI Creations list as flat array
     * @return {Array}
     */
    getCreationsList () {
        const models = this.getModelsArray();
        return models.map((model) => model.attributes );
    }

    /**
     * Get AI Creation by UID
     * @param {String} uid
     * @return {Model|null}
     */
    getCreationByUid (uid) {
        return this.getModelsArray().find((item) => { return item.get('uid') === uid });
    }

    /**
     * Check AI Creations limit is exceeded
     * @return {Boolean}
     */
    isLimitExceeded () {
        return this.getCreationsList().length >= this.limit;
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
                path: img.path || null,
                src: img.b64_json ? ('data:image/png;base64,' + img.b64_json) : null,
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

        return newItem;
    }

    /**
     * Convert AI Creations to the JSON-object
     * @return {Object|null}
     */
    convertToJSON () {
        this.filterExpiredCreations();
        const items = this.getModelsArray().map((creation) => {
            return {
                uid: creation.get('uid'),
                description: creation.get('description'),
                created: creation.get('created'),
                images: creation.get('images')
            }
        });

        return items.length ? {
            storageKey: this.storageKey,
            items: items
        } : null;
    }
}
