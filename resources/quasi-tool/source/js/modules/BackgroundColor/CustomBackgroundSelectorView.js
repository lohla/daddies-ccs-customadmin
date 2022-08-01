'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import template from '/{{%VERSION%}}/html/templates/BackgroundColor/CustomBackgroundSelectorView.html';

export class CustomBackgroundSelectorView extends View {

    initialize(options) {
        this.importTemplate = template;
        this.templateName = 'CustomBackgroundSelectorView';
        this.className = 'backgroundColorTool backgroundColorCustom backgroundColorWrap hidden-mobile';
        this.label = options.label || 'Background Color';
        this.itemsList = options.itemsList || [];
        this.defaultOptionId = options.defaultOptionId || null;
        this.selectedOptionId = options.selectedOptionId || options.defaultOptionId;
        this.selectedClassName = 'icon-check';

        if (!this.selectedOptionId && this.itemsList.length > 0) {
            this.selectedOptionId = this.itemsList[0].id;
        }

        this.events = {
            'click .bg-color-swatch': 'setActiveElement',
        };

        app.artboard.on('background:cleared', this.onClear, this);

        this.dropdown = null;
        this.render();

        return this;
    }

    render() {
        this.template(this.templateName, { label: this.label, itemsList: this.itemsList }).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            if (this.selectedOptionId) {
                this.setDefaultItem(this.selectedOptionId);
            }

            this.initDropwdown();
        }, console.error.bind(console));
    }

    initDropwdown () {
        this.dropdown = new UiDropdown(this.el, {
            closeOnSelectOption: false
        });
    }

    /**
     * @param {Object} item
     */
    saveOptionData(item) {
        this.resetActiveElement();
        this.updateView(item);
    }

    /**
     * Set default item to active state & pass data for saving
     * @param {Number|String} id
     */
    setDefaultItem(id) {
        const item = BaseHelper.findById(this.itemsList, id);

        if (!item) {
            return;
        }

        this.saveOptionData(item);

        this.el.querySelector(`.swatch-${id}`).classList.add(this.selectedClassName);
    }

    /**
     * Set active state on click over an element & pass data for saving
     * @param {Object} e
     */
    setActiveElement(e, target) {
        e.preventDefault();

        const id = target.getAttribute('data-id');
        const item = BaseHelper.findById(this.itemsList, id);

        if (!item) {
            return;
        }

        this.saveOptionData(item);
        target.classList.add(this.selectedClassName);
    }

    /**
     * Remove active state & reset cached element data
     */
    resetActiveElement() {
        this.el.querySelectorAll('.bg-color-swatch').forEach((el) => {
            el.classList.remove(this.selectedClassName);
        });
    }

    /**
     * Update dropdown's preview area & set background to the artboard
     * @param {Object} colorInfo
     */
    updateView(colorInfo) {
        this.el.querySelector('.bg-color-icon').style.background = colorInfo.hex;
        this.updateArtboard(colorInfo);
    }

    /**
     * Update Artboard info
     * @param {Object} colorInfo
     */
    updateArtboard(colorInfo) {
        const {id, hex} = colorInfo;

        if (app.artboard.background.current !== hex) {
            app.artboard.setBackgroundColor(hex);
        }
    }

    onClear (color) {
        const selectedOption = this.itemsList.find((item) => {
            return item.hex === color;
        });
        this.selectedOptionId = selectedOption ? selectedOption.id : this.defaultOptionId;

        this.resetActiveElement();
        this.setDefaultItem(this.selectedOptionId);
    }

    remove () {
        app.artboard.off('background:cleared', this.onClear);
        if (this.dropdown) {
            this.dropdown.destroy();
        }
        super.remove();
    }
}
