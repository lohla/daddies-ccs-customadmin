'use strict';
import { ColorByAreaBaseModel } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaBaseModel.js';
import { app } from '/{{%VERSION%}}/js/app.js';

export class ColorByAreaModel extends ColorByAreaBaseModel {
    initialize (options) {
        options.type = app.enums.TOOL_TYPE.COLOR_BY_AREA;
        super.initialize(options);
        
        return this;
    }

    handleClickEvent (e) {
        if (app.router.currentRoute !== app.router.ROUTE_PATH.COLOR_BY_AREA) {
            this.editElement();
        }
    }

    editElement () {
        super.editElement(app.router.ROUTE_PATH.COLOR_BY_AREA);
    }
}