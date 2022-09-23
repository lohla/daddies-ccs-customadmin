'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import {Abstract} from '/{{%VERSION%}}/js/core/core';

export class CollabStageWrapper extends Abstract {
    constructor(options) {
        super(options);

        this.backgroundNode = options.node || app.artboard.frontStage.background;
        this.loadCollabBgImage();

        return this;
    }

    /**
     * Load FrontStage background Image and append to the canvas
     */
    loadCollabBgImage() {
        let image = new Image();

        image.onload = () => this.setFrontStageImage(image);
        image.crossOrigin = 'Anonymous';
        image.src = app.config.tools.collabConfig.artboardImage;
    }

    /**
     * Add image to the canvas and re-draw the board
     * @param {Element} image
     */
    setFrontStageImage(image) {
        const nodeSize = this.backgroundNode.size();
        const scale = Math.max(nodeSize.width / image.width, nodeSize.height / image.height);
        const scaleRound = Math.ceil(scale * 1000) / 1000;

        if (image) {
            this.backgroundNode.fillPriority('pattern');
            this.backgroundNode.fillPatternRepeat('no-repeat');
            this.backgroundNode.fillPatternX(0);
            this.backgroundNode.fillPatternY(0);
            this.backgroundNode.fillPatternImage(image);
            this.backgroundNode.fillPatternScale({ x: scaleRound, y: scaleRound });

            this.backgroundNode.getLayer().batchDraw();
            this.backgroundNode.cache({
                pixelRatio: Math.ceil(app.artboard.getAbsolutePixelRatio())
            });
        }
    }
}
