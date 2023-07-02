'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextStyleView.html';

export class TextStyleView extends View {
    initialize (options) {
        this.className = 'textStyleView bct_tool_wrap';
        this.importTemplate = template;

        this.styleOptions = [{
            value: 'bold',
            label: 'Bold',
            icon: 'text-bold'
        }, {
            value: 'italic',
            label: 'Italic',
            icon: 'text-italic'
        }, {
            value: 'underline',
            label: 'Underline',
            icon: 'text-underline'
        }];
        this.mobile = !!options.mobile;
        this.buttonsGroup = null;
        this.initialStyles = {
            bold: !!this.model.get('bold'),
            italic: !!this.model.get('italic'),
            underline: !!this.model.get('underline')
        }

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
            styles: this.styleOptions
        };

        this.template('TextStyleView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        const styleElem = this.el.querySelector('.TextStyleWrapper');
        const styleSelected = [];
        this.styleOptions.forEach((styleOpt) => {
            if (!!this.model.get(styleOpt.value)) {
                styleSelected.push(styleOpt.value);
            }
        })

        this.buttonsGroup = new UiButtonsGroup(styleElem, {
            buttons: '.style-option',
            multiselect: true,
            active: styleSelected,
            onChanged: (btnData) => {
                const styleName = btnData.button.dataset.value;
                const styleEnabled = btnData.enabled;

                this.changeFontStyle(styleName, styleEnabled);
            }
        });
    }

    changeFontStyle (styleName, flag) {
        this.model.trigger('set:fontStyle:' + styleName, flag, this);
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }

    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        for (let styleName in this.initialStyles) {
            this.changeFontStyle(styleName, this.initialStyles[styleName]);
        }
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
