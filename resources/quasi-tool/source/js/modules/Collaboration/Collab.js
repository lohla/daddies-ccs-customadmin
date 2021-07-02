'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import {Abstract} from '/{{%VERSION%}}/js/core/core';

export class CollabStageWrapper extends Abstract {
    constructor(options) {
        super(options);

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
        const frontStage = app.artboard.frontStage;
        const workingArea = frontStage.getWorkingArea();
        const scale = Math.max(workingArea.width / image.width, workingArea.height / image.height);
        const scaleRound = Math.round(scale * 1000) / 1000;

        if (image) {
            frontStage.background.fillPriority('pattern');
            frontStage.background.fillPatternRepeat('no-repeat');
            frontStage.background.fillPatternX(0);
            frontStage.background.fillPatternY(0);
            frontStage.background.fillPatternImage(image);
            frontStage.background.fillPatternScale({ x: scaleRound, y: scaleRound });

            frontStage.layer.batchDraw();
            frontStage.background.cache({
                pixelRatio: Math.ceil(app.artboard.getAbsolutePixelRatio())
            });
        }
    }
}
