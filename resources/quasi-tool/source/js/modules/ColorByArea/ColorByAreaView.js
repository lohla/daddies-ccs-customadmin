'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { ColorByAreaBaseView } from '/{{%VERSION%}}/js/modules/ColorByArea/ColorByAreaBaseView';
import areasTmpl from '/{{%VERSION%}}/html/templates/ColorByArea/AreasListView.html';
import swatchesTmpl from '/{{%VERSION%}}/html/templates/ColorByArea/SwatchesListView.html';

export class ColorByAreaView extends ColorByAreaBaseView {
    initialize (options) {
        super.initialize(options);
        this.className += ' bct_color_by_area';
        this.importTemplate = areasTmpl + '<div class="bct_color_by_area_step2 bct_tool_wrap">' + swatchesTmpl + '</div>';
        this.selectedArea = null;
        
        this.events = {
            'click .bct_color_by_area_step1 .area-item' : 'selectArea',
            'click .bct_color_by_area_step1 .bct_color_areas_reset': 'reset',
            'click .bct_color_by_area_step1 .weirdSubMenuDone' : 'back',
            'click .bct_color_by_area_step2 .swatch-item' : 'selectSwatch',
            'click .bct_color_by_area_step2 .bct_done' : 'backStep1',
            'click .bct_color_by_area_step2 .weirdSubMenuDone' : 'backStep1'
        };

        this.render();
        return this;
    }

    render () {
        const areasTmplModel = {
            areas: this.getAreasModel(),
            swatches: this.getSwatchesModel(),
            mobile: this.mobile,
            controlsBlockEnabled: this.model.controlsBlockEnabled
        };
        this.template('ColorByAreaView', areasTmplModel, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.updateSidebar();
        }, console.error.bind(console));
    }

    getAreasModel () {
        return (this.model.get('areas') || []).map((item, index) => {
            let areaFill = item.fill || item.defaultFill;
            if (!areaFill) {
                areaFill = {
                    type: app.enums.SWATCH_TYPE.COLOR,
                    value: '#ffffff'
                };
            }

            return {
                id: item.id,
                title: item.title || ('Area ' + (index + 1)),
                css: areaFill.type === app.enums.SWATCH_TYPE.COLOR ? ('background: ' + areaFill.value) : ('background-image: url(' + areaFill.value + ')')
            };
        });
    }

    updateSidebar () {
        const step1El = this.el.querySelector('.bct_color_by_area_step1');
        const step2El = this.el.querySelector('.bct_color_by_area_step2');
        const hideClassName = 'hiddenCustomizationTool';

        step1El.classList.toggle(hideClassName, this.selectedArea !== null);
        step2El.classList.toggle(hideClassName, this.selectedArea === null);

        app.sidebarHeaderView.title = this.selectedArea === null ? 'Select a color to change' : ('Change ' + this.selectedArea.title + ' Color');
    }

    selectArea (e, target) {
        const areaID = target.getAttribute('data-id');
        const areaModel = (this.model.get('areas') || []).find((item) => {
            return item.id == areaID
        });

        if (!areaModel)
            return;

        const swatch = (this.swatches || []).find((item) => {
            return areaModel.fill && item.value.toLowerCase() == areaModel.fill.value.toLowerCase();
        });
        if (swatch) {
            this.selectSwatchById(swatch.id);
        } else {
            this.unselectSwatches();
        }

        this.selectedArea = areaModel;

        this.updateSidebar();
    }

    backStep1 (e) {
        e.preventDefault();
        e.stopPropagation();

        this.selectedArea = null;
        this.render();
    }

    onSwatchChanged () {
        if (!this.selectedSwatch || !this.selectedArea)
            return;

        this.model.setAreaImage(this.selectedArea, this.selectedSwatch).then(() => {
            this.model.redraw();
        });
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    reset (e) {
        e.preventDefault();

        this.selectedArea = null;
        this.model.resetElement(false, () => {
            this.render();
        });
    }
}