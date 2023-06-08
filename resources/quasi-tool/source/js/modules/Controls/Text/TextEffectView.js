'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextEffectView.html';

export class TextEffectView extends View {
    initialize (options) {
        this.className = 'textEffectView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.effects = options.effects || [{
            value: '',
            label: 'Straight',
            image: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAAA7BAMAAADfp5juAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAMFBMVEVHcEwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlTPQ5AAAAD3RSTlMAd0S77mYiMxHdmcyqiFVtgj0RAAAEx0lEQVRYw7XYO2wcRRzH8d/d+fxIHPuOJERGiLscDd05rAIdB02QkMJZIEFpC6WiwIcQBaLwIUQTiqSjdCQkWqeks6M0dLaEoI2QEG3uYTv4+aX4z77u1ngWkW28czM7n5nZ8c78R5I0+Ue1+rHOvKaqjx9dOzP3y2r1akf/en2zCXB7RZI+DILgzfDmpmWvA9zuSioFyUuSJhcAdn+ymr6IM1SO7ovrANCXpBowCG/6klRsW/b7kuZJXpJ0xd3vSJKaluhKUikqtBw+8CATiLKXMoBvw/ujbgKoS9JMWGgueuAkC5iKsgcZwGaU+DkBLCnurXQnfqKeAcxEuQfjwCVSrQuBSuJe2ogLLWYAy3H20hjQJNW6ML2YGFpNJsrsZwCbAAcAbI0BrUTqQQw8lKQnrlAB4KC64ObRKDBpv98F6I0C1rgb1U2Avx3Qhp4U4TabtqRt4HgcKLgxXQcGKjYajcYmMGg0Gg3L3FP0V01gA/YlqW39tkatSKv2GkeBCy47mrXWtJ6iqb4je4+HDmhZBdMwBNAqcCTpoo3qKFBy87GZBYSN05qrxPWgL6kIJwBq2tBoNhuYAYauijEgbJwmEs2o2ZQtQD8C+nLjWB8D5h0wnwWEjbN+du2HBXvgEpz+L0A/Aur2w2U4sJ8Gzwd4yUZrAnq+wG4uoAp0pNVRoBwEQdDJBFhJLR/nAFej28UU4K7MaVrJA7xgD9RgyweYBbiVB3jR/vk2oOIDFOLVxBOo2Oe0BR/4AFPxauILbMJDCWj4APa5PlrxB7Za0NMk8IkXsByt+J7A4hPYVxEoegGl5K7BC6jBQAU48gOmbNcy7HoDT6GvCzD0A8K19QdvoAl9laDvCZQN2O34AvfgWPP+QNiFPV9gHoZahYEvMNdOd+E8oOSqfeYL6Cvrwq08QA163sC07UCGnkABqD+B+95AuENcygG0YNEfcO/5vh9QBCpt2MkB2HveywEAlRyAbTqP/QABrwP1PEAZtzb7AG14C+jkAbSNreU+QAveAZQLaEah0fnANhzCQT7gYrz4nwvU4AiG+YBL+QDgZARwgcAo8GsQBItxthfQdFGxFxDWVswBrAFw+vyAeRf1ng+c/jdgAovozgcGHsBhBKyEgO0T3k4Aw/Tuup8BzJ0FDKNjA4XArAuWY+AoDKHqcaNawDP7sx/7GTFaV9I9iyAdUHBxczEVZU5Y4TVgt+vi456F03vhP1p3BJgJV4ma64oBZXeeYMCMi5Nr1ogJF7TPuoi9lmjbwejHbhbgXbd36kdA0R0tGHAB4Pi169jYzAIM//qs5bZzawC/WBUno4B9Y68Vr2Dj6QA7AOg4oJw4GzhVKkknPGwJWmEVKWA6WfhhBMidZBgw3Y7L3JeUSEaTi8QhShJIntSwFAPrNp7FOPROlEkkn0kpvzMG3Em3JgRalnbA9+kypfiZiiQ9jZL9sW1Lsn+3EsCGvTAHTLVTp2LT0SnZoRJbU3cgNALEY2T7vmZ8qtWPAH3tyhzbNL8bPuK2QX+OdCAFlMPWvaEEsGxfgRDQgg1Q3T30qtX/u0tO28nleytZgD414aaSQNNeYATo8x+D4Lc4DPvuchA8qser2fXHQfBK94xT3bmXg+DGR2ef+v4DMc8fKpP3HAMAAAAASUVORK5CYII='
        }, {
            value: 'arched',
            label: 'Arched',
            image: 'data:image/png;base64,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'
        }];
        this.initialEffect = this.model.get('effect') || this.effects[0].value;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone': 'done',
                'click .weirdSubMenuCancel': 'cancel',
                //'click .text-effect-option': 'onChange'
            };
            this.buttonsGroup = null;
        } else {
            this.dropdown = null;
        }

        this.model.on('change:fontFamily', this.updateSidebarControl, this);

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            effects: this.effects
        };
        this.template('TextEffectView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        this.buttonsGroup = new UiButtonsGroup(this.el, {
            buttons: '.text-effect-option',
            multiselect: false,
            active: [this.initialEffect],
            //activeClass: 'active',
            onChanged: (btnData) => {
                const effect = btnData.button.dataset.value;
                this.changeEffect(effect);
            }
        });

        if (!this.mobile) {
            const elem = this.el.querySelector('.TextEffectWrapper');
            this.dropdown = new UiDropdown(elem, {
                options: '.text-effect-option',
                closeOnSelectOption: false,
                onOptionSelected: (option) => {
                    const effect = option.dataset.value;
                    this.changeEffect(effect);
                }
            });
        }
        this.updateSidebarControl();
    }

    updateSidebarControl () {
        if (!this.mobile) {
            const effect = this.model.get('textEffect') || '';
            const selectedEffect = this.effects.find((e) => e.value.toString() === effect) || this.effects[0];

            const effectElem = this.el.querySelector('.text-effect-value');
            effectElem.innerHTML = selectedEffect.label;
        }
    }

    onChange (e) {
        const selectedValue = e.target.closest('.text-effect-option').getAttribute('data-value');
        this.changeEffect(selectedValue);
    }

    changeEffect (value) {
        const textEffect = this.effects.find((e) => e.value.toString() === value);
        if (textEffect) {
            this.model.trigger('set:textEffect', textEffect.value, this);
            this.updateSidebarControl();
        }
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }

    cancel (e) {
        e.preventDefault();
        e.stopPropagation();

        this.changeEffect(this.initialEffect);
        this.model.trigger('cancel:edit');
    }

    remove () {
        this.model.off('change:fontFamily', this.updateSidebarControl);

        if (this.buttonsGroup) {
            this.buttonsGroup.destroy();
            this.buttonsGroup = null;
        }
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }

        super.remove();
    }
}
