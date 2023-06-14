'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ItemsLibraryView } from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';
import { EmbroideryColorView } from '/{{%VERSION%}}/js/modules/EmbroideryIcon/EmbroideryColorView';

export class EmbroideryAddIconView extends ItemsLibraryView {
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
        this.on('set:color', this.adjustIconsColor, this);

        return super.initialize(options);
    }

    /**
     * Callback fired after element is rendered
     */
    afterRender () {
        this.initColorControl();
        super.afterRender();
    }

    initColorControl () {
        this.colorSwatchesView = new EmbroideryColorView({
            parentView: this,
            mobile: this.mobile
        });

        this.el.prepend(this.colorSwatchesView.el);
        this.adjustIconsColor(this.colorSwatchesView.initialColor);
    }

    adjustIconsColor (color) {
        Array.from(this.el.querySelectorAll('.itemsLibraryList .items_lib_image img')).forEach(imgElem => {
            imgElem.classList.add('embroidery_icon');
            imgElem.setAttribute('data-color', color);
        });

        if (this.model && this.model.get('color') && this.model.get('color') !== color) {
            this.model.trigger('set:iconColor', color);
        }
    }

    /**
     * @param {HTMLElement} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard (itemElem, coords, dropzone) {
        const content = itemElem.dataset.content || '';
        const name = itemElem.dataset.name || 'Icon';

        if (content) {
            const additionalConfig = {
                path: content,
                color: this.colorSwatchesView.getSelectedColor()
            };
            app.toolHandler.initEmbroideryIcon(app.itemsCollection, content, additionalConfig)
                .then((imgModel) => {
                    imgModel.editElement();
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
        this.off('set:color', this.adjustIconsColor);

        if (this.colorSwatchesView) {
            this.colorSwatchesView.remove();
            this.colorSwatchesView = null;
        }

        super.remove();
    }
}
