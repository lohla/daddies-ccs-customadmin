'use strict';
import { Collection } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';

export class ItemsCollection extends Collection {
    initialize (models, options) {
        this.setFrontBackStage(options.backStage, options.frontStage);
        this.setTransformers(null, null);
        this.allRendered = true;
        this.renderedComponents = [];
        this.redrawTimetout = 0;

        this.on('remove', this.redrawCanvas, this);
        this.on('remove', this.removeTransformers, this);
        this.on('sort', this.handleSort, this);
        return this;
    }

    /**
     * Assign Front and Back stages
     * @param {BackStageWrapper} backStage
     * @param {FrontStageWrapper} frontStage
     */
    setFrontBackStage (backStage, frontStage) {
        if (this.backStage) {
            this.backStage.stage.off('click tap');
        }

        this.backStage = backStage;
        this.frontStage = frontStage;

        this.backStage.stage.on('click tap', (e) => { this.handleBackStageClick(e);});
    }

    restoreSavedData (savedData) {
        this.allRendered = false;
        this.renderedComponents = [];

        savedData.forEach((item) => {
            this.parseFromJson(item);
        });
        this.sortLayersAfterRendering();
    }

    parseFromJson (data) {
        const modelPromise = app.toolHandler.parseFromJson(data, this);
        if (modelPromise) {
            this.renderedComponents.push(modelPromise);
        }
    }

    /**
     * Sort Layers based on zIndex & redraw application
     */
    sortLayersAfterRendering() {
        if (this.renderedComponents.length) {
            Promise.all(this.renderedComponents)
                .then(() => {
                    this.models.sort((a, b) => {
                        const order1 = a.additionalConfig ? a.additionalConfig.zIndex : (a.get('backStageItem') ? a.get('backStageItem').zIndex() : 0);
                        const order2 = b.additionalConfig ? b.additionalConfig.zIndex : (b.get('backStageItem') ? b.get('backStageItem').zIndex() : 0);
                        return (order1 < order2) ? 1 : -1;
                    });
                    this.handleSort();
                    this.trigger('reset');
                    return this;
                })
                .then(() => {
                    this.allRendered = true;
                    this.trigger('items:rendered');
                });
        } else {
            this.allRendered = true;
            this.trigger('items:rendered');
        }
    }

    handleBackStageClick (e) {
        if (e.target === this.backStage.stage) {
            this.removeTransformers();

            app.artboard.trigger('destroyPinch');

            // Navigate to the homepage except specific pages
            const skipRoutes = [ app.router.ROUTE_PATH.MAIN ];
            if (app.router.ROUTE_PATH.hasOwnProperty('CREATIONS')) {
                skipRoutes.push(app.router.ROUTE_PATH.CREATIONS);
            }
            if (skipRoutes.indexOf(app.router.currentRoute) === -1) {
                app.main.navigateHome();
            }
        }
    }

    getTransformers () {
        const transformers = [
            this.backTransformer,
            this.frontTransformer
        ];

        return transformers.filter(tran => tran != null);
    }
    setTransformers (backTransformer, frontTransformer) {
        this.backTransformer = backTransformer;
        this.frontTransformer = frontTransformer;
    }
    updateTransformers () {
        this.getTransformers().forEach((trans) => trans.forceUpdate());
    }
    removeTransformers (skipRedraw) {
        const transformers = this.getTransformers();

        transformers.forEach((transf) => {
            transf.trigger('customDestroy');
            transf.destroy();
        });
        this.setTransformers(null, null);

        if (!skipRedraw) {
            this.redrawCanvas();
        }
    }

    redrawCanvas () {
        window.clearTimeout(this.redrawTimetout);
        this.redrawTimetout = window.setTimeout(() => {
            this.backStage.stage.batchDraw();
            this.frontStage.stage.batchDraw();
        }, app.main.isMobile() ? 10 : 0);
    }
    handleSort () {
        this.removeTransformers(true);

        let index = this.models.length - 1;
        this.models.forEach((model) => { //basically a this.invoke call
            model.setZIndex(index);
            --index;
        });
        this.redrawCanvas();
    }
    clear () {
        const models = [...this.models];
        models.forEach((model) => {
            if(model.required) {
                model.resetElement(true);
            } else {
                model.deleteElement({ silent: true });
            }
        });
    }
    convertToJSON () {
        const models = [...this.models];
        return models.map((model) => model.convertToJSON() );
    }

    addMethod () {
        return Array.prototype.unshift;
    }

    destroy () {
        this.backStage.stage.off('click tap');

        super.destroy();
    }
}
