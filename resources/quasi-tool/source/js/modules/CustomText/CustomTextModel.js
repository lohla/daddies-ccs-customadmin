'use strict';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import { Group, Text, Image } from 'konva';
import { throttle } from "underscore";

export class CustomTextModel extends ItemModel {
    initialize (options) {
        super.initialize({
            type: app.enums.TOOL_TYPE.CUSTOM_TEXT,
            draggable: false,
            transformer: {
                enabled: false
            },
            required: options.required,
            navigateAfterInit: options.navigateAfterInit || false
        });

        this.isAdmin = options.isAdmin;
        this.additionalConfig = options.additionalConfig || null;
        this.controlsBlockEnabled = app.enums.CHANGE_TEXT_CONTROLS_BLOCK;

        this.initialized = this.addToCanvas().then(() => {
            this.redraw();
            this.afterInitialization();
            return this;
        });

        return this;
    }

    addToCanvas () {
        const mainGroup = new Group();
        this.set('backStageItem', mainGroup);

        const frontGroup = new Group();
        this.set('frontStageItem', frontGroup);

        const styleObj = this.get('style');
        if (!styleObj.fontFamily) {
            styleObj.fontFamily = 'Arial';
        }
        if (!styleObj.fontSize) {
            styleObj.fontSize = 36;
        }
        if (!styleObj.color) {
            styleObj.color = '#000000';
        }

        return new Promise( (resolve) => {
            const backItems = this.addTextToCanvas(mainGroup, true);
            this.set('backItems', backItems);
            this.collection.backStage.addElement(mainGroup);

            const frontItems = this.addTextToCanvas(frontGroup, false);
            this.set('frontItems', frontItems);
            this.collection.frontStage.addElement(frontGroup);

            if (this.get('image')) {
                this.addImageToCanvas(this.get('image'), frontGroup).then(() => {
                    resolve(this);
                });
            } else {
                resolve(this);
            }
        });
    }

    addTextToCanvas (group, isBackStage) {
        let canvasItems = [];
        const styleConf = {
            fontFamily: this.get('style').fontFamily,
            fontSize: this.get('style').fontSize,
            fontStyle: [(this.get('style').bold ? 'bold' : ''), (this.get('style').italic ? 'italic' : '')].join(' ').trim(),
            textDecoration: this.get('style').underline ? 'underline' : '',
            fill: this.get('style').color
        };

        this.get('items').forEach((item, index) => {
            const config = Object.assign({
                id: 'item-' + index,
                text : item.text,
                x: item.x * this.get('scale').x + this.get('offset').x,
                y: item.y * this.get('scale').y + this.get('offset').y,
                scale: this.get('scale'),
                opacity: isBackStage ? this.backStageItemOpacity : 1
            }, styleConf);

            const textObj = new Text(config);
            group.add(textObj);
            canvasItems.push(textObj);

            textObj.on('click tap', this.editElement.bind(this));
            if (this.isAdmin && isBackStage) {
                textObj.draggable(true);
                textObj.on('dragmove touchmove transform', throttle(this.syncTextPosition.bind(this), 0, { leading: false }));
            }
        });

        return canvasItems;
    }

    addImageToCanvas (data, group) {
        return new Promise( (resolve) => {
            Image.fromURL(data.path, (img) => {
                img.size(data.size);
                img.scale(this.get('scale'));
                img.x(data.position.x * this.get('scale').x + this.get('offset').x);
                img.y(data.position.y * this.get('scale').y + this.get('offset').y);
                group.add(img);

                resolve(img);
            });
        });
    }

    afterInitialization () {
        if (this.isAdmin) {
            this.setAdminControlsProps();

            this.on('set:fontFamily', this.setFontFamily, this);
            this.on('set:fontSize', this.setFontSize, this);
            this.on('set:textColor', this.setTextColor, this);
            this.on('set:fontStyle:bold', this.toggleBold, this);
            this.on('set:fontStyle:italic', this.toggleItalic, this);
            this.on('set:fontStyle:underline', this.toggleUnderline, this);
        }

        if (this.navigateAfterInit) {
            this.editElement();
        }
    }

