'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextAlignView.html';

export class TextAlignView extends View {
    initialize (options) {
        this.className = 'alignmentView bct_tool_wrap';
        this.importTemplate = template;

        this.alignOptions = [{
            value: 'left',
            label: 'Left',
            icon: 'text-align-left'
        }, {
            value: 'center',
            label: 'Center',
            icon: 'text-align-center'
        }, {
            value: 'right',
            label: 'Right',
            icon: 'text-align-right'
        }];
        this.mobile = !!options.mobile;
        this.initialAlignment = this.model.get('fontAlignment') || this.alignOptions[0].value;
        this.buttonsGroup = null;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone': 'done',
                'click .weirdSubMenuCancel': 'cancel'
            };
        }

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            alignOptions: this.alignOptions
        };
        this.template('TextAlignView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        const alignElem = this.el.querySelector('.TextAlignWrapper');
        this.buttonsGroup = new UiButtonsGroup(alignElem, {
            buttons: '.align-option',
            multiselect: false,
            active: [this.initialAlignment],
            onChanged: (btnData) => {
                const align = btnData.button.dataset.value;
                this.changeTextAlign(align);
            }
        });
    }

    changeTextAlign (align) {
        this.model.trigger('set:textAlign', align, this);
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.changeFontAlignment(this.initialAlignment);
        this.model.trigger('cancel:edit');
    }

    remove () {
        if (this.buttonsGroup) {
            this.buttonsGroup.destroy();
            this.buttonsGroup = null;
        }

        super.remove();
    }
}
