'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { ImageModel } from '/{{%VERSION%}}/js/modules/AddImage/ImageModel';

export class AiImageModel extends ImageModel {
    initialize(options) {
        super.initialize(Object.assign(options, {
            type: app.enums.TOOL_TYPE.AI_IMAGE,
            draggable: true,
            transformer: {
                enabled: true,
                config: {
                    rotateEnabled: true,
                    resizeEnabled: true,
                    removeEnabled: true
                }
            },
            navigateAfterInit: options.navigateAfterInit || false
        }));

        return this;
    }

    /**
     * Navigate to AI Images screen
     */
    editElement () {
        if (!this.get('isSelected')) {
            this.selectElement();
        }

        const creation = app.aiCollection.getCreationByUid(this.get('creationUid'));
        if (!creation)
            return;

        if (app.aiCollection.current && app.aiCollection.current === creation.get('uid')) {
            app.aiCollection.trigger('aiImage:select', this.get('uid'), this);
        } else {
            app.router.navigate(app.router.ROUTE_PATH.AI_IMAGES, { silent: false }, creation, this.get('uid'));
        }
    }

    /**
     * Populate model based on JSON-object
     * @param {Object} config
     */
    updateFromJSON (config) {
        this.set('uid', config.uid || '');
        this.set('creationUid', config.creationUid || '');
        super.updateFromJSON(config);
    }

    /**
     * Callback fired after element is deleted
     */
    onDeleteElement() {
        // do not navigate to the 'Home' from the AI Images/Creations screen
        const isAiScreen = [app.router.ROUTE_PATH.AI_IMAGES, app.router.ROUTE_PATH.AI_CREATIONS].includes(app.router.currentRoute);
        if (isAiScreen) {
            app.aiCollection.trigger('aiImage:select', null);
        } else {
            app.main.navigateHome();
        }
    }

    /**
     * Convert model into JSON-object
     * @return {Object}
     */
    convertToJSON () {
        let res = super.convertToJSON();
        res.uid = this.get('uid') || '';
        res.creationUid = this.get('creationUid') || '';

        return res;
    }
}
