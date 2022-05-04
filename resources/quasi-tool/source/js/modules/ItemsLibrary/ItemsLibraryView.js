'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import {View} from '/{{%VERSION%}}/js/core/core';
import {DragAndDrop} from '/{{%VERSION%}}/js/ui/drag-and-drop';
import template from '/{{%VERSION%}}/html/templates/ItemsLibrary/ItemsLibraryView.html';

export class ItemsLibraryView extends View {
    initialize (options) {
        this.items = options.items || [];
        this.maxItemSize = options.maxItemSize;
        this.sidebarConf = Object.assign({ columnsNum: 2, showInfo: false }, options.sidebarConf);
        this.mobile = options.mobile;
        this.importTemplate = template;
        this.className = 'itemsLibrary bct_tool_wrap';
        this.events = {
            'click .bct_done' : 'done'
        };

        this.render();

        return this;
    }

    render () {
        const model = {
            items: this.items,
            additionalClass: this.sidebarConf.additionalClass || '',
            columnsNum: this.sidebarConf.columnsNum,
            showInfo: this.sidebarConf.showInfo,
            mobile: this.mobile
        };
        this.template(this.constructor.name, model, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.bindAddToEvents();
            app.sidebarHeaderView.title = this.sidebarConf.title || 'Drag & Drop Tool';
        }, console.error.bind(console));
    }

    bindAddToEvents() {
        this.dragDrops = [];

        Array.from(this.el.querySelectorAll('.itemsLibraryList > .bct_tile')).forEach(itemElem => {
            if (this.mobile) {
                // Add item on click
                itemElem.addEventListener('click', this.itemClickHandler.bind(this), false);
            } else {
                // Init drag&drop
                const dragDrop = new DragAndDrop(itemElem, {
                    dropzone: app.artboard.frontImgElem,
                    container: app.main.el,
                    onDrop: (elem) => {
                        this.addItemToArtboard(elem);
                    }
                });
                this.dragDrops.push(dragDrop);
            }
        });
    }

    itemClickHandler(e) {
        e.preventDefault();
        this.addItemToArtboard(e.currentTarget);
    }

    addItemToArtboard (itemElem) {
        const type = itemElem.dataset.type || app.enums.TOOL_TYPE.IMAGE;
        const content = itemElem.dataset.content || '';
        const name = itemElem.dataset.name || 'Drag & drop item';

        if (content) {
            switch (type) {
                case app.enums.TOOL_TYPE.IMAGE:
                    const additionalConfig = {
                        rotation: this.isArtboardHorizontal() ? 270 : 0,
                        controlsBlockEnabled: {
                            fill: true,
                            fit: true,
                            change: false
                        }
                    };
                    app.itemsCollection.initImageModel(content, additionalConfig)
                        .then((imgModel) => {
                            imgModel.initialized.then((imgModel) => {
                                const maxSize = this.maxItemSize ? this.maxItemSize : app.artboard.frontStage.getWorkingArea();
                                imgModel.set('name', name);
                                imgModel.set('path', content);
                                imgModel.fitToSize(maxSize);
                                imgModel.centerElement();
                                imgModel.selectElement();
                            });
                        });

                    break;

                case app.enums.TOOL_TYPE.TEXT:
                    app.itemsCollection.parseText(content)
                        .then(model => model.editElement(app.router.ROUTE_PATH.ADD_TEXT));

                    break;
            }
        }
    }

    isArtboardHorizontal () {
        return app.artboard.direction === app.enums.DIRECTION.HORIZONTAL;
    }

    done () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }

    remove () {
        (this.dragDrops || []).forEach(obj => {
            obj.destroy();
        });

        super.remove();
    }
}
