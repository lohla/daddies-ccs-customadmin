'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ItemsLibraryView } from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';
import template from '/{{%VERSION%}}/html/templates/ArtificialIntelligence/AiCreationImagesView.html';

export class AiCreationImagesView extends ItemsLibraryView {
    initialize (options) {
        options.importTemplate = template;
        options.className = 'aiCreationImages bct_tool_wrap';
        options.sidebarConf = {
            title: this.getSidebarTitle(options.mobile),
            additionalClass: 'aiImagesView',
            columnsNum: 1,
            showInfo: false
        };
        options.dragDropConfig = {
            onClick: (event, elem) => this.addItemToArtboard(elem)
        };

        return super.initialize(options);
    }

    render () {
        const data = {
            description: this.model.get('description'),
            items: this.model.get('images'),
            columnsNum: this.sidebarConf.columnsNum,
            canCreateNew: !app.aiCollection.isLimitExceeded(),
            mobile: this.mobile
        };
        this.template('AiCreationImagesView', data, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.afterRender();
        }, console.error.bind(console));
    }

    afterRender () {
        if (!this.mobile) {
            // set Images list css
            const imagesWrap = this.el.querySelector('.aiImagesList');
            const offset = imagesWrap.getBoundingClientRect().top + this.el.querySelector('.bct_tool_buttons').clientHeight;
            imagesWrap.style.maxHeight = 'calc(100vh - ' + Math.ceil(offset) + 'px)';
        }

        super.afterRender();
    }

    getSidebarTitle (mobile) {
        if (mobile) {
            return this.model.get('description');
        }

        return ('<span class="bct_header_txt_left">' + app.sidebarHeaderView.title + '</span>'
                + ' <span class="bct_header_note_right">'
                        + app.aiCollection.getAvailableCreations().length + '/' + app.aiCollection.limit + ' Requests Used'
                + '</span>');
    }

    /**
     * @param {HTMLElement} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard1 (itemElem, coords, dropzone) {
        const content = itemElem.dataset.content || '';
        const name = itemElem.dataset.name || 'Patch';

        let placement = null;
        if (dropzone) {
            placement = dropzone.isEmpty() ? dropzone : null;
        } else {
            // find first available placement
            placement = app.artboard.frontStage.getFirstAvailablePlacement();
        }

        if (!placement)
            return;

        const config = {
            type: app.enums.TOOL_TYPE.PATCHES_LIBRARY,
            image: {
                path: content,
                src: null
            },
            name: name,
            placement: placement.name()
        };

        if (content) {
            app.toolHandler.initPatchModel(app.itemsCollection, config.image, config);
        }
    }
}
