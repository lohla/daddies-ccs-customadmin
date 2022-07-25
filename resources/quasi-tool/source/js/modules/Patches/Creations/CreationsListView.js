'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { DragAndDrop } from "/{{%VERSION%}}/js/ui/drag-and-drop";
import template from '/{{%VERSION%}}/html/templates/Patches/CreationsListView.html';

export class CreationsListView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'creationsListView bct_canvas_tool bct_canvas_creations';

        this.collection = options.collection;
        this.items = this.collection.convertToJSON();
        this.mobile = options.mobile;
        this.dragDrops = [];

        this.dragDropConfig = {
            container: app.main.el,
            dropzone: () => {
                return app.artboard.frontStage.getPlacements(true)
            },
            draggableElement: 'img',
            onDrop: (event, elem, dropzone, coords) => this.onItemDrop(event, elem, dropzone, coords),
            //onClick: (event, elem) => this.addItemToArtboard(elem),
            onDropzoneEnter: (dropzone) => this.onDropzoneEnter(dropzone),
            onDropzoneExit: (dropzone) => this.onDropzoneExit(dropzone)
        };

        this.events = {
            'click .creation-edit-btn' : 'editCreation'
        };

        this.render();
        return this;
    }

    render () {
        const data = {
            items: this.items,
            mobile: this.mobile
        };
        return this.template('CreationsListView', data).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            if (this.checkVisibility()) {
                this.initDragAndDrop();
            }
        }, console.error.bind(console));
    }

    /**
     * Shows/Hide creations list based on items count
     */
    checkVisibility () {
        const visible = this.mobile || this.items.length > 0;
        this.el.classList.toggle('hiddenCustomizationTool', !visible);

        return visible;
    }

    /**
     * Get creation by name
     * @param {String} name
     * @return {Object|null}
     */
    getCreationByName (name) {
        return this.items.find((item) => { return item.name === name });
    }

    /**
     * Retrieve placements connected with creation
     * @param {ItemModel} item
     * @return {Array<FrontStagePlacement>}
     */
    getCreationPlacements (item) {
        //const model = this.findModelByKey('name', item.get('name'));
        const artboardItems = app.itemsCollection.getModelsArray().filter((model) => {
            return model.get('name') === item.get('name');
        });
        const placements = (artboardItems || []).map((model) => {
            return model.placements || null;
        });

        return placements || [];
    }

    /**
     * Init drag&drop functionality on desktop
     */
    initDragAndDrop () {
        this.dragDrops = [];

        if (!this.mobile) {
            Array.from(this.el.querySelectorAll('.creationsList > .creationItem')).forEach(itemElem => {
                const dragDrop = new DragAndDrop(itemElem, this.dragDropConfig);
                this.dragDrops.push(dragDrop);
            });
        }
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneEnter (dropzone) {
        if (dropzone.isEmpty()) {
            dropzone.highlight('#7b7b7b');
        }
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneExit (dropzone) {
        dropzone.highlight(null);
    }

    /**
     * Drag&drop event handler
     * @param {Event} event
     * @param {HTMLElement} elem
     * @param {FrontStagePlacement} dropzone
     * @param {Object} coords
     */
    onItemDrop (event, elem, dropzone, coords) {
        this.addItemToArtboard(elem, coords, dropzone);
    }

    /**
     * @param {HTMLElement} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard (itemElem, coords, dropzone) {
        const name = itemElem.dataset.name;
        const creation = this.getCreationByName(name);
        const placement = dropzone && dropzone.isEmpty() ? dropzone : null;

        if (!creation || !placement)
            return;

        const config = {
            type: creation.type,
            path: creation.image || creation.path,
            name: creation.name,
            placement: placement.name()
        };

        if (config.path) {
            app.itemsCollection.initPatchModel(config.path, config);
        }
    }

    editCreation (e, target) {
        e.preventDefault();

        const name = target.dataset.name;
        const creation = this.getCreationByName(name);

        if (creation) {
            const routePath = creation.type === app.enums.TOOL_TYPE.CUSTOM_EMBROIDERY ?
                app.router.ROUTE_PATH.CUSTOM_EMBROIDERY :
                app.router.ROUTE_PATH.CUSTOM_PATCH;

            this.collection.setCurrent(creation);
            app.router.navigate(routePath);
        }
    }

    remove () {
        (this.dragDrops || []).forEach(obj => {
            obj.destroy();
        });

        super.remove();
    }
}
