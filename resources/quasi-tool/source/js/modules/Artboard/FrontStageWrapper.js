'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { BaseStageWrapper } from './BaseStageWrapper';
import { FrontStagePlacement } from './FrontStagePlacement';
import { CollabStageWrapper } from '/{{%VERSION%}}/js/modules/Collaboration/Collab';
import { Stage, Layer, Rect, Group } from 'konva';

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
        this.placements = [];
        const workingArea = this.getWorkingArea();

        const layer = new Layer({
            clipFunc: (ctx) => {
                this.setStageShape(ctx);
            }
        });

        this.setPlacements(workingArea, layer);

        return layer;
    }

    getWorkingArea () {
        const activeTab = app.main.getActiveTabName();
        let obj = app.data.getWorkingArea(this.type, this.size, activeTab);

        if (!obj) {
            obj = super.getWorkingArea();
        }

        return obj;
    }

    setStageShape (ctx) {
        const workingArea = this.getWorkingArea();
        if (typeof (workingArea.clipFunc) === 'function') {
            workingArea.clipFunc(ctx, this);
        } else {
            // Draw full working area size clip path
            ctx.fillStyle = 'rgba(0, 0, 0, 0)';
            ctx.rect(0, 0, workingArea.width, workingArea.height);
            ctx.fill();
        }
    }

    getMinMaxZoom (useDefault = false) {
        const activeTab = app.main.getActiveTabName();
        return app.data.getMinMaxZoom(this.type, useDefault, activeTab);
    }

    getBackgroundShape () {
        // No background for product patches
        if (this.placements.length)
            return null;

        const workingArea = this.getWorkingArea();
        return new Rect({
            x: 0,
            y: 0,
            width: workingArea.width,
            height: workingArea.height,
            fill: this.fillColor
        });
    }

    setBackground () {
        // No background for product patches
        if (!this.background)
            return null;

        const backgroundGroup = new Group();
        this.layer.add(backgroundGroup);
        backgroundGroup.zIndex(0);
        if (this.background) {
            backgroundGroup.add(this.background);
        }

        // Create additional background node for Special Collaboration image
        if (app.config.tools.collabConfig && app.config.tools.collabConfig.artboardImage) {
            this.backgroundImageNode = this.getBackgroundShape();
            backgroundGroup.add(this.backgroundImageNode);

            new CollabStageWrapper({
                node: this.backgroundImageNode
            });
        } else {
            this.backgroundImageNode = null;
        }
    }

    setBackgroundColor (color) {
        if (this.background) {
            super.setBackgroundColor(color);
        } else if (this.placements.length) {
            // Set background color for each placement
            this.placements.forEach((placement) => {
                placement.setBackgroundColor(color);
            });
            this.fillColor = color;
            this.layer.batchDraw();
        }
    }

    /**
     * Get available placements
     * @param {boolean} emptyOnly
     * @return {FrontStagePlacement[]}
     */
    getPlacements (emptyOnly = false) {
        const placements = this.placements || [];

        return emptyOnly ?
            placements.filter((p) => { return p.isEmpty(); }) :
            placements;
    }

    /**
     * Get first empty placement
     * @return {FrontStagePlacement|null}
     */
    getFirstAvailablePlacement () {
        const availablePlacements = this.getPlacements(true);
        return availablePlacements.length ? availablePlacements[0] : null
    }

    /**
     * Set new placements based on workingArea
     * @param {Object} workingArea
     * @param {Layer} layer
     */
    setPlacements (workingArea, layer) {
        const placements = this.getPlacements();

        if (placements.length) {
            placements.forEach((placement) => {
                placement.destroy();
            });
            this.placements = [];
        }

        if ((workingArea.placements || []).length) {
            workingArea.placements.forEach((placeConfig) => {
                const placement = new FrontStagePlacement(placeConfig, {
                    backgroundColor: this.fillColor
                });
                layer.add(placement);
                this.placements.push(placement);
            });
        }
    }

    /**
     * Highlight placements
     * @param {Array|null} names
     * @param {Boolean} editMode
     * @param {Boolean} light
     */
    highlightPlacements (names, editMode = false, light = false) {
        const placements = this.getPlacements();
        const color = editMode || !light ? '#000000' : '#989898';

        placements.forEach((placement) => {
            if ((names || []).indexOf(placement.name()) !== -1) {
                placement.highlight(color, editMode);
            } else {
                placement.unhighlight();
            }
        });
    }

    /**
     * Un-highlight placements
     * @param {Array|null} names
     */
    unhighlightPlacements (names = null) {
        const placements = this.getPlacements();

        placements.forEach((placement) => {
            if (!(names || []).length || names.indexOf(placement.name()) !== -1) {
                placement.unhighlight();
            }
        });
    }

    refresh () {
        const workingArea = this.getWorkingArea();

        // refresh working area background & size
        if (this.background) {
            this.background.size({
                width: workingArea.width,
                height: workingArea.height
            });
        }

        // refresh placements
        this.setPlacements(workingArea, this.layer);

        this.trigger('refresh');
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

    destroy () {
        const placements = this.getPlacements();

        if (placements.length) {
            placements.forEach((placement) => {
                placement.destroy();
            });
            this.placements = [];
        }

        super.destroy();
    }
}
