'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core.js';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel';
import { ItemsCollection } from '/{{%VERSION%}}/js/modules/Base/ItemsCollection';
import { BackStageWrapper } from '/{{%VERSION%}}/js/modules/Artboard/BackStageWrapper.js';
import { FrontStageWrapper } from '/{{%VERSION%}}/js/modules/Artboard/FrontStageWrapper.js';
import { ZoomView } from '/{{%VERSION%}}/js/modules/Controls/Zoom/ZoomView';
import { app } from '/{{%VERSION%}}/js/app.js';

export class ToolInstancePopup extends Abstract {
    constructor (options) {
        super(options);

        this.el = options.el;
        this.backStageElem = this.el.querySelector('.bct_tool_canvas_back');
        this.frontStageElem = this.el.querySelector('.bct_tool_canvas_front');
        this.scrollContainer = this.el.querySelector('.bct_tool_canvas_wrapper');
        this.zoomElement = this.el.querySelector('.ZoomView');

        this.backStage = null;
        this.frontStage = null;
        this.itemsCollection = null;
        this.origToolModel = null;
        this.opened = false;

        this.stageType = app.enums.TYPE.TOOL_POPUP;

        this.zoom = 1;
        this.zoomView = null;

        return this;
    }

    open (toolModel) {
        // init Stages
        this.stageSize = toolModel.attributes.size;
        if (!this.backStage && !this.frontStage) {
            this.backStage = new BackStageWrapper({
                type: this.stageType,
                el: this.backStageElem,
                size: { width: 0, height: 0 },
                fillColor: app.artboard.background.current
            });
            this.frontStage = new FrontStageWrapper({
                type: this.stageType,
                el: this.frontStageElem,
                size: this.stageSize,
                fillColor: app.artboard.background.current
            });

            // Hide special collab artboard image
            if (app.config.tools.collabConfig && app.config.tools.collabConfig.artboardImage
                && this.frontStage.backgroundImageNode) {
                this.frontStage.backgroundImageNode.hide();
            }

            this.initScrollEvents();
        }

        // init items collection
        if (!this.itemsCollection) {
            this.itemsCollection = new ItemsCollection([], {
                model: ItemModel,
                backStage: this.backStage,
                frontStage: this.frontStage
            });
        }

        // init Zoom View
        this.initZoom();

        // add tool to canvas
        this.addToolInstance(toolModel);

        this.el.style.backgroundColor = app.artboard.background.current;
        this.el.style.display = 'block';
        this.opened = true;
    }

    addToolInstance (toolModel) {
        let toolJson = toolModel.convertToJSON();
        switch (toolModel.type) {
            case app.enums.TOOL_TYPE.COLOR_BY_NUMBER:
            case app.enums.TOOL_TYPE.COLOR_BY_AREA:
                toolJson.position = { x: 0, y: 0 };
                toolJson.navigateAfterInit = false;
                toolJson.required = false;
                break;
        }

        this.itemsCollection.parseFromJson(toolJson);
        this.origToolModel = toolModel;
    }

    saveToolInstance () {
        const toolModel = this.itemsCollection.at(0);
        return new Promise( (resolve) => {
            switch (this.origToolModel.type) {
                case app.enums.TOOL_TYPE.COLOR_BY_NUMBER:
                case app.enums.TOOL_TYPE.COLOR_BY_AREA:
                    let num = 0;
                    const totalNum = toolModel.get('areas').length;

                    toolModel.get('areas').forEach((area) => {
                        const origArea = this.origToolModel.get('areas').find((orig) => orig.id === area.id);
                        if (origArea) {
                            this.origToolModel.setAreaImage(origArea, area.fill || null).then(() => {
                                num += 1;
                                if (num == totalNum) {
                                    this.origToolModel.redraw();
                                    resolve();
                                }
                            });
                        }
                    });
                    break;
                default:
                    resolve();
                    break;
            }
        });
    }

