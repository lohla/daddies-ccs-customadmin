'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import { TextColorSelectorView } from '/{{%VERSION%}}/js/modules/Controls/TextColor/TextColorSelectorView.js';
import { FontSelectModel, FontSelectCollection, FontSelectCollectionView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/CustomText/CustomTextAdminView.html';

export class CustomTextAdminView extends View {
    initialize (options) {
        this.className = 'bct_custom_text bct_text bct_tool_wrap';
        this.importTemplate = template;

        this.events = {
            //'click .bct_custom_text_reset': 'reset'
        };

        this.textColorSelectorView = new TextColorSelectorView({
            color: this.model.get('style').color
        });
        this.listenTo(this.textColorSelectorView, 'colorChanged', this.changeColor);

        this.fontSelectCollection = new FontSelectCollection([], {
            model: FontSelectModel
        });
        this.fontSelectCollectionView = new FontSelectCollectionView({
            collection: this.fontSelectCollection
        });
        this.listenTo(this.fontSelectCollection, 'fontChange', this.changeFont);

        this.fontSizeSelect = null;

        this.render();
        return this;
    }

    render () {
        this.template('CustomTextView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            let node = this.el.querySelector('.TextColorWrapper');
            node.parentNode.replaceChild(this.textColorSelectorView.el, node);
            node = this.el.querySelector('.FontSelectCollectionView');
            node.parentNode.replaceChild(this.fontSelectCollectionView.el, node);

            this.setAdminSidebar();
        }, console.error.bind(console));
    }

    setAdminSidebar () {
        const textStyles = this.model.get('style');
        this.fontSelectCollectionView.setCurrentByFontFamily(textStyles.fontFamily);

        this.initFontSizeControl(textStyles);
        this.initTextStyleControl(textStyles);
    }

    initFontSizeControl (data) {
        const sizeElem = this.el.querySelector('.FontSizeWrapper');
        const sizeValue = sizeElem.querySelector('.font-size-value');
        this.fontSizeSelect = new UiDropdown(sizeElem, {
            options: '.size-option',
            closeOnSelectOption: true,
            onOptionSelected: (option) => {
                const size = +option.dataset.value;
                this.model.setFontSize(size);
                sizeValue.innerHTML = option.innerHTML;
            }
        });
        sizeValue.innerHTML = data.fontSize + 'px';
    }

    initTextStyleControl (data) {
        const styleElem = this.el.querySelector('.TextStyleWrapper');
        const styleSelected = [];
        if (data.bold) {
            styleSelected.push('bold');
        }
        if (data.italic) {
            styleSelected.push('italic');
        }
        if (data.underline) {
            styleSelected.push('underline');
        }

        this.textStyleButtons = new UiButtonsGroup(styleElem, {
            buttons: '.style-option',
            multiselect: true,
            active: styleSelected,
            onChanged: () => {
                const activeStyles = this.textStyleButtons.active,
                    bold = activeStyles.indexOf('bold') !== -1,
                    italic = activeStyles.indexOf('italic') !== -1,
                    underline = activeStyles.indexOf('underline') !== -1;
                this.model.setFontStyle(bold, italic, underline);
            }
        });
    }

    /**
     * Change font family
     * @param {FontSelectModel} model
     */
    changeFont (model) {
        const fontFamily = model.get('fontFamily');
        this.model.setFontFamily(fontFamily);
    }

    /**
     * Change text color
     * @param {String} color
     */
    changeColor (color) {
        this.model.setColor(color);
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    /*reset (e) {
        e.preventDefault();

        this.model.resetElement();
        this.render();
    }*/

    remove () {
        this.stopListening(this.textColorSelectorView, 'colorChanged', this.changeColor);
        this.stopListening(this.fontSelectCollection, 'fontChange', this.changeFont);
        if (this.fontSizeSelect) {
            this.fontSizeSelect.destroy();
        }

        super.remove();
    }
}
