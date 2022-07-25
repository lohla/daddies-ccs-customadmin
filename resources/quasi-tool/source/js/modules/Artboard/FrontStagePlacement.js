'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { Group, Rect } from 'konva';

export class FrontStagePlacement extends Group {

    /**
     * Constructor for a new FrontStagePlacement.
     *
     * @param {Object} config The configuration see https://konvajs.org/api/Konva.Group.html#toc1__anchor.
     * @param {Object} options Additional options
     * @param {String|null} options.backgroundColor   Background color hex-code
     */
    constructor (config, options) {
        super(config);

        this.backgroundColor = options.backgroundColor;
        this.backgroundNode = null;
        this.items = [];

        this.initBackgroundNode();

        return this;
    }

    /**
     * Init Konva.Rect for filling placeholder with background color
     */
    initBackgroundNode () {
        this.backgroundNode = new Rect({
            name: this._getBackgroundNodeName(),
            x: 0,
            y: 0,
            width: this.width(),
            height: this.height(),
            fill: this.backgroundColor,
            strokeEnabled: false,
            strokeWidth: 1.25,
            dashEnabled: false,
            dash: [3.75, 1.5]
        });
        this.add(this.backgroundNode);
        this.backgroundNode.zIndex(0);
    }

    /**
     * Background node name
     * @return {String}
     * @private
     */
    _getBackgroundNodeName () {
        return this.name() + '-bg';
    }

    /**
     * Fill placeholder with new background color
     * @param {String} color New background color
     */
    setBackgroundColor (color) {
        if (this.backgroundNode && this.backgroundColor !== color) {
            this.backgroundNode.fill(color);
            this.backgroundColor = color;
        }
    }

    /**
     * Return information about the placement size and its position relative to the viewport
     * @return {{top: *, left: *, bottom: *, right: *}}
     */
    getBoundingClientRect () {
        const stage = this.getStage();
        const stagePos = stage.container().getBoundingClientRect();
        const nodePos = this.getClientRect();
        return {
            left: nodePos.x + stagePos.x,
            top: nodePos.y + stagePos.y,
            right: nodePos.x + stagePos.x + nodePos.width,
            bottom: nodePos.y + stagePos.y + nodePos.height,
            width: nodePos.width,
            height: nodePos.height
        };
    }

    /**
     * Highlight placement with dashed border, set controls visibility
     * @param {String} color Dashed border color
     * @param {Boolean} editMode Flag defines controls visibility
     */
    highlight (color = '#000000', editMode = false) {
        this.backgroundNode.strokeEnabled(true);
        this.backgroundNode.stroke(color);
        this.backgroundNode.dashEnabled(true);
        this.getLayer().batchDraw();
    }

    /**
     * Un-highlight placeholder with dashed border
     */
    unhighlight () {
        this.backgroundNode.strokeEnabled(false);
        this.backgroundNode.dashEnabled(false);
        this.getLayer().batchDraw();
    }

    /**
     * Add new element to the placeholder
     * @param {ItemModel} item
     */
    addItem (item) {
        this.items.push(item);

        return true;
    }

    /**
     * Remove element from the placeholder
     * @param {ItemModel} item
     */
    removeItem (item) {
        var itemToRemove = this.items.find((data) => {
            return data.get('frontStageItem') === item.get('frontStageItem');
        });
        if (itemToRemove) {
            const index = this.items.indexOf(itemToRemove);
            if (index > -1) {
                this.items.splice(index, 1);
                return true;
            }
        }

        return false;
    }

    /**
     * Check placement doesn't contain any items
     * @return {boolean}
     */
    isEmpty () {
        return !this.items.length;
    }

    /**
     * Clear all placeholder elements (except background)
     */
    clear () {
        this.getChildren().forEach((child) => {
            if (child !== this.backgroundNode) {
                child.destroy();
            }
        });
        this.items = [];
        this.getLayer().batchDraw();
    }

    /**
     * Converts placement items to the result image(s)
     * @param {String} guid Unique identifier
     * @param {Number} pixelRatio Quality (or pixel ratio) of the result image
     * @param {Boolean} final Flag defines artboard will be destroyed after convert
     * @return {Array<Object>}
     */
    convertToImage ( guid, pixelRatio, final = false) {
        if (this.isEmpty())
            return null;

        const tabName = app.main.getActiveTabName();
        return this.items.map((item) => {
            let result = {
                name: (tabName ? (tabName + '-') : '') + this.name() + '-' + guid + '.png',
                src: ''
            }
            if (typeof item.convertToImage === 'function') {
                result.src = item.convertToImage();
            } else {
                result.src = item.get('frontStageItem').toDataURL({
                    pixelRatio: pixelRatio
                });
            }

            return result;
        });
    }

    /**
     * Remove all children and destroy placeholder
     */
    destroy () {
        this.destroyChildren();
        this.backgroundColor = null;
        this.backgroundNode = null;
        this.items = [];

        super.destroy();
    }
}
