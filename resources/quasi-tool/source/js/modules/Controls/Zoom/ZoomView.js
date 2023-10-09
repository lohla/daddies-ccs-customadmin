'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down.js';
import { SliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/SliderView.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Zoom/ZoomView.html';

export class ZoomView extends View {
    initialize (options) {
        this.targetObj = options.targetObj;
        this.importTemplate = template;
        this.className = 'ZoomView bct_canvas_tool bct_canvas_zoom';

        this.percentFactor = options.percentFactor || 1; //easier to maintain values for slider
        this.minimumScale = options.minimumScale || 0;
        this.maximumScale = options.maximumScale || 10;

        // Fix maximum scale for mobile devices (max canvas size is 1448x1448)
        if (app.main.isMobile()) {
            const maxSize = (1448 * screen.width / window.innerWidth) / 2; // two canvases on the page
            const stageSize = options.stageSize || { width: 0, height: 0  };
            const maxScale = Math.sqrt(maxSize * maxSize / (stageSize.width * stageSize.height));
            if (maxScale < this.maximumScale) {
                this.maximumScale = Math.floor(maxScale * 10 - 1) / 10;
                if (this.minimumScale > (this.maximumScale / 2)) {
                    this.minimumScale = (this.maximumScale / 2);
                }
            }
        }
        this.singleStepValue = (this.maximumScale - this.minimumScale) * this.percentFactor / 100; // single step - 1% zoom

        this.sliderView = null;
        this.dropdown = null;
        this.isNotActiveSlider = true;
        this._initialFitToScreenDone = false;

        this.render().then(() => {
            if (!this._initialFitToScreenDone) {
                this.fitToScreen();
            }
        });

        return this;
    }

    render () {
        return this.template('ZoomView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.initDropdown();
        }, console.error.bind(console));
    }

    initDropdown () {
        this.dropdown = new UiDropdown(this.el, {
            onOpen: () => {
                if (!this.sliderView) {
                    this.initZoomSlider();
                } else {
                    this.sliderView.render();
                }
                this.isNotActiveSlider = false;
            },
            onClose: () => {
                if (this.sliderView) {
                    this.sliderView.destroySlider();
                }
                this.isNotActiveSlider = true;
            }
        });
    }

    initZoomSlider () {
        this.sliderView = new SliderView({
            enableSliderInput : false,
            maximumValue : this.maximumScale * this.percentFactor,
            minimumValue : this.minimumScale * this.percentFactor,
            currentValue : this.targetObj.zoom * this.percentFactor, //100% - normal zoom
            singleStepValue : this.singleStepValue * this.percentFactor,
            delay: 5
        });
        this.el.querySelector('.ZoomHandlerView').appendChild(this.sliderView.el);

        this.listenTo(this.sliderView, 'change:currentValue', this.setZoom.bind(this));
        this.sliderView.el.addEventListener('wheel', this.wheelHandler.bind(this));
    }

    wheelHandler (e) {
        if (!this.isNotActiveSlider) {
            const delta = Math.sign(e.deltaY) * -1; //+1 -> scroll up, -1 -> scroll down
            this.sliderView.currentValue += delta * this.singleStepValue;
            return false;
        }
    }

    setZoom (percent, useAnimation = true) {
        const zoom = percent / this.percentFactor;
        const currentZoom = this.targetObj.zoom;

        if (zoom === currentZoom)
            return;

        // Apply animation only when zoom is changed significantly
        const bigZoomDiff = Math.abs(zoom-currentZoom) / this.singleStepValue > 5;
        this.targetObj.setZoom(zoom, useAnimation && bigZoomDiff);
    }

    getZoom () {
        return this.sliderView ?
            this.sliderView.currentValue / this.percentFactor :
            this.targetObj.zoom;
    }

    fitToScreen (fitWorkingArea = false, useAnimation = false) {
        const step = this.singleStepValue / this.percentFactor;
        const zoomParams = Object.assign(
            { min: this.minimumScale, max: this.maximumScale },
            (this.targetObj.frontStage ? this.targetObj.frontStage.getMinMaxZoom(false) : null)
        );
        let properScale = this.targetObj.getZoomToFitScreen(step, fitWorkingArea);

        if (properScale < zoomParams.min) {
            properScale = zoomParams.min;
        } else if (properScale > zoomParams.max) {
            properScale = zoomParams.max;
        }

        const zoom = properScale * this.percentFactor;
        this.setZoom(zoom, useAnimation);
        if (this.sliderView && this.sliderView.currentValue !== zoom) {
            this.sliderView.currentValue = zoom;
        }
        this._initialFitToScreenDone = true;
    }

    remove () {
        if (this.sliderView) {
            this.sliderView.el.removeEventListener('wheel', this.wheelHandler.bind(this));
            this.sliderView.remove();
            this.sliderView = null;
        }
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }

        super.remove();
    }
}
