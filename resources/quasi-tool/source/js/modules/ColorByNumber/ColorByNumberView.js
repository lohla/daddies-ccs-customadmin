'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorByAreaBaseView } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaBaseView';
import template from '/{{%VERSION%}}/html/templates/ColorByArea/SwatchesListView.html';

export class ColorByNumberView extends ColorByAreaBaseView {
    initialize (options) {
        super.initialize(options);
        this.className = 'bct_color_by_number bct_tool_wrap';
        this.importTemplate = template;
        
        this.events = {
            'click .swatch-item' : 'selectSwatch',
            'click .bct_color_areas_reset': 'reset',
            'click .weirdSubMenuDone' : 'back'
        };
        this.render();
        return this;
    }
    render () {
        const tmplModel = {
            swatches: this.getSwatchesModel(),
            mobile: this.mobile,
            controlsBlockEnabled: this.model.controlsBlockEnabled
        };
        this.template('ColorByNumberView', tmplModel, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
}
