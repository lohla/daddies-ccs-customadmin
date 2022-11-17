'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageControlsView } from './ImageControlsView';
import { UiButtonsGroup } from "/{{%VERSION%}}/js/ui/buttons-group";
import template from '/{{%VERSION%}}/html/templates/AddImage/AddImageView.html';

export class AddImageView extends ImageControlsView {
    initialize () {
        this.className = 'bct_image bct_tool_wrap hidden-mobile';
        this.importTemplate = template;
        this.events = {
            'click .delete' : 'removeImage',
            'change #changeImageInp' : 'changeImage',

            'click .scale-decrement' : 'decrementScale',
            'click .scale-increment' : 'incrementScale',
            'click .rotate-decrement' : 'decrementRotation',
            'change .rotate-value' : 'changeRotation',
            'keydown .rotate-value' : 'onlyNumbers',
            'keyup .rotate-value' : 'changeRotation',
            'click .rotate-increment' :'incrementRotation',
            //'click .bct_image_edit__center ' : 'centerElement',
            //'click .bct_image_reset': 'reset'
        };
        this.render();
        return this;
    }
    render () {
        const config = {
            attributes: this.model.attributes,
            controlsBlockEnabled: this.model.controlsBlockEnabled,
            required: this.model.required
        };

        this.template('AddImageView', config, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.initFittingControl();
            this.updateRotateValue();

            this.model.off('customSyncAfter', this.updateRotateValue);
            this.model.on('customSyncAfter', this.updateRotateValue, this);
        }, console.error.bind(console));
    }

    initFittingControl () {
        const fittingElem = this.el.querySelector('.ImageFittingWrapper');

        if (fittingElem) {
            this.textStyleButtons = new UiButtonsGroup(fittingElem, {
                buttons: '.fitting-option',
                multiselect: false,
                onChanged: (btnData) => {
                    const fittingFunc = btnData.button.dataset.value;
                    if (typeof (this[fittingFunc]) === 'function') {
                        this[fittingFunc]();
                    }
                }
            });
        }
    }

    navigateHome () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
    refreshBoardView () {
        app.main.refreshBoardView();
    }

    remove () {
        this.model.off('customSyncAfter', this.updateRotateValue);
        super.remove();
    }
}
