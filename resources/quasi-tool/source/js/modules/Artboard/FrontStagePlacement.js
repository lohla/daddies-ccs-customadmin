'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { Group, Rect, Image } from 'konva';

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
        this.deleteBtn = null;
        this.items = [];

        this.initBackgroundNode();

        return this;
    }

    /**
     * Init Konva.Rect for filling placeholder with background color
     */
    initBackgroundNode () {
        this.backgroundNode = new Rect({
            name: this.name() + '-bg',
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
     * Init Konva.Rect for filling placeholder with background color
     */
    initDeleteButton () {
        const img = "data:image/svg+xml,%3C%3Fxml version='1.0' %3F%3E%3Csvg version='1.1' viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23e52828'%3E%3Cpath d='M89.4,100l26.2,347.9c2.5,32.5,29.6,58.1,60.7,58.1h159.3c31.1,0,58.2-25.6,60.7-58.1L422.6,100H89.4z M190.1,460.8 c0.3,7.1-5.1,12.7-12,12.7s-12.7-5.7-13.1-12.7l-14.6-296.6c-0.5-9.6,5.7-17.4,13.8-17.4s14.9,7.8,15.3,17.4L190.1,460.8z M268.5,460.8c0,7.1-5.7,12.7-12.5,12.7s-12.5-5.7-12.5-12.7l-2-296.6c-0.1-9.6,6.4-17.4,14.5-17.4c8.1,0,14.6,7.8,14.5,17.4 L268.5,460.8z M346.9,460.8c-0.3,7.1-6.2,12.7-13.1,12.7s-12.2-5.7-12-12.7l10.6-296.6c0.3-9.6,7.2-17.4,15.3-17.4 c8.1,0,14.3,7.8,13.8,17.4L346.9,460.8z'/%3E%3Cpath d='M445.3,82.8H66.7v0c-1.8-21.1,10.7-38.4,27.9-38.4h322.9C434.6,44.4,447.1,61.8,445.3,82.8L445.3,82.8z' /%3E%3Cpath d='M324.3,58.6H187.7l-0.2-7.8C186.7,26.3,202.1,6,221.9,6h68.3c19.7,0,35.1,20.3,34.4,44.7L324.3,58.6z' /%3E%3C/g%3E%3C/svg%3E";
        const size = { width: 18, height: 18 };
        const pos = {
            x: -size.width,
            y: this.y() + (this.height() - size.height) / 2
        };
        if (this.x() > app.artboard.backStage.size.width / 2) {
            pos.x = app.artboard.backStage.size.width;
        }

        Image.fromURL(img, (deleteImg) => {
            if (this.deleteBtn)
                this.removeDeleteButton();

            this.deleteBtn = deleteImg;

            this.deleteBtn.size(size);
            this.deleteBtn.position(pos);
            this.deleteBtn.on('click tap', this.clear.bind(this));

            app.artboard.backStage.layer.add(this.deleteBtn);
            app.artboard.backStage.stage.batchDraw();
        });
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
        if (this.backgroundNode) {
            this.backgroundNode.strokeEnabled(true);
            this.backgroundNode.stroke(color);
            this.backgroundNode.dashEnabled(true);
        }

        if (editMode && !this.deleteBtn) {
            this.initDeleteButton();
        } else if (!editMode && this.deleteBtn) {
            this.removeDeleteButton();
        }

        this.getLayer().batchDraw();
    }

    /**
     * Un-highlight placeholder with dashed border
     */
    unhighlight () {
        if (this.backgroundNode) {
            this.backgroundNode.strokeEnabled(false);
            this.backgroundNode.dashEnabled(false);
            this.getLayer().batchDraw();
        }
        this.removeDeleteButton();
    }

    /**
     * Init Konva.Rect for filling placeholder with background color
     */
    removeDeleteButton () {
        if (this.deleteBtn) {
            const stage = this.deleteBtn.getStage();
            this.deleteBtn.destroy();
            this.deleteBtn = null;

            if (stage) {
                stage.batchDraw();
            }
        }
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
        this.removeDeleteButton();

        this.items.forEach((item) => {
            item.deleteElement();
        });
        this.items = [];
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
        this.clear();
        this.destroyChildren();
        this.backgroundColor = null;
        this.backgroundNode = null;

        super.destroy();
    }
}
