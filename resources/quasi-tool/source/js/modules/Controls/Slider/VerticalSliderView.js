'use strict';
import { SliderView } from './SliderView.js';

export class VerticalSliderView extends SliderView {
    initialize (options) {
        options.className = 'slider verticalSlider';
        options.isVertical = true;

        super.initialize(options);
        return this;
    }
}
