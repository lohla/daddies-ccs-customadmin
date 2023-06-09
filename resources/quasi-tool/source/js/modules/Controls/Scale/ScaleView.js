'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Scale/ScaleView.html';

export class ScaleView extends View {
    initialize (options) {
        this.className = 'scaleView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.initialScale = this.model.getScale();

        this.events = this.mobile ? {
            'click .weirdSubMenuDone': 'done',
            'click .weirdSubMenuCancel': 'cancel'
        } : {
            'click .scale-decrement': 'decrementScale',
            'click .scale-increment': 'incrementScale',
        };

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile
        }
        this.template('ScaleView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        if (this.mobile) {
            const sliderElem = this.el.querySelector('.scale_input');
            this.sliderView = new SliderView({
                enableSliderInput : false,
                maximumValue : 50,
                minimumValue : 2,
                currentValue : this.initialScale.x * 10,
                singleStepValue : 1
            });

            sliderElem.appendChild(this.sliderView.el);
            this.listenTo(this.sliderView, 'change:currentValue', this.changeScale);
            this.model.on('customSyncAfter', this._onChangeScale, this);
        }
    }

    changeScale (scale) {
        scale = scale / 10;
        const scaleObj = {
            x : scale,
            y : scale
        };
        this.model.changeScale(scaleObj);
    }

    decrementScale () {
        this.model.changeScaleByDelta(-1);
    }

    incrementScale () {
        this.model.changeScaleByDelta(1);
    }

    _onChangeScale () {
        if (this.sliderView) {
            const scale = this.model.getScale().x * 10;
            if (Math.round(this.sliderView.currentValue) !== Math.round(scale)) {
                this.sliderView.currentValue = scale;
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
        this.model.changeScale(this.initialScale);
        this.model.trigger('cancel:edit');
    }

    remove () {
        if (this.sliderView) {
            this.stopListening(this.sliderView, 'change:currentValue', this.changeScale);
            this.model.off('customSyncAfter', this._onChangeScale);
            this.sliderView.destroy();
            this.sliderView = null;
        }

        super.remove();
    }
}
