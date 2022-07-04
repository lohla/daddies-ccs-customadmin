'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseStageWrapper } from './BaseStageWrapper.js';
import { Stage, Layer, Rect } from 'konva';

export class FrontStageWrapper extends BaseStageWrapper {
    constructor (options) {
        super(options);

        return this;
    }
    initStage (size) {
        const area = this.getWorkingArea();
        const stage = new Stage({
            height: area.height,
            width: area.width,
            x: area.x,
            y: area.y,
            container: this.el
        });

        return stage;
    }
    initLayer () {
        return new Layer({
            clipFunc: (ctx) => { this.setStageShape(ctx); }
        });
    }
    getWorkingArea () {
        const activeTab = app.config.tabs && app.tabsCollection ? app.tabsCollection.activeTabModel.get('name') : null;
        let obj = app.data.getWorkingArea(this.type, this.size, activeTab);

        if (!obj) {
            obj = super.getWorkingArea();
        }

        return obj;
    }
    getBackgroundShape () {
        const area = this.getWorkingArea();
        return new Rect({
            x: 0,
            y: 0,
            fill: this.fillColor,
            width: area.width,
            height: area.height
        });
    }
    setStageShape (ctx) {
        const area = this.getWorkingArea();
        if (typeof (area.clipFunc) === 'function') {
            area.clipFunc(ctx, this);
        } else {
            // Draw full working area size clip path
            ctx.fillStyle = 'rgba(0, 0, 0, 0)';
            ctx.rect(0, 0, area.width, area.height);
            ctx.fill();
        }
    }
}
