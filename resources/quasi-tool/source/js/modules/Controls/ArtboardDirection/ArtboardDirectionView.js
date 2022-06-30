'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components';
import template from '/{{%VERSION%}}/html/templates/Controls/ArtboardDirection/ArtboardDirectionView.html';

export class ArtboardDirectionView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'ArtboardDirectionView bct_canvas_tool bct_canvas_alignment';
        this.parentElement = options.parentElement;
        this.alignment = options.direction;
        this.dropdown = null;

        this.render();
        return this;
    }

    render () {
        this.template('ArtboardDirectionView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.initDropdown();

            this.updateMainCssClass(this.alignment);
        }, console.error.bind(console));
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {});
        this.buttons = new UiButtonsGroup(this.el.querySelector('.ArtboardDirectionOpts'), {
            buttons: '.direction-option',
            multiselect: false,
            active: [this.alignment],
            onChanged: (btnData) => {
                const alignment = btnData.button.dataset.value;
                if (alignment === 'horizontal') {
                    this.changeToHorizontal();
                } else {
                    this.changeToVertical();
                }
            }
        });
    }

    updateMainCssClass (alignment) {
        this.parentElement.classList.remove(app.enums.DIRECTION.HORIZONTAL, app.enums.DIRECTION.HORIZONTAL);
        this.parentElement.classList.add(alignment);
    }

    changeDirection (directionFunc) {
        const alignment = directionFunc();
        if (alignment) {
            app.artboard.setDirection(this.alignment);
            this.updateMainCssClass(this.alignment);
        }
    }

    changeToVertical () {
        this.changeDirection(this.vertical.bind(this));
    }

    changeToHorizontal () {
        this.changeDirection(this.horizontal.bind(this));
    }

    vertical () {
        if (this.alignment !== app.enums.DIRECTION.VERTICAL) {
            this.alignment = app.enums.DIRECTION.VERTICAL;
            return this.alignment;
        }
    }

    horizontal () {
        if (this.alignment !== app.enums.DIRECTION.HORIZONTAL) {
            this.alignment = app.enums.DIRECTION.HORIZONTAL;
            return this.alignment;
        }
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
        }

        super.remove();
    }
}
