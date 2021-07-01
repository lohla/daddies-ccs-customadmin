'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';

export class ColorByAreaBaseView extends View {
    initialize (options) {
        this.className = 'bct_tool_wrap';
        this.mobile = options.mobile;
        this.swatches = options.swatches || {};
        this.selectedSwatch = null;
        this.selectedClass = 'selected';
        this.model.set('selectedSwatch', null);
        
        return this;
    }
    
    getSwatchesModel () {
        return (this.swatches || []).map((item) => {
            return {
                id: item.id,
                type: item.type,
                title: item.title,
                class: 'swatch-item-' + item.title.toLowerCase().replace(/\s+/g, '-'),
                css: item.type === app.enums.SWATCH_TYPE.COLOR ? ('background: ' + item.value) : ('background-image: url(' + item.value + ')')
            };
        });
    }
    selectSwatch (e) {
        e.preventDefault();
        
        const itemId = e.target.getAttribute('data-id');
        this.selectSwatchById(itemId);
    }
    selectSwatchById (itemId) {
        const swatch = (this.swatches || []).find((item) => {
            return item.id == itemId
        });
        const swatchEl = this.el.querySelector('div.swatch-item[data-id="' + swatch.id + '"]');
        
        if (!swatch || !swatchEl)
            return;
            
        this.unselectSwatches();
        swatchEl.classList.add(this.selectedClass);
        
        this.selectedSwatch = swatch;
        this.model.set('selectedSwatch', swatch);
        this.onSwatchChanged();
    }
    unselectSwatches () {
        this.selectedSwatch = null;
        this.model.set('selectedSwatch', null);
        
        this.el.querySelectorAll('div.swatch-item').forEach((el) => {
            el.classList.remove(this.selectedClass);
        });
        this.onSwatchChanged();
    }

    /**
     * Callback fired when swatch is selected/unselected
     * @param {Event} e
     */
    onSwatchChanged () {
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    reset (e) {
        e.preventDefault();

        this.model.resetElement();
        this.unselectSwatches();
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}