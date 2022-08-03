'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ItemsLibraryView } from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';

export class PremadePatchesView extends ItemsLibraryView {
    initialize (options) {
        const defaultSidebarConf = {
            title: 'Premade Patches',
            additionalClass: 'bct_patchesLibrary',
            columnsNum: 2,
            showInfo: false,
        };
        options.sidebarConf = Object.assign(defaultSidebarConf, options.sidebarConf);
        options.dragDropConfig = {
            dropzone: app.artboard.frontStage.getPlacements(),
            onDropzoneEnter: (dropzone) => this.onDropzoneEnter(dropzone),
            onDropzoneExit: (dropzone) => this.onDropzoneExit(dropzone)
        };

        return super.initialize(options);
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneEnter(dropzone) {
        if (dropzone.isEmpty()) {
            app.artboard.frontStage.highlightPlacements([dropzone.name()], false, true);
        }
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneExit(dropzone) {
        app.artboard.frontStage.unhighlightPlacements();
    }

    /**
     * @param {HTMLElement} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard (itemElem, coords, dropzone) {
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
