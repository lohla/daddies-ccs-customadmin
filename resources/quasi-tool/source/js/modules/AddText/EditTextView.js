'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { TextControlsView } from "./TextControlsView.js";
import { TextColorSelectorView } from '/{{%VERSION%}}/js/modules/Controls/TextColor/TextColorSelectorView.js';
import { FontSelectModel, FontSelectCollection, FontSelectCollectionView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/AddText/EditTextView.html';

export class EditTextView extends TextControlsView {
    initialize () {
        this.className = 'bct_text bct_tool_wrap hidden-mobile';
        this.importTemplate = template;
        this.events = {
            'click .edit' : 'editTextHandler',
            'click .delete' : 'deleteText',
            'change .textAreaInput' : 'changeText',
            'keyup .textAreaInput' : 'changeText',
            'change .fontSelector' : 'changeFont',
            'click .scale-decrement' : 'decrementScale',
            'click .scale-increment' : 'incrementScale',
            'click .rotate-decrement' : 'decrementRotation',
            'change .rotate-value' : 'changeRotation',
            'keydown .rotate-value' : 'onlyNumbers',
            'keyup .rotate-value' : 'changeRotation',
            'click .rotate-increment' :'incrementRotation',
            //'click .bct_image_edit__center ' : 'centerElement',
        };

        this.textColorSelectorView = new TextColorSelectorView({
            color : this.getTextColor()
        });
        this.listenTo(this.textColorSelectorView, 'colorChanged', this.changeColor);

        this.fontSelectCollection = new FontSelectCollection([], {
            model : FontSelectModel
        });
        this.fontSelectCollectionView = new FontSelectCollectionView({
            collection: this.fontSelectCollection
        });
        this.listenTo(this.fontSelectCollection, 'fontChange', this.changeFont);

        this.fontSizeSelect = null;

        this.listenTo(app.router, 'navigate', this.stopListeningEverything);

        this.model.on('customSyncAfter', this.updateRotateValue, this);

        this.render();
        return this;
    }

    render () {
        const data = Object.assign({}, this.model ? this.model.attributes : {});
        data.name = data.name || '';
        this.template('addTextView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            let colorNode = this.el.querySelector('.TextColorWrapper');
            colorNode.parentNode.replaceChild(this.textColorSelectorView.el, colorNode);

            let fontNode = this.el.querySelector('.FontSelectCollectionView');
            fontNode.parentNode.replaceChild(this.fontSelectCollectionView.el, fontNode);

            this.setSidebar(data);
        }, console.error.bind(console));
    }

    setSidebar (data) {
        app.sidebarHeaderView.title = 'Text Tool';

        this.fontSelectCollectionView.setCurrentByFontFamily(data.backStageItem.fontFamily());

        this.initFontSizeControl(data);
        this.initTextStyleControl(data);
        //this.initTextAlignControl(data);
        this.initTextOrientationControl(data);

        this.updateRotateValue();
    }

    initTextModel (e) {
        e.preventDefault();
        e.stopPropagation();

        const text = this.el.querySelector('.textAreaInput').value;

        this.model.setText(text);
        this.model.centerElement();
        //this.initEdit();

        this.render();
        return false;
    }

    initFontSizeControl (data) {
        const sizeElem = this.el.querySelector('.FontSizeWrapper');
        const sizeValue = sizeElem.querySelector('.font-size-value');
        this.fontSizeSelect = new UiDropdown(sizeElem, {
            options: '.size-option',
            closeOnSelectOption: true,
            onOptionSelected: (option) => {
                const size = +option.dataset.value;
                this.model.setTextSize(size);
                sizeValue.innerHTML = option.innerHTML;
            }
        });
        sizeValue.innerHTML = data.backStageItem.fontSize() + 'px';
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
            onChanged: (btnData) => {
                const style = btnData.button.dataset.value;
                if (typeof (this[style]) === 'function') {
                    this[style]();
                }
            }
        });
    }

    initTextAlignControl (data) {
        const alignElem = this.el.querySelector('.TextAlignWrapper');

        this.textAlignButtons = new UiButtonsGroup(alignElem, {
            buttons: '.align-option',
            multiselect: false,
            active: [(data.fontAlignment || 'left')],
            onChanged: (btnData) => {
                const align = btnData.button.dataset.value;
                this.model.changeFontAlignment(align);
            }
        });
    }

    initTextOrientationControl (data) {
        const styleElem = this.el.querySelector('.TextOrientationWrapper');

        this.textOrientationButtons = new UiButtonsGroup(styleElem, {
            buttons: '.orientation-option',
            multiselect: false,
            active: [(data.orientation || 'l-t-r')],
            onChanged: (btnData) => {
                const orient = btnData.button.dataset.value;
                this.model.changeOrientationValue(orient);
            }
        });
    }

    editTextHandler () {
        const input = this.el.querySelector('.textAreaInput');

        if (input.disabled) {
            input.removeAttribute('disabled');
        }
        this.setFocus('.textAreaInput');
    }

    /*initEdit () {
        this.hideAllSteps();
        this.render();
    }
    hideAllSteps () {
        const nodes = this.el.querySelectorAll('.addTextOptions > div');
        nodes.forEach((node) => {
            node.classList.remove('active');
        });
    }*/

    stopListeningEverything () {
        this.stopListening();
        this.off();
    }

    remove () {
        this.model.off('customSyncAfter', this.updateRotateValue);
        this.stopListening(this.textColorSelectorView, 'colorChanged', this.changeColor);
        this.stopListening(this.fontSelectCollection, 'fontChange', this.changeFont);
        this.stopListening(app.router, 'navigate', this.stopListeningEverything);
        if (this.fontSizeSelect) {
            this.fontSizeSelect.destroy();
        }

        super.remove();
    }
}
