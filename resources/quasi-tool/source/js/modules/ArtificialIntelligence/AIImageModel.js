'use strict';

import { app } from '/{{%VERSION%}}/js/app';
import { ImageModel } from '/{{%VERSION%}}/js/modules/AddImage/ImageModel';
import { Image } from 'konva';

export class AIImageModel extends ImageModel {
    initialize(options) {
        super.initialize(Object.assign(options, {
            type: app.enums.TOOL_TYPE.AI,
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
     * Navigate to AI Image edit screen
     */
    editElement () {
        this.routePath = app.router.ROUTE_PATH.AI_IMAGE;
        super.editElement();
    }

    /**
     * Replace AI Image with new one
     * @param {Object} attributes
     */
    replaceImage (attributes, navigateAfterInit = false) {
        if (this.get('image') !== attributes.image) {
            this.set('image', attributes.image);
            this.set('path', null);
            this.set('name', attributes.name);
            this.set('description', attributes.description);

            Image.fromURL(attributes.image, (mainImage) => {
                this.referenceUpdate('image', mainImage.image());
                this.redraw();

                if (navigateAfterInit) {
                    this.editElement();
                }
            });
        }
    }
}
