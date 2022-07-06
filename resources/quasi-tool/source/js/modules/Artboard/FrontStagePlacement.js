'use strict';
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
     * Highlight placeholder with dashed border
     * @param {String} color Dashed border color
     */
    highlight (color = '#000000') {
        if (!color) {
            this.backgroundNode.strokeEnabled(false);
            this.backgroundNode.dashEnabled(false);
        } else {
            this.backgroundNode.strokeEnabled(true);
            this.backgroundNode.stroke(color);
            this.backgroundNode.dashEnabled(true);
        }
        this.getLayer().batchDraw();
    }

    /**
     * Append new element to the placeholder
     * @param {Konva.Node} element
     */
    addElement (element) {
        this.add(element);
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
        this.getLayer().batchDraw();
    }

    /**
     * Remove all children and destroy placeholder
     */
    destroy () {
        this.destroyChildren();
        super.destroy();
    }
}
