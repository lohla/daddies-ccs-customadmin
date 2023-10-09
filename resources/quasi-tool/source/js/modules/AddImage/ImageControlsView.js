'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { SharedControlsView } from "/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js";
import { ImageFittingView } from "/{{%VERSION%}}/js/modules/Controls/Image/ImageFittingView.js";

export class ImageControlsView extends SharedControlsView {
    render () {
    }

    /**
     * Render "Scale Image" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initImageScale (element) {
        if (!this.model.controlsBlockEnabled.scale)
            return null;

        return this.initScaleControl(element);
    }

    /**
     * Render "Rotate Image" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initImageRotate (element) {
        if (!this.model.controlsBlockEnabled.rotate)
            return null;

        return this.initRotateControl(element);
    }

    /**
     * Render "Fit|Fill Image" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initImageFitFill (element) {
        if (!this.model.controlsBlockEnabled.fit && !this.model.controlsBlockEnabled.fill)
            return null;

        const imageFitFillView = new ImageFittingView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(imageFitFillView, element);

        return imageFitFillView;
    }

    changeImage (e) {
        const input = e.target;
        let file = input.files[0];
        let regExp = /image\/.*/;

        if (file) {
            if (regExp.test(file.type)) {
                this.model.updateModelImages(file)
                    .then(() => {
                        if (input.value) {
                            input.value = '';
                        }
                        this.render();
                        this.model.selectElement();
                    });
            } else {
                //TODO show some note about not accepting other file types?
            }
        }
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     * @returns {ImageControlsView}
     */
    reset(e) {
        e.preventDefault();

        this.model.resetElement();
        this.render();

        return this;
    }

    removeImage () {
        this.model.deleteElement();
        app.main.navigateHome();
    }
}
