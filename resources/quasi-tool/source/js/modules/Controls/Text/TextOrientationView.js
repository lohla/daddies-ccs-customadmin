'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextOrientationView.html';

export class TextOrientationView extends View {
    initialize (options) {
        this.className = 'textOrientationView bct_tool_wrap';
        this.importTemplate = template;

        this.orientationOptions = [{
            value: 'l-t-r',
            label: 'Left to right',
            icon: 'text-horizontal'
        }, {
            value: 'u-t-d',
            label: 'Up to down',
            icon: 'text-vertical'
        }];
        this.mobile = !!options.mobile;
        this.initialOrientation = this.model.get('orientation') || this.orientationOptions[0].value;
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
            options: this.orientationOptions
        };
        this.template('TextOrientationView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        const orientElem = this.el.querySelector('.TextOrientationWrapper');
        this.buttonsGroup = new UiButtonsGroup(orientElem, {
            buttons: '.orientation-option',
            multiselect: false,
            active: [this.initialOrientation],
            onChanged: (btnData) => {
                const orientation = btnData.button.dataset.value;
                this.changeOrientation(orientation);
            }
        });
    }

    changeOrientation (orientation) {
        this.model.trigger('set:orientation', orientation, this);
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.changeOrientation(this.initialOrientation);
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
