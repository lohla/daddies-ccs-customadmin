'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core.js';
import { Stage, Layer } from 'konva';
import { app } from '/{{%VERSION%}}/js/app.js';

export class BaseStageWrapper extends Abstract {
    constructor (options) {
        super(options);
        this.type = options.type;
        this.el = options.el;
        this.size = options.size;
        this.defaultFillColor = options.defaultFillColor || '#FFFFFF';
        this.fillColor = options.fillColor || this.defaultFillColor;
        this.placements = [];

        this.stage = this.initStage(this.size);
        this.layer = this.initLayer();
        this.stage.add(this.layer);
        this.background = this.getBackgroundShape();
        this.backgroundImageFunc = this.getBackgroundImageFunc();
        this.setBackground();

        return this;
    }
    initStage (size) {
        return new Stage({
            height: size.height,
            width: size.width,
            container: this.el
        });
    }
    initLayer () {
        return new Layer();
    }
    getWorkingArea () {
        return {
            x: 0,
            y: 0,
            width: this.size.width,
            height: this.size.height
        };
    }
    getBackgroundShape () {
        return null;
    }
    getBackgroundImageFunc () {
        return null;
    }
    setBackground () {
        if (this.background) {
            this.layer.add(this.background);
        }
    }
    setBackgroundColor (color) {
        if (this.background) {
            this.fillColor = color;
            this.background.setAttr('fill', color);
            this.background.getLayer().batchDraw();
        }
    }

    clearBackgroundColor () {
        this.setBackgroundColor(this.defaultFillColor);
    }
    addElement (element) {
        this.layer.add(element);
    }
    clear () {
        this.layer.destroyChildren();
        this.layer.batchDraw();
    }

    destroy() {
        this.stage.destroy();
        this.layer.destroy();

        super.destroy();
    }
}
