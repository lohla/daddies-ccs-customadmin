'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { AddImageView } from '/{{%VERSION%}}/js/modules/AddImage/AddImageView';

export class AIImageView extends AddImageView {
    initialize() {
        super.initialize();

        this.events['click .bct_tool_edit_icon'] = 'editAIImage';

        return this;
    }

    /**
     * "Edit Image" click event handler
     * @param {Event} e
     */
    editAIImage (e) {
        e.preventDefault();
        e.stopPropagation();

        app.router.navigate(app.router.ROUTE_PATH.AI, { silent: false }, this.model);
    }
}
