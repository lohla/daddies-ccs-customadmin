'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';

export class SharedControlsView extends View {
    decrementScale () {
        this.model.changeScaleByDelta(-1);
        this.model.redraw();
    }
    incrementScale () {
        this.model.changeScaleByDelta(1);
        this.model.redraw();
    }

    decrementRotation () {
        this.model.changeRotationByDelta(-1);
        this.model.redraw();
    }
    incrementRotation () {
        this.model.changeRotationByDelta(1);
        this.model.redraw();
    }
    changeRotation () {
        let value = +this.el.querySelector('.bct_image_edit_rotate_value > input').value;
        this.model.changeRotation(value);
        this.model.redraw();
    }
    updateRotateValue () {
        const elem = this.el.querySelector('.bct_image_edit_rotate_value > input');
        if (!elem)
            return;
        
        const degree = this.model.getRotation();
        elem.value = BaseHelper.normalizeRotationAngle(degree);
    }
    centerElement () {
        this.model.centerElement();
        this.model.redraw();
    }
    onlyNumbers (e) {
        let allowedKeys = [8, 37, 39, 13, 46]; //backspace, arrows left-right, enter, delete
        if (/\D/.test(e.key) && allowedKeys.indexOf(e.keyCode) === -1) {
            e.preventDefault();
            e.stopPropagation();
        }
    }
}