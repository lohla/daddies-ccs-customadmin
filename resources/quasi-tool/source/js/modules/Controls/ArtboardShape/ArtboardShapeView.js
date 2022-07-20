'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components';
import template from '/{{%VERSION%}}/html/templates/Controls/ArtboardShape/ArtboardShapeView.html';

export class ArtboardShapeView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'ArtboardShapeView bct_canvas_tool';
        this.parentElement = options.parentElement;
        this.shape = options.shape || app.enums.STAGE_SHAPE_TYPE.CIRCLE;
        this.dropdown = null;

        this.render();
        return this;
    }

    render () {
        this.template('ArtboardShapeView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.initDropdown();
        }, console.error.bind(console));
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {});
        this.buttons = new UiButtonsGroup(this.el.querySelector('.ArtboardShapeOpts'), {
            buttons: '.shape-option',
            multiselect: false,
            active: [this.shape],
            onChanged: (btnData) => {
                const shape = btnData.button.dataset.value;
                this.setArtboardShape(shape);
            }
        });
    }

    setArtboardShape (newShape) {
        if (this.shape !== newShape) {
            this.shape = newShape;
            app.artboard.refreshArtboardFrontBack();
        }
        return this.shape;
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
        }

        super.remove();
    }
}
