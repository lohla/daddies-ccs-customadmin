'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { TextModel } from '/{{%VERSION%}}/js/modules/AddText/TextModel.js';
import { TextPath } from 'konva';

export class EmbroideryTextModel extends TextModel {
    initialize (options) {
        super.initialize({
            type: app.enums.TOOL_TYPE.EMBROIDERY_TEXT,
            additionalConfig: options.additionalConfig,
            draggable: false,
            transformer: {
                enabled: true,
                config: {
                    rotateEnabled: false,
                    resizeEnabled: false,
                    removeEnabled: true
                }
            }
        });

        return this;
    }

    /**
     * Callback fired after Text is initialized and added
     */
    afterInitialization () {
        super.afterInitialization();

        /* FIX HERE - situation when custom fonts are loaded later */
        window.setTimeout(() => {
            this.referenceUpdate('size', { width: null, height: null });
            this.setText(this.get('name'));
            this.adjustTextEffectNode();
        }, 0);
    }

    /**
     * Bind model events
     */
    bindEvents () {
        super.bindEvents();
        this.on('set:textEffect', this.setTextEffect, this);
    }

    /**
     * Get parameters for the Text node
     * @return {Object}
     */
    getInitialTextConfig() {
        const config = Object.assign(super.getInitialTextConfig(), {
            align: 'center',
            verticalAlign: 'middle',
            wrap: 'nowrap'
        });

        return config;
    }

    referenceUpdate (method, value) {
        super.referenceUpdate(method, value);
        this.centerElement();

        const textStageData = this.get('textStageData') || [];
        if (textStageData.length) {
            textStageData.forEach((obj) => {
                obj.textEffectNode[method](value);
            });
            this.adjustTextEffectNode();
        }
    }

    /**
     * Set text (take into consideration 'orientation')
     * @param {String} text
     */
    setText (text) {
        if (text) {
            text = text.trim().replace(/[\r\n]/gi, ' ');
        }

        this.set('name', text);
        this.referenceUpdate('text', text);
        this.redraw();
    }

    /**
     * Set text effect
     * @param {String} effect - None/Arched
     */
    setTextEffect (effect) {
        this.set('textEffect', effect);
        this.adjustTextEffectNode();
    }

    /**
     * Add/remove TextPath node based on current Text Effect
     */
    adjustTextEffectNode () {
        const effect = this.get('textEffect') || '';
        if (!effect) {
            this._removeTextPath();
        } else {
            this._addTextPath();
        }

        this.redraw();
    }

    /**
     * Add TextPath node and hide Text element
     * @private
     */
    _addTextPath () {
        let textStageData = this.get('textStageData') || [];
        const linePath = this._getTextPathData();

        if (!textStageData.length) {
            textStageData = [];
            const textItems = [
                this.attributes.frontStageItem,
                this.attributes.backStageItem
            ];
            textItems.forEach((textNode) => {
                let textEffectNode = new TextPath({
                    text: textNode.text(),
                    fontFamily: textNode.fontFamily(),
                    fontSize: textNode.fontSize(),
                    fill: textNode.fill(),
                    align: textNode.align(),
                    verticalAlign: textNode.verticalAlign(),
                    wrap: textNode.wrap(),
                    textBaseline: 'middle',
                    draggable: textNode.draggable(),
                    opacity: textNode.opacity(),
                    data: linePath
                });
                textEffectNode.on('click tap', this.editElement.bind(this));
                textNode.getParent().add(textEffectNode);
                textStageData.push({
                    textNode: textNode,
                    textEffectNode: textEffectNode
                });

                textNode.opacity(0);
            });

            this.set('textStageData', textStageData);

        } else {
            textStageData.forEach((obj) => {
                obj.textEffectNode.data(linePath);
            });
        }

        this.redraw();
    }

    /**
     * Get `data` parameter for TextPath based on selected effect
     * @return {string}
     * @private
     */
    _getTextPathData () {
        const mainText = this.attributes.frontStageItem;
        const textPos = mainText.position();
        const textSize = mainText.size();

        const startPos = {
            x: textPos.x,
            y: textPos.y + textSize.height / 2
        };
        const endPos = {
            x: startPos.x + textSize.width,
            y: startPos.y
        };
        const middlePoint = {
            x: startPos.x + (textSize.width / 2),
            y: startPos.y
        };
        switch (this.get('textEffect')) {
            case 'arched':
                const diffY = mainText.fontSize() * 0.35;
                startPos.y = startPos.y + diffY / 4;
                endPos.y = startPos.y;
                middlePoint.y = startPos.y - diffY;
                break;
        }
        const linePath = 'M ' + startPos.x + ' ' + startPos.y + ' Q ' + middlePoint.x + ' ' + middlePoint.y + ' ' + endPos.x + ' ' + endPos.y;

        return linePath;
    }

    /**
     * Remove TextPath node and make Text element visible
     * @private
     */
    _removeTextPath () {
        const textStageData = this.get('textStageData') || [];
        if (textStageData.length) {
            textStageData.forEach((obj) => {
                obj.textNode.opacity(obj.textEffectNode.opacity());
                obj.textEffectNode.destroy();
            });
            this.set('textStageData', null);
            this.redraw();
        }
    }

    /**
     * Converts Text item to JSON-object
     * @return {Object}
     */
    convertToJSON () {
        let res = super.convertToJSON();
        res.textStyles.textEffect = this.get('textEffect');

        app.toolHandler._denormalizePxValues(res);
        delete res.scale;
        delete res.rotation;

        return res;
    }

    /** @inheritDoc */
    deleteElement() {
        this._removeTextPath();
        super.deleteElement();
    }
}
