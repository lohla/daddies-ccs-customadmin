'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Rotate/RotateView.html';

export class RotateView extends View {
    initialize (options) {
        this.className = 'rotateView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.rotationSnaps = options.rotationSnaps || false;
        this.rotationSnapsStep = options.rotationSnapsStep || 15;
        this.initialRotation = BaseHelper.normalizeRotationAngle(this.model.getRotation());

        this.events = this.mobile ? {
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done'
        } : {
            'click .rotate-increment': 'incrementRotation',
            'click .rotate-decrement': 'decrementRotation',
            'keydown .rotate-value': 'onlyNumbers',
            'change .rotate-value': 'onChangeInputValue',
            'keyup .rotate-value': 'onChangeInputValue'
        };

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            rotation: this.initialRotation
        }

        this.template('RotateView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        if (this.mobile) {
            const sliderElem = this.el.querySelector('.rotate_input');
            this.sliderView = new SliderView({
                getCurrentValue: this.getCurrentValue,
                enableSliderInput: true,
                maximumValue: 360,
                minimumValue: 0,
                currentValue: this.initialRotation,
                singleStepValue: 1
            });

            sliderElem.appendChild(this.sliderView.el);
            this.listenTo(this.sliderView, 'change:currentValue', this.changeRotation);
        }

        this.model.on('customSyncAfter', this._onChangeRotation, this);
    }

    getCurrentValue () {
        return this.currentValue + '°';
    }

    onChangeInputValue (e) {
        const value = e.target.value;
        let degree = parseInt(value);
        if (isNaN(degree)) {
            degree = this.model.getRotation();
        }

        this.changeRotation(degree);
    }

    changeRotation (degree) {
        this.model.changeRotation(BaseHelper.normalizeRotationAngle(degree));
    }

    decrementRotation () {
        this.model.changeRotationByDelta(-1);
    }

    incrementRotation () {
        this.model.changeRotationByDelta(1);
    }

    _onChangeRotation () {
        const degree = this.model.getRotation();
        const rotation = BaseHelper.normalizeRotationAngle(degree);
        if (this.mobile) {
            if (this.sliderView && this.sliderView.currentValue !== rotation) {
                this.sliderView.currentValue = rotation;
            }
        } else {
            const elem = this.el.querySelector('input[name="rotation"]');
            if (elem && elem.value != rotation) {
                elem.value = rotation;
            }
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
        this.changeRotation(this.initialRotation);
        this.model.trigger('cancel:edit');
    }

    remove () {
        this.model.off('customSyncAfter', this._onChangeRotation);
        if (this.sliderView) {
            this.stopListening(this.sliderView, 'change:currentValue', this.changeRotation);
            this.sliderView.destroy();
            this.sliderView = null;
        }

        super.remove();
    }
}
