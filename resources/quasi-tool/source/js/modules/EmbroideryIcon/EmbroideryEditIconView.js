'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { EmbroideryColorView } from '/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryColorView';
import template from '/{{%VERSION%}}/html/templates/EmbroideryIcon/EmbroideryEditIconView.html';

export class EmbroideryEditIconView extends View {
    initialize (options) {
        this.className = 'bct_image bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.colorSwatchesView = null;

        this.events = {
            'click .delete' : 'removeIcon'
        };

        this.on('set:color', this.setIconColor, this);

        this.render();
        return this;
    }

    render () {
        const config = {
            icon: {
                path: this.model.get('path') || this.model.get('src'),
                name: this.model.get('name'),
                color: (this.model.get('color') || '')
            },
            required: this.model.required,
            mobile: this.mobile
        };

        this.template('EmbroideryEditIconView', config, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.afterRender();
        }, console.error.bind(console));
    }

    /**
     * Callback fired after element is rendered
     */
    afterRender () {
        this.colorSwatchesView = new EmbroideryColorView({
            parentView: this,
            initialColor: this.model.get('color'),
            mobile: this.mobile
        });

        this.el.querySelector('.EmbroideryColorWrapper').replaceWith(this.colorSwatchesView.el);
    }

    /**
     * Set Embroidery Icon color
     * @param {String} color
     */
    setIconColor (color) {
        if (this.model.get('color') && this.model.get('color') !== color) {
            this.model.trigger('set:iconColor', color);

            const iconImg = this.el.querySelector('.embroidery_icon');
            if (iconImg) {
                iconImg.setAttribute('data-color', color);
            }
        }
    }

    /**
     * Delete Embroidery Icon from artboard
     * @param {Event} e
     */
    removeIcon (e) {
        e.preventDefault();

        this.model.trigger('delete:iconModel', this);
    }

    remove () {
        this.off('set:color', this.setIconColor);

        if (this.colorSwatchesView) {
            this.colorSwatchesView.remove();
            this.colorSwatchesView = null;
        }

        super.remove();
    }
}
