'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiButtonsGroup } from "/{{%VERSION%}}/js/ui/buttons-group";
import template from '/{{%VERSION%}}/html/templates/Controls/Image/ImageFittingView.html';

export class ImageFittingView extends View {
    initialize (options) {
        this.className = 'imageFittingView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.buttonsGroup = null;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone': 'done'
            };
        }

        this.render();
        return this;
    }

    render () {
        this.template('ImageFittingView', { mobile: this.mobile }, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        const fittingElem = this.el.querySelector('.ImageFittingWrapper');
        this.buttonsGroup = new UiButtonsGroup(fittingElem, {
            buttons: '.fitting-option',
            multiselect: false,
            onChanged: (btnData) => {
                const fittingMethod = btnData.button.dataset.value;
                this.changeFitting(fittingMethod);
            }
        });
    }

    changeFitting (fitting) {
        const modelMethod = fitting + 'Image';
        if (typeof (this.model[modelMethod]) === 'function') {
            this.model[modelMethod].call(this.model, this);
        }
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }

    remove () {
        if (this.buttonsGroup) {
            this.buttonsGroup.destroy();
            this.buttonsGroup = null;
        }

        super.remove();
    }
}
