'use strict';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { Text } from 'konva';

export class TextModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: app.enums.TOOL_TYPE.TEXT
        });

        this.additionalConfig = options.additionalConfig || null;

        this.initialized = this.addTextToCanvas().then(() => {
            if(this.additionalConfig) {
                this.updateTextStylesFromJSON(this.additionalConfig);
                this.updateFromJSON(this.additionalConfig);
            } else {
                this.centerElement();
            }

            this.updateStageItems();
            this.collection.handleSort(); //FIXME double draw call - issue with z-Index not properly handling on the fly
            this.syncElements();
            this.redraw();

            this.on('change:backStageItem', this.updateStageItems, this);
            this.on('change:frontStageItem', this.updateStageItems, this);
            this.on('change:orientation', () => {this.setText();}, this);
        });

        return this;
    }

    addTextToCanvas () {
        const config = this.createInitialTextConfig();

        return new Promise( (resolve) => {
            if (!this.get('backStageItem')) {
                const backStageText = new Text(config);

                this.setNewItems(backStageText);

                //this.centerElement();
                //this.collection.handleSort(); //FIXME double draw call - issue with z-Index not properly handling on the fly
                //this.collection.redrawCanvas();
            }
            resolve();
        });
    }

    /**
     * Update text model from JSON config, return this for chaining
     * @returns {TextModel}
     */
    updateTextStylesFromJSON(config) {
        if (config.hasOwnProperty('textStyles')) {
             let textStyle = config.textStyles;

             if (textStyle.bold) {
                 this.toggleBold(textStyle.bold);
             }

             if (textStyle.italic) {
                 this.toggleItalic(textStyle.italic);
             }

             if (textStyle.underline) {
                 this.toggleUnderline(textStyle.underline);
             }

             if (textStyle.fontAlignment) {
                 this.changeFontAlignment(textStyle.fontAlignment);
             }

             if (textStyle.orientation) {
                 this.changeOrientationValue(textStyle.orientation);
                 this.setText();
             }
         }

        return this;
    }

    changeColor (color) {
        this.set('fill', color);
        this.referenceUpdate('fill', color);
        this.redraw();
    }
    changeOrientationValue (orientation) {
        this.set('orientation', orientation);
    }

    toggleBold (flag = false) {
        const boldFlag = flag ? flag : !this.get('bold');
        const boldCommand = boldFlag ? 'bold' : '';
        const italicCommand = this.get('italic') ? ' italic' : '';
        this.referenceUpdate('fontStyle', boldCommand + italicCommand);
        this.set('bold', boldFlag);
        this.redraw();
        this.collection.updateTransformers();
    }

    toggleItalic (flag = false) {
        const italicFlag = flag ? flag : !this.get('italic');
        const italicCommand = italicFlag ? ' italic' : '';
        const boldCommand = this.get('bold') ? ' bold' : '';
        this.referenceUpdate('fontStyle', boldCommand + italicCommand);
        this.set('italic', italicFlag);
        this.redraw();
        this.collection.updateTransformers();
    }

    toggleUnderline (flag) {
        const decorationFlag = flag ? flag : !this.get('underline');
        const decoration = decorationFlag ? 'underline' : '';
        this.referenceUpdate('textDecoration', decoration);
        this.set('underline', decorationFlag);
        this.redraw();
        this.collection.updateTransformers();
    }
    /**
    * changes font alignment
    * @param alignment {String} - left / center / right
    * */
    changeFontAlignment (alignment) {
        this.set('fontAlignment', alignment);
        this.referenceUpdate('align', alignment);
        this.redraw();
    }
    setTextSize (size) {
        this.set('fontSize', size);
        this.referenceUpdate('fontSize', size);
        this.redraw();
        this.collection.updateTransformers();
    }
    setFont (fontName) {
        this.set('fontFamily', fontName);
        this.referenceUpdate('fontFamily', fontName);
        this.redraw();
        this.collection.updateTransformers();
    }
    setText (text) {
        if(text) {
            this.set('name', text);
        }
        text = this.getTextWithOrientation(text);
        this.referenceUpdate('text', text);
        this.redraw();
    }
    editElement () {
        super.editElement(app.router.ROUTE_PATH.EDIT_TEXT);
    }
    getTextWithOrientation (text) {
        const orientation = this.get('orientation');
        text = text || this.get('name');
        if(orientation === 'u-t-d') {
            text = text.split('').reduce((memo, val) => {
                memo += val + '\r\n';
                return memo;
            }, '');
        }
        return text;
    }

    createInitialTextConfig() {
        const config = {
            text : this.get('name'),
            fontSize : this.get('fontSize')
        };

        if (this.additionalConfig) {
            Object.assign(config, this.deleteEmptyPropertiesFromObject(this.additionalConfig.textStyles));
        }

        return config;
    }

    convertToJSON () {
        let res = super.convertToJSON();
        Object.assign(res, {
            name: this.get('name'),
            textStyles: {
                fontFamily: this.get('fontFamily'),
                fontSize: this.get('fontSize'),
                fill: this.get('fill'),
                bold: this.get('bold'),
                italic: this.get('italic'),
                underline: this.get('underline'),
                fontAlignment: this.get('fontAlignment'),
                orientation: this.get('orientation')
            }
        });

        this.deleteEmptyPropertiesFromObject(res.textStyles);
        return res;
    }

    /**
     * Iterate object & remove empty properties
     * @param {Object} obj
     * @returns {*}
     */
    deleteEmptyPropertiesFromObject(obj) {
        for (const key in obj) {
            if (typeof (obj[key]) === 'undefined') {
                delete obj[key];
            }
        }

        return obj;
    }
}
