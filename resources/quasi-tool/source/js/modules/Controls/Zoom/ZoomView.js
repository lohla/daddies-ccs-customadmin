'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { VerticalSliderView } from '/{{%VERSION%}}/js/modules/Controls/Slider/VerticalSliderView.js';
import template from '/{{%VERSION%}}/html/templates/ZoomView.html';
import { throttle } from 'underscore';

export class ZoomView extends View {
    initialize (options) {
        this.targetObj = options.targetObj;
        this.importTemplate = template;
        this.className = 'ZoomView bct_canvas_zoom';

        this.percentFactor = options.percentFactor || 5; //easier to maintain values for slider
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
        this.singleStepValue = (this.maximumScale - this.minimumScale) * this.percentFactor / 100; // single step - 5% zoom

        this.verticalSliderView = new VerticalSliderView({
            enableSliderInput : false,
            maximumValue : this.maximumScale * this.percentFactor,
            minimumValue : this.minimumScale * this.percentFactor,
            currentValue : (1) * this.percentFactor, //100% - normal zoom
            singleStepValue : this.singleStepValue * this.percentFactor
        });
        this.listenTo(this.verticalSliderView, 'change:currentValue', throttle((zoom) => { this.setZoom(zoom); }, 20, { leading: false}) );
        this.verticalSliderView.el.addEventListener('wheel', this.wheelHandler.bind(this));

        this.isNotActiveSlider = true;
        this.lastDistance = null;
        this.globalListener = void 0;

        this.events = {
            'click .bct_canvas_zoom_icon' : 'toggleZoomSlider'
        };

        this.render().then(() => {
            this.fitToScreen();
        });

        return this;
    }
    render () {
        return this.template('ZoomView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.el.querySelector('.ZoomHandlerView').appendChild(this.verticalSliderView.el);
        }, console.error.bind(console));
    }

    /**
     * Show Vertical Zoom slider & add a global listener for closing the slider on outer click
     * Render Vertical Slider (this functionality need here because we use one zoomView for both desktop & mobile )
     */
    showZoomSlider() {
        this.el.classList.add('active');
        this.verticalSliderView.render();
        this.isNotActiveSlider = false;
        this.addGlobalListeners();
    }

    /**
     * Hide Vertical Zoom slider & detach global listeners
     */
    hideZoomSlider() {
        this.el.classList.remove('active');
        this.verticalSliderView.destroySlider();
        this.isNotActiveSlider = true;
        this.removeGlobalListeners();
    }

    toggleZoomSlider() {
        if(this.isNotActiveSlider) {
            this.showZoomSlider();
        } else  {
            this.hideZoomSlider();
        }
    }

    addGlobalListeners() {
        this.globalListener = this.toggleVisibility.bind(this);
        document.body.addEventListener('mouseup', this.globalListener);
    }

    removeGlobalListeners() {
        if ( this.globalListener ) {
            document.body.removeEventListener('mouseup', this.globalListener);
            this.globalListener = void 0;
        }
    }

    toggleVisibility(e) {
        if(!this.isChildElement(e)) {
            this.hideZoomSlider();
        }
    }

    isChildElement(e) {
        return e.target === this.el || this.el.contains(e.target);
    }

    wheelHandler (e) {
        if (!this.isNotActiveSlider) {
            const delta = Math.sign(e.deltaY) * -1; //+1 -> scroll up, -1 -> scroll down
            this.verticalSliderView.currentValue += delta * this.singleStepValue;
            return false;
        }
    }

    setZoom (percent) {
        const zoom = percent / this.percentFactor;
        this.targetObj.setZoom(zoom);
    }
    getZoom () {
        return this.verticalSliderView.currentValue / this.percentFactor;
    }
    fitToScreen () {
        const step = this.singleStepValue / this.percentFactor;
        let properScale = this.targetObj.getZoomToFitScreen(step);

        if (properScale < this.minimumScale) {
            properScale = this.minimumScale;
        } else if (properScale > this.maximumScale) {
            properScale = this.maximumScale;
        }

        this.verticalSliderView.currentValue = properScale * this.percentFactor;
    }
}
