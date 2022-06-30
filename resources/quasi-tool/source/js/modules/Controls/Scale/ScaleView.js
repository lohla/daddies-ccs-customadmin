'use strict';
import { SharedControlsView } from "/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js";
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Scale/ScaleView.html';

export class ScaleView extends SharedControlsView {
    initialize () {
        this.className = 'scaleView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'mousedown .scale_input_handler' : 'mouseMove',
            'touchstart .scale_input_handler' : 'dragStart',
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done'
        };
        this.activeDrag = false;
        this.positionX = 0;

        this.cancelScaleValue = this.model.get('backStageItem').scale();
        this.sliderView = new SliderView({
            enableSliderInput : false,
            maximumValue : 50,
            minimumValue : 2,
            currentValue : this.cancelScaleValue.x * 10,
            singleStepValue : 1
        });

        this.listenTo(this.sliderView, 'change:currentValue', this.changeScale);
        this.render();
        return this;
    }
    render () {
        this.template('ScaleView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.querySelector('.scale_input').appendChild(this.sliderView.el);
        }, console.error.bind(console));
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.changeScale(this.cancelScaleValue);
        this.model.trigger('cancel');
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
    changeScale (scale) {
        scale = scale / 10;
        const scaleObj = {
            x : scale,
            y : scale
        };
        this.model.changeScale(scaleObj);
    }
}
