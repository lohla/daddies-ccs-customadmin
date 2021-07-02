'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { TextControlsView } from "./TextControlsView.js";
import { TextColorSelectorView } from '/{{%VERSION%}}/js/modules/Controls/ColorSelector/TextColorSelectorView.js';
import { FontSelectModel, FontSelectCollection, FontSelectCollectionView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/EditTextView.html';

export class EditTextView extends TextControlsView {
    initialize () {
        this.className = 'bct_text bct_tool_wrap hidden-mobile';
        this.importTemplate = template;
        this.selectors = {
            fontSize: '.sizeSelect > span.current > span',
            fontStyle: '.fontProperties > .fontOption',
            textOrientation: '.textOrientation > .textOrientationExtend > div',
            textAlignment: '.fontAlignment > div.fonAlignmentOption'
        };
        this.events = {
            'click .edit' : 'editText',
            'click .delete' : 'deleteText',
            'change .textInput' : 'changeText',
            'keyup .textInput' : 'changeText',
            'change .fontSelector' : 'changeFont',
            'click .textOrientation' : 'toggleActiveTextOrientation',
            'click .textOrientation > .textOrientationExtend > div' : 'changeTextOrientation',
            'click .fontProperties > div' : 'toggleActive',
            'click .bold' : 'bold',
            'click .italic' : 'italic',
            'click .underline' : 'underline',
            'click .fontAlignment > div' : 'toggleFontAlignment',
            'click .bct_image_edit_scale_decrement' : 'decrementScale',
            'click .bct_image_edit_scale_increment' : 'incrementScale',
            'click .bct_image_edit_rotate_decrement' : 'decrementRotation',
            'change .bct_image_edit_rotate_value' : 'changeRotation',
            'keydown .bct_image_edit_rotate_value' : 'onlyNumbers',
            'keyup .bct_image_edit_rotate_value' : 'changeRotation',
            'click .bct_image_edit_rotate_increment' :'incrementRotation',
            'click .bct_image_edit__center ' : 'centerElement',
            'click .sizeSelect' : 'toggleActiveSizeSelect',
            'click .sizeSelect > .sizeSelectExtend > div' : 'changeSizeSelect',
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

        this.listenTo(app.router, 'navigate', this.stopListeningEverything);
        this.globalListener = void 0;

        this.model.on('customSyncAfter', this.updateRotateValue, this);

        this.render();
        return this;
    }
    render () {
        const data = Object.assign({}, this.model ? this.model.attributes : {});
        data.name = data.name || '';
        this.template('addTextView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            let node = this.el.querySelector('.TextColorSelectorView');
            node.parentNode.replaceChild(this.textColorSelectorView.el, node);
            node = this.el.querySelector('.FontSelectCollectionView');
            node.parentNode.replaceChild(this.fontSelectCollectionView.el, node);

            this.setSidebar(data);
        }, console.error.bind(console));
    }

    setSidebar (data) {
        app.sidebarHeaderView.title = 'Edit text';

        this.fontSelectCollectionView.setCurrentByFontFamily(data.backStageItem.fontFamily());
        this.el.querySelector(this.selectors.fontSize).innerHTML = data.backStageItem.fontSize() + 'px';
        if (data.orientation) {
            this.el.querySelector(this.selectors.textOrientation + '[data-value="' + data.orientation + '"]').click();
        }
        if (data.bold) {
            this.el.querySelector(this.selectors.fontStyle + '.bold').classList.add('active');
        }
        if (data.italic) {
            this.el.querySelector(this.selectors.fontStyle + '.italic').classList.add('active');
        }
        if (data.underline) {
            this.el.querySelector(this.selectors.fontStyle + '.underline').classList.add('active');
        }
        if (data.fontAlignment) {
            this.el.querySelector(this.selectors.textAlignment + '[data-value="' + data.fontAlignment + '"]').click();
        }
        this.updateRotateValue();
    }
    
    initTextModel (e) {
        e.preventDefault();
        e.stopPropagation();

        const text = this.el.querySelector('.textAreaInput').value;

        this.model.setText(text);
        this.model.centerElement();
        this.initEdit();
        return false;
    }
    
    editText () {
        const label = this.el.querySelector('.textInputLabel');
        const disabled = !label.classList.contains('disabled');
        const input = this.el.querySelector('.textInput');

        if(disabled) {
            input.setAttribute('readonly', 'readonly');
        } else {
            input.removeAttribute('readonly');
            this.setFocus('.textInput');
        }
        label.classList.toggle('disabled', disabled);
    }
    
    initEdit () {
        this.hideAllSteps();
        this.render();
    }
    hideAllSteps () {
        const nodes = this.el.querySelectorAll('.addTextOptions > div');
        nodes.forEach((node) => {
            node.classList.remove('active');
        });
    }
    
    toggleActiveTextOrientation (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        target = target || e.target;
        while (target) {
            if (target.classList.contains('textOrientation')) {
                const flag = forceHide? false : !target.classList.contains('active');
                target.classList.toggle('active', flag);
                target = null;
                this.removeGlobalListener();

                if (flag) {
                    this.globalListener = this.toggleActiveTextOrientation.bind(this, e, target, true);
                    document.body.addEventListener('click', this.globalListener);
                }
            } else {
                target = target === this.el ? null : target.parentNode;
            }
        }
    }
    
    stopListeningEverything () {
        this.stopListening();
        this.off();
        this.removeGlobalListener();
    }
    removeGlobalListener () {
        if ( this.globalListener ) {
            document.body.removeEventListener('click', this.globalListener);
            this.globalListener = void 0;
        }
    }
    
    toggleActive (e) {
        const target = this.nodeLookup(e.target, 'fontOption');
        target.classList.toggle('active');
    }

    toggleActiveSizeSelect (e, target, forceHide) {
        e.preventDefault();
        e.stopPropagation();
        target = target || e.target;
        while (target) {
            if (target.classList.contains('sizeSelect')) {
                const flag = forceHide? false : !target.classList.contains('active');
                target.classList.toggle('active', flag);
                target = null;
                this.removeGlobalListener();

                if (flag) {
                    this.globalListener = this.toggleActiveSizeSelect.bind(this, e, target, true);
                    document.body.addEventListener('click', this.globalListener);
                }
            } else {
                target = target === this.el ? null : target.parentNode;
            }
        }
    }
    changeSizeSelect (e) {
        const target = this.nodeLookup(e.target, 'sizeSelectOption');
        if (target) {
            const size = +target.dataset.value;
            const span = target.querySelector('span').cloneNode(true);
            const currentNode = this.el.querySelector(this.selectors.fontSize);
            currentNode.parentNode.replaceChild(span, currentNode);
            this.model.setTextSize(size);
        }
    }

    remove () {
        this.model.off('customSyncAfter', this.updateRotateValue);
        this.stopListening(this.textColorSelectorView, 'colorChanged', this.changeColor);
        this.stopListening(this.fontSelectCollection, 'fontChange', this.changeFont);
        this.stopListening(app.router, 'navigate', this.stopListeningEverything);

        super.remove();
    }
}
