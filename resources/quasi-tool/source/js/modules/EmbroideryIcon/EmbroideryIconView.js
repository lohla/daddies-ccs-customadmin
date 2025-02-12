'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ColorHelper } from '/{{%VERSION%}}/js/Helpers/Color';
import { ItemsLibraryView } from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';
import { EmbroideryColorView } from '/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryColorView';

export class EmbroideryIconView extends ItemsLibraryView {
    initialize (options) {
        const defaultSidebarConf = {
            title: 'Add Icon',
            additionalClass: 'bct_embroideryIconsLibrary',
            columnsNum: 2,
            showInfo: false,
        };
        options.sidebarConf = Object.assign(defaultSidebarConf, options.sidebarConf);
        options.className = 'embroideryIconsLibrary itemsLibrary bct_tool_wrap';

        this.colorSwatchesView = null;
        this.on('set:color', this.applyIconsColor, this);

        return super.initialize(options);
    }

    /**
     * Callback fired after element is rendered
     */
    afterRender () {
        if (this.model)
            this.model.selectElement();

        this.initColorControl();
        this.updateAddedIconInSidebar();
        super.afterRender();
    }

    /**
     * Initialize color-selector control and update sidebar icons-list with initial color
     */
    initColorControl () {
        this.colorSwatchesView = new EmbroideryColorView({
            parentView: this,
            mobile: this.mobile,
            initialColor: this.model ? this.model.get('color') : null
        });

        this.el.prepend(this.colorSwatchesView.el);
        this.applyIconsColor(this.colorSwatchesView.initialColor);
    }

    /**
     * Return icons DOM-elements in sidebar
     * @return {HTMLElement[]}
     * @private
     */
    _getSidebarIconsElements () {
        return Array.from(this.el.querySelectorAll('.itemsLibraryList .items_lib_image img'));
    }

    /**
     * Update sidebar icons-list with selected color
     * @param {String} color
     */
    applyIconsColor (color) {
        const cssFilter = ColorHelper.convertToCssFilter(color);

        this._getSidebarIconsElements().forEach(imgElem => {
            imgElem.classList.add('embroidery_icon');
            imgElem.setAttribute('style', cssFilter ?? '');
        });

        if (this.model && this.model.get('color') && this.model.get('color') !== color) {
            this.model.trigger('set:iconColor', color);
        }
    }

    /**
     * Update sidebar icons-list with selected color
     */
    updateAddedIconInSidebar () {
        this._getSidebarIconsElements().forEach(imgElem => {
            const isAdded = this.model && this.model.get('path') === imgElem.getAttribute('src');
            imgElem.closest('.bct_tile').setAttribute('data-added', isAdded);
        });
    }

    /**
     * @param {HTMLElement} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard (itemElem, coords, dropzone) {
        const content = itemElem.dataset.content || '';
        const name = (itemElem.dataset.name || 'Embroidery') + 'Icon';

        if (!content)
            return;

        const additionalConfig = {
            path: content,
            name: name,
            color: this.colorSwatchesView.getSelectedColor()
        };

        if (!this.model) {
            app.toolHandler.initEmbroideryIcon(app.itemsCollection, content, additionalConfig)
                .then((imgModel) => {
                    this.model = imgModel;
                    this.updateAddedIconInSidebar();
                    imgModel.selectElement();
                });
        } else {
            this.model.updateIconImage(additionalConfig).then((imgModel) => {
                this.updateAddedIconInSidebar();
                imgModel.selectElement();
            });
        }
    }

    done (e) {
        if (!this.mobile || !this.colorSwatchesView || !this.colorSwatchesView.mobileColorsVisible) {
            super.done();
        } else {
            this.colorSwatchesView.toggleMobileColors(e);
        }
    }

    remove () {
        this.off('set:color', this.applyIconsColor);

        if (this.colorSwatchesView) {
            this.colorSwatchesView.remove();
            this.colorSwatchesView = null;
        }

        super.remove();
    }
}
