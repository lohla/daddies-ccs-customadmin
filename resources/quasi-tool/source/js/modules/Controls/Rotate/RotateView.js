'use strict';
import { SharedControlsView } from "/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js";
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import template from '/{{%VERSION%}}/html/templates/RotateView.html';

export class RotateView extends SharedControlsView {
    initialize (options) {
        this.className = 'imageOptions rotateView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done'
        };
        this.activeDrag = false;
        this.positionX = 0;
        this.touchListener = null;
        this.touchEndListener = null;
        this.render();
        this.cancelRotationValue = BaseHelper.normalizeRotationAngle(this.model.getRotation());
        this.sliderView = new SliderView({
            getCurrentValue : this.getCurrentValue,
            enableSliderInput : true,
            maximumValue : 360,
            minimumValue : 0,
            currentValue : this.cancelRotationValue,
            singleStepValue : 1
        });
        this.rotationSnaps = options.rotationSnaps || false;
        this.rotationSnapsStep = options.rotationSnapsStep || 5;

        this.listenTo(this.sliderView, 'change:currentValue', this.changeRotation);
        this.model.on('customSyncAfter', this.updateRotateValue, this);
        return this;
    }
    render () {
        this.template('RotateView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.querySelector('.rotate_input').appendChild(this.sliderView.el);
        }, console.error.bind(console));
    }

    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.changeRotation(this.cancelRotationValue);
        this.model.trigger('cancel');
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }

    getCurrentValue () {
        return this.currentValue + '°';
    }

    calculateSnaps(degree) {
        if (this.rotationSnaps) {
            for (let value of this.rotationSnaps) {
                if(degree !== value && Math.abs(degree - value) < this.rotationSnapsStep){
                    this.sliderView.currentValue = value;
                    degree = value;
                }
            }
        }

        return degree;
    }

    changeRotation (degree) {
        this.model.changeRotation(this.calculateSnaps(degree));
    }
    
    updateRotateValue () {
        const degree = this.model.getRotation();
        this.sliderView.currentValue = BaseHelper.normalizeRotationAngle(degree);
    }

    remove () {
        this.model.off('customSyncAfter', this.updateRotateValue);

        super.remove();
    }
}
