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
            dropzone.highlight('#7b7b7b');
        }
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneExit(dropzone) {
        dropzone.highlight(null);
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
            const availablePlacements = app.artboard.frontStage.getPlacements(true);
            placement = availablePlacements.length ? availablePlacements[0] : null;
        }

        if (!placement)
            return;

        const config = {
            type: app.enums.TOOL_TYPE.PATCHES_LIBRARY,
            path: content,
            name: name,
            placement: placement.name()
        };

        if (content) {
            app.itemsCollection.initPatchModel(content, config);
        }
    }
}
