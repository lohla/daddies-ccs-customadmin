'use strict';
import { EditTextView } from '/{{%VERSION%}}/js/modules/AddText/EditTextView.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import template from '/{{%VERSION%}}/html/templates/FontSizeView.html';

export class FontSizeView extends View {
    initialize () {
        this.className = 'imageOptions fontSizeView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'mousedown .fontSize_input_handler' : 'mouseMove',
            'touchstart .fontSize_input_handler' : 'dragStart',
            'click .weirdSubMenuCancel' : 'cancel',
            'click .weirdSubMenuDone' : 'done'
        };
        this.activeDrag = false;
        this.positionX = 0;
        this.touchListener = null;
        this.touchEndListener = null;

        this.cancelFontSizeValue = this.model.get('backStageItem').fontSize() || 14;
        this.sliderView = new SliderView({
            getCurrentValue : this.getCurrentValue,
            enableSliderInput : true,
            maximumValue : 96,
            minimumValue : 6,
            currentValue : this.cancelFontSizeValue,
            singleStepValue : 1
        });
        this.listenTo(this.sliderView, 'change:currentValue', this.changeFontSize);
        this.render();
        return this;
    }
    render () {
        this.template('fontSizeView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.querySelector('.fontSize_input').appendChild(this.sliderView.el);
        }, console.error.bind(console));
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.setTextSize(this.cancelFontSizeValue);
        this.model.trigger('cancel');
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }

    getCurrentValue () {
        return this.currentValue + 'px';
    }

    changeFontSize (fontSize) {
        this.model.setTextSize(fontSize);
    }
}
