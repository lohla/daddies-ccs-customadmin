'use strict';
import { ImageControlsView } from '/{{%VERSION%}}/js/modules/AddImage/ImageControlsView';
import template from '/{{%VERSION%}}/html/templates/Controls/Image/ReplaceImageView.html';

export class ReplaceImageView extends ImageControlsView {
    initialize () {
        this.className = 'changeImageView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .changeImage' : 'clickChangeImage',
            'change #changeImageInp' : 'changeImage',
            'click .deleteImage' : 'removeImage',
            'click .resetImage' : 'reset',
            'click .weirdSubMenuDone' : 'done'
        };
        this.render();
        return this;
    }
    render () {
        const data = Object.assign({}, {
            required: this.model.required,
            reset: this.model.controlsBlockEnabled.reset,
            attributes: this.model.attributes
        });

        this.template('ReplaceImageView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }

    clickChangeImage () {
        this.el.querySelector('#changeImageInp').click();
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
}
