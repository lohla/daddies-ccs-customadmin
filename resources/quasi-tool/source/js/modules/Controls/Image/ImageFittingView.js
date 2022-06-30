'use strict';
import { ImageControlsView } from '/{{%VERSION%}}/js/modules/AddImage/ImageControlsView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Image/ImageFittingView.html';

export class ImageFittingView extends ImageControlsView {
    initialize () {
        this.className = 'imageFittingView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .fit' : 'fit',
            'click .fill' : 'fill',
            'click .weirdSubMenuDone' : 'done'
        };
        this.render();
        return this;
    }
    render () {
        this.template('ImageFittingView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
}
