'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/EditTextView.html';

export class EditTextView extends View {
    initialize (options) {
        this.className = 'changeTextView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.initialText = this.model.get('name') || '';
        this.textInput = null;
        this.events = {
            'change .textAreaInput': 'onChangeText',
            'keyup .textAreaInput': 'onChangeText',
            'input .textAreaInput': 'onChangeText'
        };
        if (this.mobile) {
            this.className += ' bct_tool_wrap';
            this.events = Object.assign(this.events, {
                'click .weirdSubMenuDone': 'done',
                'click .weirdSubMenuCancel': 'cancel'
            });
        } else {
            this.className += ' bct_tool_section bct_tool_edit_block';
            this.events = Object.assign(this.events, {
                'click .edit': 'enableTextInput',
                'click .delete': 'onDeleteText'
            });
        }

        this.render();
        return this;
    }
    render () {
        const data = {
            mobile: this.mobile,
            text: this.initialText,
            isNew: !!this.model.get('isNew')
        };
        this.template('EditTextControlView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.textInput = this.el.querySelector('.textAreaInput');
            this.setFocus();
        }, console.error.bind(console));
    }

    setFocus () {
        if (!this.textInput)
            return;

        if (this.mobile) {
            this.textInput.setAttribute('autofocus', 'autofocus');
            this.textInput.click();
            this.textInput.focus();
        } else {
            this.textInput.focus();
            this.textInput.setSelectionRange(this.textInput.value.length, this.textInput.value.length);
        }
    }

    enableTextInput () {
        if (this.textInput && this.textInput.disabled) {
            this.textInput.removeAttribute('disabled');
        }
        this.setFocus();
    }

    onChangeText () {
        const newText = this.textInput.value;
        this.model.trigger('set:text', newText, this);
    }

    onDeleteText () {
        this.model.trigger('delete:textModel', this);
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.model.get('name').trim().length) {
            this.setFocus();
        } else {
            this.model.trigger('done:edit');
        }
    }

    cancel (e) {
        e.preventDefault();
        e.stopPropagation();

        if (this.model && this.model.get('isNew')) {
            window.setTimeout(() => {
                this.model.trigger('delete:textModel', this);
            }, 0);
        } else {
            this.model.trigger('set:text', this.initialText, this);
            this.model.trigger('cancel:edit');
        }
    }
}
