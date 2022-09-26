'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components';
import template from '/{{%VERSION%}}/html/templates/Controls/PatchShape/PatchShapeView.html';

export class PatchShapeView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'patchShapeTool bct_tool_wrap' + (options.mobile ? '' : ' hidden-mobile');
        this.mobile = options.mobile;
        this.shape = options.shape || app.enums.STAGE_SHAPE_TYPE.CIRCLE;

        this.buttons = null;
        this.dropdown = null;
        this.events = {
            'click .bct_done' : 'onDone'
        };

        this.render();
        return this;
    }

    render () {
        this.template('PatchShapeView', { mobile: this.mobile }).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.initShapeButtons();
            if (!this.mobile) {
                this.initDropdown();
            }
        }, console.error.bind(console));
    }

    initShapeButtons () {
        this.buttons = new UiButtonsGroup(this.el.querySelector('.PatchShapeOpts'), {
            buttons: '.shape-option',
            multiselect: false,
            active: [this.shape],
            onChanged: (btnData) => {
                const shape = btnData.button.dataset.value;
                this.setArtboardShape(shape);
            }
        });
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {});
    }

    setArtboardShape (newShape) {
        if (this.shape !== newShape) {
            this.shape = newShape;
            app.artboard.shape = newShape;
            app.artboard.refreshArtboardFrontBack();
        }
        return this.shape;
    }

    /**
     * Done event handler
     */
    onDone () {
        app.router.navigateHome();
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
        }

        super.remove();
    }
}
