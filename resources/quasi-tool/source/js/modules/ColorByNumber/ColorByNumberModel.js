'use strict';
import { ColorByAreaBaseModel } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaBaseModel.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';

export class ColorByNumberModel extends ColorByAreaBaseModel {
    initialize (options) {
        options.type = app.enums.TOOL_TYPE.COLOR_BY_NUMBER;
        super.initialize(options);
        
        this.on('areaImageAdded', this.cacheAreaImageData, this);

        return this;
    }

    cacheAreaImageData (model) {
        model.imageData = null;
        const image = model.image,
            tempCanvas = document.createElement('canvas'),
            tempContext = tempCanvas.getContext('2d'),
            tmpImage = image.getImage();

        tempCanvas.width = image.width();
        tempCanvas.height = image.height();
        try {
            tempContext.drawImage(tmpImage, 0, 0, tempCanvas.width, tempCanvas.height);
            model.imageData = tempContext.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
        } catch (error) {
            model.imageData = null;
        }
    }

    handleClickEvent (e) {
        if (app.router.currentRoute !== app.router.ROUTE_PATH.COLOR_BY_NUMBER) {
            this.editElement();
        } else {
            if (!this.get('selectedSwatch'))
                return;

            const isClick = e.type == 'click',
                x = isClick ? e.evt.clientX : e.evt.changedTouches[0].clientX,
                y = isClick ? e.evt.clientY : e.evt.changedTouches[0].clientY,
                target = (isClick ? e.evt.target : e.evt.changedTouches[0].target);

            const relativePos = this.getRelativeCoords(x, y, target);
            this.colorizeAreaImageByXY(relativePos);
        }
    }

    colorizeAreaImageByXY (coords) {
        let areas = this.get('areas'),
            totalNum = this.get('areas').length,
            checkedNum = 0;

        const findSubimage = ((area, coords) => {
            const res = this.getAreaColorByXY(area, coords.x, coords.y);
            const isTransparent = res ? res.color[0] + res.color[1] + res.color[2] + res.color[3] == 0 : true; //[0, 0, 0, 0];

            if (!isTransparent) {
                this.setAreaImage(res.area, this.get('selectedSwatch')).then((areaModel) => {
                    if (areaModel) {
                        areas[checkedNum] = areaModel;
                        this.redraw();
                    }
                });
            } else if (++checkedNum < totalNum) {
                findSubimage(areas[checkedNum], coords);
            }
        });

        findSubimage(areas[0], coords);
    }

    getRelativeCoords (x, y, target) {
        const offset = target.getBoundingClientRect(),
            absPos = this.get('baseImage').image.absolutePosition(),
            zoom = this.collection.frontStage.stage.scale().x,
            angle = 0 - (this.collection.frontStage.stage.rotation() || 0);

        const coords = {
            x: (x - offset.x - absPos.x) / zoom,
            y: (y - offset.y - absPos.y) / zoom
        };
        return BaseHelper.getRotatedCoords(coords.x, coords.y, angle);
    }

    getAreaColorByXY (area, x, y) {
        let result = null;

        if (area && area.imageData) {
            const index = (Math.round(x) + Math.round(y) * area.imageData.width) * 4;
            const r = area.imageData.data[index];
            const g = area.imageData.data[index + 1];
            const b = area.imageData.data[index + 2];
            const a = area.imageData.data[index + 3];

            result = {
                color: [r, g, b, a],
                area: area
            };
        }
        return result;
    }

    editElement () {
        super.editElement(app.router.ROUTE_PATH.COLOR_BY_NUMBER);
    }
}
