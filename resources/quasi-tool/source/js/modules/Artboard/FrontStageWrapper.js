'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseStageWrapper } from './BaseStageWrapper.js';
import { CollabStageWrapper } from '/{{%VERSION%}}/js/modules/Collaboration/Collab';
import { Stage, Layer, Rect, Group } from 'konva';

export class FrontStageWrapper extends BaseStageWrapper {
    constructor (options) {
        super(options);

        return this;
    }
    initStage (size) {
        const area = this.getWorkingArea();
        const stage = new Stage({
            height: area.height,
            width: area.width,
            x: area.x,
            y: area.y,
            container: this.el
        });

        return stage;
    }
    initLayer () {
        return new Layer({
            clipFunc : (ctx) => { this.setStageShape(ctx); }
        });
    }
    getWorkingArea () {
        let obj;

        const activeTab = app.config.tabs && app.tabsCollection ? app.tabsCollection.activeTabModel.get('name') : null;
        switch (this.type) {
            case app.enums.TYPE.TSHIRT:
                obj = {
                    x: this.size.width * 663/2326,
                    y: this.size.height * 342/2095,
                    width: this.size.width * 1000/2326,
                    height: this.size.height * 1143.5/2095
                };
                break;
            case app.enums.TYPE.TSHIRT_BACK:
                obj = {
                    x: this.size.width * 663/2326,
                    y: this.size.height * 277/2095,
                    width: this.size.width * 1000/2326,
                    height: this.size.height * 1143.5/2095
                };
                break;
            case app.enums.TYPE.TSHIRT_FULL:
            case app.enums.TYPE.TSHIRT_FRONT_BACK:
                obj = {
                    x: this.size.width * 663/2326,
                    y: this.size.height * 342/2095,
                    width: this.size.width * 1000/2326,
                    height: this.size.height * 1143.5/2095
                };

                switch (activeTab) {
                    case "back":
                        obj.x = this.size.width * 663/2326;
                        obj.y = this.size.height * 277/2095;
                        obj.width = this.size.width * 1000/2326;
                        obj.height = this.size.height * 1143.5/2095;
                        break;
                    case "left-sleeve":
                        obj.x = this.size.width * 1021/2284;
                        obj.y = this.size.height * 476/2057;
                        obj.width = this.size.width * 283/2284;
                        obj.height = this.size.height * 424/2057;
                        break;
                    case "right-sleeve":
                        obj.x = this.size.width * 979/2284;
                        obj.y = this.size.height * 476/2057;
                        obj.width = this.size.width * 283/2284;
                        obj.height = this.size.height * 424/2057;
                        break;
                }
                break;
            case app.enums.TYPE.HOODIE:
                obj = {
                    x: this.size.width * 379/1604,
                    y: this.size.height * 402/1935,
                    width: this.size.width * 846/1604,
                    height: this.size.height * 604.5/1935
                };
                break;
            case app.enums.TYPE.HOODIE_BACK:
                obj = {
                    x: this.size.width * 379/1604,
                    y: this.size.height * 473/1935,
                    width: this.size.width * 846/1604,
                    height: this.size.height * 967/1935
                };
                break;
            case app.enums.TYPE.HOODIE_FULL:
            case app.enums.TYPE.HOODIE_FRONT_BACK:
                obj = {
                    x: this.size.width * 379/1604,
                    y: this.size.height * 402/1935,
                    width: this.size.width * 846/1604,
                    height: this.size.height * 604.5/1935
                };

                switch (activeTab) {
                    case "back":
                        obj.x = this.size.width * 379/1604;
                        obj.y = this.size.height * 473/1935;
                        obj.width = this.size.width * 846/1604;
                        obj.height = this.size.height * 967/1935;
                        break;
                    case "left-sleeve":
                        obj.x = this.size.width * 635/1604;
                        obj.y = this.size.height * 444.5/1935;
                        obj.width = this.size.width * 322.5/1604;
                        obj.height = this.size.height * 1225/1935;
                        break;
                    case "right-sleeve":
                        obj.x = this.size.width * 652/1604;
                        obj.y = this.size.height * 444.5/1935;
                        obj.width = this.size.width * 322.5/1604;
                        obj.height = this.size.height * 1225/1935;
                        break;
                }
                break;
            case app.enums.TYPE.LONG_SLEEVE:
                obj = {
                    x: this.size.width * 795/2591,
                    y: this.size.height * 345/2097,
                    width: this.size.width * 1000/2591,
                    height: this.size.height * 1142.5/2097
                };
                break;
            case app.enums.TYPE.LONG_SLEEVE_BACK:
                obj = {
                    x: this.size.width * 796/2591,
                    y: this.size.height * 276/2097,
                    width: this.size.width * 1000/2591,
                    height: this.size.height * 1142.5/2097
                };
                break;
            case app.enums.TYPE.LONG_SLEEVE_FULL:
            case app.enums.TYPE.LONG_SLEEVE_FRONT_BACK:
                obj = {
                    x: this.size.width * 795/2591,
                    y: this.size.height * 345/2097,
                    width: this.size.width * 1000/2591,
                    height: this.size.height * 1142.5/2097
                };

                switch (activeTab) {
                    case "back":
                        obj.x = this.size.width * 796/2591;
                        obj.y = this.size.height * 276/2097;
                        obj.width = this.size.width * 1000/2591;
                        obj.height = this.size.height * 1142.5/2097;
                        break;
                    case "left-sleeve":
                        obj.x = this.size.width * 1122/2565;
                        obj.y = this.size.height * 566/2076;
                        obj.width = this.size.width * 306.75/2565;
                        obj.height = this.size.height * 1168/2076;
                        break;
                    case "right-sleeve":
                        obj.x = this.size.width * 1139/2565;
                        obj.y = this.size.height * 566/2076;
                        obj.width = this.size.width * 306.75/2565;
                        obj.height = this.size.height * 1168/2076;
                        break;
                }
                break;
            case app.enums.TYPE.PANTS:
                obj = {
                    x: this.size.width * 0.09,
                    y: this.size.height * 0.307
                };
                obj.width = this.size.width - obj.x * 2;
                obj.height = this.size.height * 0.942 - obj.y;
                break;
            default:
                obj = super.getWorkingArea();
                break;
        }

        return obj;
    }
    getBackgroundShape () {
        const area = this.getWorkingArea();
        return new Rect({
            x: 0,
            y: 0,
            fill: this.fillColor,
            width: area.width,
            height: area.height
        });
    }
    setBackground () {
        const backgroundGroup = new Group();
        this.layer.add(backgroundGroup);
        backgroundGroup.zIndex(0);
        if (this.background) {
            backgroundGroup.add(this.background);
        }

        // Create additional background node for Special Collaboration image
        if (app.config.tools.collabConfig && app.config.tools.collabConfig.artboardImage) {
            this.backgroundImageNode = this.getBackgroundShape();
            backgroundGroup.add(this.backgroundImageNode);

            new CollabStageWrapper({
                node: this.backgroundImageNode
            });
        } else {
            this.backgroundImageNode = null;
        }
    }
    setStageShape (ctx) {
        switch (this.type) {
            case app.enums.TYPE.SKATEBOARD:
                this.drawSkateboardShape(ctx);
                break;
            default:
                // Draw full working area size clip path
                const area = this.getWorkingArea();
                ctx.fillStyle = 'rgba(0, 0, 0, 0)';
                ctx.rect(0, 0, area.width, area.height);
                ctx.fill();
                break;
        }
    }
    drawSkateboardShape (ctx) {
        const width = Math.floor(this.size.width);
        const height = Math.floor(this.size.height);
        const cx1 = 0.75, cy1 = 1 / 4;
        const cx2 = 2.5, cy2 = 2;
        const cx3 = -4.5, cy3 = 1 / 5.9;

        // Draw board ellipse clip path
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();
        /*draw top-left arc*/
        ctx.moveTo(cx1, height * cy1);
        ctx.bezierCurveTo(cx2, height * cy3, cx3, cy2, width / 2,  0);
        /*draw top-right arc*/
        ctx.bezierCurveTo(width - cx3, cy2, width - cx2, height * cy3, width, height * cy1);
        /*right border*/
        ctx.lineTo(width - cx1, height * (1 - cy1));
        /*bottom-right arc*/
        ctx.bezierCurveTo(width - cx2, height * (1 - cy3), width - cx3, height - cy2, width / 2, height);
        /*bottom-left arc*/
        ctx.bezierCurveTo(cx3, height - cy2, cx2, height * (1 - cy3), cx1, height * (1 - cy1));
        /*left border*/
        ctx.lineTo(cx1, height * cy1);
        ctx.stroke();
    }
}
