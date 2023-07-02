'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel.js';
import { Text } from 'konva';

export class TextModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: options.type || app.enums.TOOL_TYPE.TEXT,
            draggable: options.hasOwnProperty('draggable') ? options.draggable : true,
            transformer: options.transformer || {
                enabled: true,
                config: {
                    rotateEnabled: true,
                    resizeEnabled: true,
                    removeEnabled: true
                }
            }
        });
        this.additionalConfig = options.additionalConfig || null;

        this.initialized = this.addTextToCanvas().then(() => {
            this.afterInitialization();

            this.updateStageItems();
            this.collection.handleSort(); //FIXME double draw call - issue with z-Index not properly handling on the fly
            this.syncElements();
            this.redraw();

            this.bindEvents();

            return this;
        });

        return this;
    }

    /**
     * Initialize and add Text to the canvas
     * @return {Promise<TextModel>}
     */
    addTextToCanvas () {
        return new Promise( (resolve) => {
            if (!this.get('backStageItem')) {
                const textConfig = this.getInitialTextConfig();
                const textNode = new Text(textConfig);
                this.setNewItems(textNode);
            }
            resolve(this);
        });
    }

    /**
     * Callback fired after Text is initialized and added
     */
    afterInitialization () {
        if (this.additionalConfig) {
            this.updateTextStylesFromJSON(this.additionalConfig);
            this.updateFromJSON(this.additionalConfig);
        } else {
            this.centerElement();
        }
    }

    /**
     * Bind model events
     */
    bindEvents () {
        this.on('change:backStageItem', this.updateStageItems, this);
        this.on('change:frontStageItem', this.updateStageItems, this);
        this.on('set:text', this.setText, this);
        this.on('set:fontFamily', this.setFont, this);
        this.on('set:fontSize', this.setTextSize, this);
        this.on('set:textColor', this.changeColor, this);
        this.on('set:fontStyle:bold', this.toggleBold, this);
        this.on('set:fontStyle:italic', this.toggleItalic, this);
        this.on('set:fontStyle:underline', this.toggleUnderline, this);
        this.on('set:textAlign', this.changeFontAlignment, this);
        this.on('set:orientation', this.changeOrientationValue, this);
        this.on('delete:textModel', this.deleteElement, this);
    }

    /**
     * Get parameters for the Text node
     * @return {Object}
     */
    getInitialTextConfig () {
        const config = {
            text: this.get('name'),
            fontSize: this.get('fontSize')
        };
        if (this.additionalConfig) {
            const textStyles = this.deleteEmptyPropertiesFromObject(this.additionalConfig.textStyles);
            Object.assign(config, textStyles);
            for (let attr in textStyles) {
                this.set(attr, textStyles[attr])
            }
        }

        return config;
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
             }
         }

        return this;
    }

    /**
     * Navigate to Edit Text screen
     */
    editElement () {
        super.editElement(app.router.ROUTE_PATH.EDIT_TEXT);
    }

    /**
     * Update frontStage, backStage node property
     * @param {String} method
     * @param {*} value
     */
    referenceUpdate(method, value) {
        super.referenceUpdate(method, value);
        if (this.get('isNew')) {
            this.centerElement();
        }
    }

    /**
     * Set text (take into consideration 'orientation')
     * @param {String} text
     */
    setText (text) {
        this.set('name', text);
        this.referenceUpdate('text', this.getTextWithOrientation(text));
        this.redraw();
    }

    /**
     * Convert text based vertical alignment
     * @param {String} text
     * @return {String}
     */
    getTextWithOrientation (text) {
        const orientation = this.get('orientation');
        text = text || this.get('name');
        if (orientation === 'u-t-d') {
            text = text.split('').reduce((memo, val) => {
                memo += val + '\r\n';
                return memo;
            }, '');
        }

        return text;
    }

    /**
     * Set font family
     * @param {String} fontName
     */
    setFont (fontName) {
        this.set('fontFamily', fontName);
        this.referenceUpdate('fontFamily', fontName);
        this.redraw();
        this.collection.updateTransformers();
    }

    /**
     * Set font size
     * @param {String|Number} size
     */
    setTextSize (size) {
        this.set('fontSize', size);
        this.referenceUpdate('fontSize', size);
        this.redraw();
        this.collection.updateTransformers();
    }

    /**
     * Set text color
     * @param {String} color
     */
    changeColor (color) {
        this.set('fill', color);
        this.referenceUpdate('fill', color);
        this.redraw();
    }

    /**
     * Set/unset "bold" text style
     * @param {Boolean} flag
     */
    toggleBold (flag) {
        const boldFlag = typeof(flag) !== 'undefined' ? flag : !this.get('bold');
        const boldCommand = boldFlag ? 'bold' : '';
        const italicCommand = this.get('italic') ? ' italic' : '';
        this.referenceUpdate('fontStyle', boldCommand + italicCommand);
        this.set('bold', boldFlag);
        this.redraw();
        this.collection.updateTransformers();
    }

    /**
     * Set/unset "italic" text style
     * @param {Boolean} flag
     */
    toggleItalic (flag) {
        const italicFlag = typeof(flag) !== 'undefined' ? flag : !this.get('italic');
        const italicCommand = italicFlag ? ' italic' : '';
        const boldCommand = this.get('bold') ? ' bold' : '';
        this.referenceUpdate('fontStyle', boldCommand + italicCommand);
        this.set('italic', italicFlag);
        this.redraw();
        this.collection.updateTransformers();
    }

    /**
     * Set/unset "underline" text style
     * @param {Boolean} flag
     */
    toggleUnderline (flag) {
        const decorationFlag = typeof(flag) !== 'undefined' ? flag : !this.get('underline');
        const decoration = decorationFlag ? 'underline' : '';
        this.referenceUpdate('textDecoration', decoration);
        this.set('underline', decorationFlag);
        this.redraw();
        this.collection.updateTransformers();
    }

    /**
    * Set text alignment
    * @param {String} alignment - left/center/right
    * */
    changeFontAlignment (alignment) {
        this.set('fontAlignment', alignment);
        this.referenceUpdate('align', alignment);
        this.redraw();
    }

    /**
     * Set text orientation
     * @param {String} orientation - 'l-t-r'/'u-t-d'
     */
    changeOrientationValue (orientation) {
        this.set('orientation', orientation);
        this.setText(this.get('name'));
    }

    /**
     * Callback on delete Text from the canvas
     */
    onDeleteElement () {
        app.main.navigateHome();
    }

    /**
     * Converts Text item to JSON-object
     * @return {Object}
     */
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

        if (res.hasOwnProperty('isNew')) {
            delete res.isNew;
        }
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
