'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { BaseStageWrapper } from './BaseStageWrapper';
import { FrontStagePlacement } from './FrontStagePlacement';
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
        this.placements = {};
        const area = this.getWorkingArea();

        const layer = new Layer({
            clipFunc: (ctx) => {
                this.setStageShape(ctx, area);
            }
        });

        if ((area.placements || []).length) {
            area.placements.forEach((placeConfig) => {
                const placement = new FrontStagePlacement(placeConfig, {
                    backgroundColor: this.fillColor
                });
                layer.add(placement);
                this.placements[placeConfig.name] = placement;
            });
        }

        return layer;
    }

    getWorkingArea () {
        const activeTab = app.config.tabs && app.tabsCollection ? app.tabsCollection.activeTabModel.get('name') : null;
        let obj = app.data.getWorkingArea(this.type, this.size, activeTab);

        if (!obj) {
            obj = super.getWorkingArea();
        }

        return obj;
    }

    /**
     * Get available placements
     * @param {boolean} emptyOnly
     * @return {FrontStagePlacement[]}
     */
    getPlacements (emptyOnly = false) {
        const placements = Object.values(this.placements || {});

        return emptyOnly ?
            placements.filter((p) => { return !p.isEmpty(); }) :
            placements;
    }

    setStageShape (ctx, area) {
        if (typeof (area.clipFunc) === 'function') {
            area.clipFunc(ctx, this);
        } else {
            // Draw full working area size clip path
            ctx.fillStyle = 'rgba(0, 0, 0, 0)';
            ctx.rect(0, 0, area.width, area.height);
            ctx.fill();
        }
    }

    getBackgroundShape () {
        // No background for product patches
        if (Object.keys(this.placements).length)
            return null;

        const area = this.getWorkingArea();
        return new Rect({
            x: 0,
            y: 0,
            width: area.width,
            height: area.height,
            fill: this.fillColor
        });
    }

    setBackgroundColor (color) {
        if (this.background) {
            super.setBackgroundColor(color);
        } else if (Object.keys(this.placements).length) {
            // Set background color for each placement
            Object.values(this.placements).forEach((placement) => {
                placement.setBackgroundColor(color);
            });
            this.fillColor = color;
            this.layer.batchDraw();
        }
    }

    clear () {
        const placements = this.getPlacements();
        if (placements.length) {
            placements.forEach((placement) => {
                placement.clear();
            });
        }

        super.clear();
    }
}
