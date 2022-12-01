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
        this.selected = options.selectedCreation ? this.getCreationByName(options.selectedCreation) : null;

        this.itemElems = null;
        this.dragDrops = [];
        this.selectedClass = 'selected';

        this.dragDropConfig = {
            container: app.main.el,
            dropzone: () => {
                return app.artboard.frontStage.getPlacements(true)
            },
            draggableElement: 'img',
            onDragStart: (event, elem) => this.unselectCreation(null),
            onDrop: (event, elem, dropzone, coords) => this.onItemDrop(event, elem, dropzone, coords),
            //onClick: (event, elem) => this.onCreationClick(event, elem),
            onDropzoneEnter: (dropzone) => this.onDropzoneEnter(dropzone),
            onDropzoneExit: (dropzone) => this.onDropzoneExit(dropzone)
        };

        this.events = {
            'mouseover .creationItem': 'onCreationHover',
            'mouseout .creationItem': 'onCreationBlur',
            'click .creationItem': 'onCreationClick',
            'click .creation-edit-btn': 'editCreation',
            'click .bct_edit': 'editCreation',
            'click .bct_done': 'navigateHome',
            'click .bct_cancel': 'navigateHome'
        };

        this.collection.on('creation:select', this.selectCreation, this);
        this.collection.on('creation:unselect', this.unselectCreation, this);
        app.artboard.backStage.stage.on('click tap', this.checkPlacementClick.bind(this));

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
            this.itemElems = this.el.querySelectorAll('.creationsList > .creationItem');

            if (this.checkVisibility()) {
                this.initDragAndDrop();

                if (this.selected) {
                    this.selectCreation(this.selected.name);
                } else {
                    this.adjustCreationsUi();
                }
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
     * @param {Object} creation
     * @return {Array<FrontStagePlacement>}
     */
    getCreationPlacements (creation) {
        //const model = this.findModelByKey('name', item.get('name'));
        const artboardItems = app.itemsCollection.getModelsArray().filter((model) => {
            return model.get('name') === creation.name;
        });
        const placements = (artboardItems || []).map((model) => {
            return model.placement || null;
        });

        return placements || [];
    }

    /**
     * Init drag&drop functionality on desktop
     */
    initDragAndDrop () {
        this.dragDrops = [];

        if (!this.mobile) {
            Array.from(this.itemElems).forEach(itemElem => {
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
            app.artboard.frontStage.highlightPlacements([dropzone.name()], false, true);
        }
    }

    /**
     * @param {FrontStagePlacement} dropzone
     */
    onDropzoneExit (dropzone) {
        app.artboard.frontStage.unhighlightPlacements();
    }

    /**
     * Drag&drop event handler
     * @param {Event} event
     * @param {HTMLElement} elem
     * @param {FrontStagePlacement} dropzone
     * @param {Object} coords
     */
    onItemDrop (event, elem, dropzone, coords) {
        this.addItemToArtboard(elem.dataset.name, coords, dropzone);
    }

    /**
     * @param {String} name
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     * @param {Function|null} callback
     */
    addItemToArtboard (name, coords, dropzone, callback = null) {
        const creation = this.getCreationByName(name);
        const placement = dropzone && dropzone.isEmpty() ? dropzone : null;

        if (!creation || !placement)
            return;

        const config = {
            type: creation.type,
            image: creation.image,
            name: creation.name,
            placement: placement.name()
        };

        if (config.image.path || config.image.src) {
            app.toolHandler.initPatchModel(app.itemsCollection, config.image, config)
                .then((newModel) => {
                    if (callback) {
                        callback(newModel);
                    }
                });
        }
    }

    /**
     * Creation hover handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    onCreationHover (e, target) {
        if (this.mobile || this.selected || window._bct_dragging)
            return;

        const name = target.dataset.name;
        const creation = this.getCreationByName(name);

        this.highlightCreationPlacements(creation, false);
    }

    /**
     * Creation blur handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    onCreationBlur (e, target) {
        if (this.mobile || this.selected || window._bct_dragging)
            return;

        this.highlightCreationPlacements(null, false);
    }

    /**
     * Creation click handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    onCreationClick (e, target) {
        e.preventDefault();

        if (e.target.classList.contains('creation-edit-btn'))
            return;

        let name = target.dataset.name;
        // un-select if clicked second time
        if (this.selected && this.selected.name === name) {
            name = null;
        }
        this.selectCreation(name);
    }

    /**
     * Artboard Placement click handler
     * @param {Object} data
     */
    checkPlacementClick (data) {
        const coords = data.type === 'click' ?
            { x: data.evt.pageX, y: data.evt.pageY } :
            null;
        if (!coords)
            return;

        const placement = app.artboard.frontStage.getPlacements().find((placement) => {
            const pos = placement.getBoundingClientRect();
            return (coords.x >= pos.left && coords.x <= pos.right
                && coords.y >= pos.top && coords.y <= pos.bottom);
        });

        if (this.mobile) {
            // mobile behavior
            if (this.selected && placement && placement.isEmpty()) {
                this.addItemToArtboard(this.selected.name, coords, placement, () => {
                    this.selectCreation(this.selected.name);
                });
            }
        } else {
            // desktop behavior
            if (!placement && data.target === app.artboard.backStage.stage) {
                if (this.selected) {
                    this.unselectCreation(this.selected.name);
                } else {
                    app.artboard.frontStage.unhighlightPlacements();
                }
            }
        }
    }

    /**
     * Set selected creation by name
     * @param {String|null} name
     */
    selectCreation (name) {
        this.selected = name ? this.getCreationByName(name) : null;

        // Update creations css-classes
        this.adjustCreationsUi();

        // Highlight/un-highlight associated placements
        this.highlightCreationPlacements(this.selected, this.selected ? true : false);
    }

    /**
     * Unselect creation by name
     * @param {String|null} name
     */
    unselectCreation (name = null) {
        if (!name || (this.selected && this.selected.name === name)) {
            this.selectCreation(null);
        }
    }

    /**
     * Set css-classes, update buttons visibility based on current selection
     */
    adjustCreationsUi () {
        Array.from(this.itemElems).forEach(itemElem => {
            const isSelected = this.selected && this.selected.name === itemElem.dataset.name;
            itemElem.classList.toggle(this.selectedClass, isSelected);
        });

        if (this.mobile) {
            const hiddenClass = 'hiddenCustomizationTool';
            const doneBtn = this.el.querySelector('.bct_done');
            const editBtn = this.el.querySelector('.bct_edit');
            const cancelBtn = this.el.querySelector('.bct_cancel');

            if (!this.selected) {
                app.sidebarHeaderView.title = '<strong>Your Creations:</strong> Select an item to edit or choose placement';

                doneBtn.classList.remove(hiddenClass);
                editBtn.classList.add(hiddenClass);
                cancelBtn.classList.add(hiddenClass);
            } else {
                app.sidebarHeaderView.title = '<strong>Your Creations:</strong> Place your item by choosing a location above';

                const hasPlacements = this.getCreationPlacements(this.selected).length > 0;
                editBtn.classList.remove(hiddenClass);
                doneBtn.classList.toggle(hiddenClass, !hasPlacements);
                cancelBtn.classList.toggle(hiddenClass, hasPlacements);
            }
        }
    }

    /**
     * Highlight associated artboard items
     * @param {Object|null} creation
     * @param {Boolean} editMode
     */
    highlightCreationPlacements (creation, editMode = false) {
        let placementNames = [];

        if (creation) {
            placementNames = this.getCreationPlacements(creation).map((placement) => {
                return placement.name();
            });
        }

        if ((placementNames || []).length) {
            app.artboard.frontStage.highlightPlacements(placementNames, editMode);
        } else {
            app.artboard.frontStage.unhighlightPlacements();
        }
    }

    /**
     * Creation edit handler
     * @param {Event} e
     * @param {HTMLElement} target
     */
    editCreation (e, target) {
        e.preventDefault();

        let creation = null;
        if (this.mobile) {
            creation = this.selected;
        } else {
            const name = target.dataset.name;
            creation = this.getCreationByName(name);
        }

        if (creation) {
            app.creationsCollection.trigger('creation:unselect', null);

            const routePath = creation.type === app.enums.TOOL_TYPE.CUSTOM_EMBROIDERY ?
                app.router.ROUTE_PATH.CUSTOM_EMBROIDERY :
                app.router.ROUTE_PATH.CUSTOM_PATCH;

            this.collection.setCurrent(creation);
            app.router.navigate(routePath);
        }
    }

    /**
     * Navigate to the main screen
     */
    navigateHome () {
        app.main.navigateHome();
    }

    /**
     * Remove callback
     */
    remove () {
        (this.dragDrops || []).forEach(obj => {
            obj.destroy();
        });
        app.artboard.backStage.stage.off('click tap', this.checkPlacementClick.bind(this));
        this.collection.off('creation:select', this.selectCreation);
        this.collection.off('creation:unselect', this.unselectCreation);

        super.remove();
    }
}
