'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/ui-components.js';
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/FontSizeView.html';

export class FontSizeView extends View {
    initialize (options) {
        this.className = 'fontSizeView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.units = options.units || 'px';
        this.sizes = options.sizes || [{
            value: 12,
            label: '12px'
        }, {
            value: 16,
            label: '16px'
        }, {
            value: 18,
            label: '18px'
        }, {
            value: 20,
            label: '20px'
        }, {
            value: 24,
            label: '24px'
        }, {
            value: 30,
            label: '30px'
        }, {
            value: 36,
            label: '36px'
        }, {
            value: 42,
            label: '42px'
        }, {
            value: 48,
            label: '48px'
        }, {
            value: 60,
            label: '60px'
        }, {
            value: 72,
            label: '72px'
        }, {
            value: 96,
            label: '96px'
        }];
        this.defaultFontSize = options.defaultFontSize || 42;
        this.initialFontSize = this.model.get('fontSize') || this.defaultFontSize;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone': 'done',
                'click .weirdSubMenuCancel': 'cancel'
            };
            this.sliderView = null;
        } else {
            this.dropdown = null;
        }

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            sizes: this.sizes
        };
        this.template('fontSizeView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        if (this.mobile) {
            this.sliderView = new SliderView({
                getCurrentValue: this.getCurrentValue,
                enableSliderInput: true,
                currentValue: this.initialFontSize,
                minimumValue: this.sizes[0].value,
                maximumValue: this.sizes.slice(-1)[0].value,
                singleStepValue: 1
            });
            this.el.querySelector('.fontSize_input').appendChild(this.sliderView.el);
            this.listenTo(this.sliderView, 'change:currentValue', this.changeFontSize);
        } else {
            const sizeElem = this.el.querySelector('.FontSizeWrapper');
            this.dropdown = new UiDropdown(sizeElem, {
                options: '.size-option',
                closeOnSelectOption: true,
                onOptionSelected: (option) => {
                    const size = +option.dataset.value;
                    this.changeFontSize(size);
                }
            });
        }

        this.updateSidebarControl();
    }

    updateSidebarControl () {
        if (!this.mobile) {
            const sizeValue = this.el.querySelector('.font-size-value');
            sizeValue.innerHTML = this.getCurrentValue();
        }
    }

    getCurrentValue () {
        return this.model.get('fontSize') + this.units;
    }

    changeFontSize (fontSize) {
        this.model.trigger('set:fontSize', fontSize, this);
        this.updateSidebarControl();
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.setTextSize(this.initialFontSize);
        this.model.trigger('cancel:edit');
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }
        if (this.sliderView) {
            this.stopListening(this.sliderView, 'change:currentValue', this.changeFontSize);
            this.sliderView.remove();
            this.sliderView = null;
        }

        super.remove();
    }
}