    editElement () {
        if (app.router.currentRoute !== app.router.ROUTE_PATH.CUSTOM_TEXT) {
            this.collection.removeTransformers();
            super.editElement(app.router.ROUTE_PATH.CUSTOM_TEXT);
        }
    }

    setText (index, text) {
        let backItems = this.get('backItems');
        let frontItems = this.get('frontItems');

        if (text && this.get('items').hasOwnProperty(index) && this.get('items')[index].text !== text) {
            backItems[index].text(text);
            frontItems[index].text(text);
            this.get('items')[index].text = text;
        }

        this.set('name', this.get('items').map((item) => item.text).join(''));

        this.redraw();
    }

    setTextFromConfig (array = this.get('items')) {
        array.forEach((item, index) => {
            if(typeof item === 'string') {
                this.setText(index, item);
            } else {
                this.setText(index, item.initText);
            }
        });
    }

    setStyleProperty (propName, value) {
        const backItems = this.get('backItems');
        const frontItems = this.get('frontItems');
        const items = this.get('items');

        backItems.forEach((item, index) => {
            if (this.get('items')[index][propName] !== value) {
                backItems[index][propName](value);
                frontItems[index][propName](value);
                items[index][propName] = value;
            }
        });

        if (this.isAdmin) {
            this.setAdminControlsProps();
        }

        this.redraw();
    }

    setAdminControlsProps () {
        // set properties for sidebar controls (such as 'fontFamily', 'fontSize' etc.)
        if (this.isAdmin) {
            const allStyles = this.get('style');
            for (let textProp in allStyles) {
                this.set(textProp === 'color' ? 'fill' : textProp, allStyles[textProp]);
            }
        }
    }

    setFontFamily (fontFamily) {
        this.setStyleProperty('fontFamily', fontFamily);
        this.set('fontFamily', fontFamily);
    }

    setFontSize (fontSize) {
        this.setStyleProperty('fontSize', fontSize);
        this.set('fontSize', fontSize);
    }

    setTextColor (color) {
        this.setStyleProperty('fill', color);
        this.set('color', color);
    }

    toggleBold (enabled = false) {
        this.get('style').bold = enabled;
        this.setStyleProperty('fontStyle', [(this.get('style').bold ? 'bold' : ''), (this.get('style').italic ? 'italic' : '')].join(' ').trim());
    }

    toggleItalic (enabled = false) {
        this.get('style').italic = enabled;
        this.setStyleProperty('fontStyle', [(this.get('style').bold ? 'bold' : ''), (this.get('style').italic ? 'italic' : '')].join(' ').trim());
    }

    toggleUnderline (enabled = false) {
        this.setStyleProperty('textDecoration', enabled ? 'underline' : '');
        this.get('style').underline = enabled;
    }

    syncTextPosition (e) {
        const source = e.currentTarget;
        const frontItem = this.get('frontItems').find((item) => { return item.getId() === source.getId() });

        if (frontItem) {
            frontItem.position(source.position());
            this.redraw();
        }
    }

    resetElement (toDefault = false) {
        if (toDefault) {
            this.additionalConfig = null;
        }

        if (this.additionalConfig && this.additionalConfig.items.length) {
            this.setTextFromConfig(this.additionalConfig.items);
        } else {
            this.setTextFromConfig();
        }
    }

    convertToJSON () {
        if (this.isAdmin) {
            return {
                type: this.type,
                style: this.get('style'),
                items: this.get('backItems').map((item) => {
                    return {
                        text: item.text(),
                        x: Math.round(item.x()),
                        y: Math.round(item.y())
                    };
                })
            }
        } else {
            return {
                type: this.type,
                zIndex: this.get('backStageItem').zIndex(),
                items: this.get('items').map(item => item.text)
            };
        }
    }
}