    initScrollEvents () {
        let start = { x: 0, y: 0 };
        this.frontStageElem.removeEventListener("touchstart", touchStart.bind(this));
        this.frontStageElem.removeEventListener("touchmove", touchMove.bind(this));
        this.frontStageElem.addEventListener("touchstart", touchStart.bind(this), false);
        this.frontStageElem.addEventListener("touchmove", touchMove.bind(this), false);


        function touchStart(event) {
            start.x = event.touches[0].pageX;
            start.y = event.touches[0].pageY;
        }

        function touchMove(event) {
            const offset = {
                x: start.x - event.touches[0].pageX,
                y: start.y - event.touches[0].pageY
            };
            const oldScroll = {
                x: this.scrollContainer.scrollLeft,
                y: this.scrollContainer.scrollTop,
            };
            const newScroll = {
                x: Math.max(0, Math.ceil(oldScroll.x + offset.x)),
                y: Math.max(0, Math.ceil(oldScroll.y + offset.y)),
            };
            if (oldScroll.x !== newScroll.x || oldScroll.y !== newScroll.y) {
                this.scrollContainer.scroll(newScroll.x, newScroll.y);
            }
        }
    }

    initZoom () {
        this.zoomView = new ZoomView({
            targetObj: this,
            stageSize: this.stageSize,
            minimumScale : 0.6,
            maximumScale : 50
        });
        this.zoomElement.parentNode.replaceChild(this.zoomView.el, this.zoomElement);
        this.zoomElement = this.zoomView.el;

        this.itemsCollection.minZoom = this.zoomView.minimumScale;
        this.itemsCollection.maxZoom = this.zoomView.maximumScale;
    }

    getZoomToFitScreen (step) {
        const maxSizePercent = 0.85;
        const maxSize = {
            width: this.el.clientWidth * maxSizePercent,
            height: this.el.clientHeight * maxSizePercent
        }
        const zoom = Math.min(maxSize.width / this.stageSize.width, maxSize.height / this.stageSize.height);
        return Math.floor(zoom / step) * step;
    }

    setZoom (zoom) {
        this.zoom = zoom;
        const newSize = {
            width: this.stageSize.width * zoom,
            height: this.stageSize.height * zoom
        };

        const newPos = {
            x: this.frontStage.stage.x() / this.frontStage.stage.scaleX() * zoom,
            y: this.frontStage.stage.y() / this.frontStage.stage.scaleY() * zoom
        };

        this.frontStage.stage.size(newSize);
        this.frontStage.stage.scale({ x: zoom, y: zoom });
        this.frontStage.stage.position(newPos);
        this.frontStage.stage.batchDraw();

        if (this.itemsCollection) {
            this.itemsCollection.updateTransformers();
        }

        // refresh css properties responsible for scroll
        const smallClassX = 'center-align-x';
        const smallClassY = 'center-align-y';
        if (this.scrollContainer.clientWidth > newSize.width) {
            this.scrollContainer.scrollLeft = 0;
            this.scrollContainer.classList.add(smallClassX);
        } else {
            this.scrollContainer.classList.remove(smallClassX);
        }
        if (this.scrollContainer.clientHeight > newSize.height) {
            this.scrollContainer.scrollTop = 0;
            this.scrollContainer.classList.add(smallClassY);
        } else {
            this.scrollContainer.classList.remove(smallClassY);
        }
    }

    close (saveChanges = true) {
        if (saveChanges) {
            this.saveToolInstance().then(() => this.destroy());
        } else {
            this.destroy();
        }
    }

    destroy () {
        if (this.itemsCollection) {
            if (this.itemsCollection.models.length) {
                this.itemsCollection.at(0).deleteElement({ silent: true });
                this.origToolModel = null;
            }

            this.itemsCollection.destroy();
            this.itemsCollection = null;
        }
        if (this.frontStage && this.backStage) {
            this.frontStage.destroy();
            this.frontStage = null;
            this.backStage.destroy();
            this.backStage = null;
        }

        if (this.zoomView) {
            this.zoomElement.innerHTML = '';
            this.zoomView = null;
        }

        this.el.style.display = 'none';
        this.opened = false;

        super.destroy();
    }
}
