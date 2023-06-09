'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { ScaleView } from "/{{%VERSION%}}/js/modules/Controls/Scale/ScaleView.js";
import { RotateView } from "/{{%VERSION%}}/js/modules/Controls/Rotate/RotateView.js";
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';

export class SharedControlsView extends View {
    /**
     * Render text control in sidebar
     * @param {View} controlView
     * @param {HTMLElement} element
     * @private
     */
    _renderControl (controlView, element) {
        this.cleanNode(element);
        element.appendChild(controlView.el);
    }

    /**
     * Render "Scale" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initScaleControl (element) {
        const scaleView = new ScaleView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(scaleView, element);

        return scaleView;
    }

    /**
     * Render "Rotate" control in sidebar
     * @param {HTMLElement} element
     * @param {Array} rotationSnaps
     * @return {View}
     */
    initRotateControl (element, rotationSnaps = [0, 45, 90, 135, 180, 225, 270, 315, 360]) {
        const rotateView = new RotateView({
            mobile: this.mobile,
            model: this.model,
            rotationSnaps: rotationSnaps
        });
        this._renderControl(rotateView, element);

        return rotateView;
    }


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
        let value = +this.el.querySelector('input[name="rotation"]').value;
        this.model.changeRotation(value);
        this.model.redraw();
    }
    updateRotateValue () {
        const elem = this.el.querySelector('input[name="rotation"]');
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
