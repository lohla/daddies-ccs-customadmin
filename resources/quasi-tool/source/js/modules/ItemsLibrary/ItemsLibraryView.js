'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { View } from '/{{%VERSION%}}/js/core/core';
import { DragAndDrop } from '/{{%VERSION%}}/js/ui/drag-and-drop';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import template from '/{{%VERSION%}}/html/templates/ItemsLibrary/ItemsLibraryView.html';
import { throttle } from 'underscore';

export class ItemsLibraryView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'itemsLibrary bct_tool_wrap';
        this.items = options.items || [];
        this.maxItemSize = options.maxItemSize;
        this.sidebarConf = Object.assign({ columnsNum: 2, showInfo: false }, options.sidebarConf);
        this.mobile = options.mobile;
        this.dragDropElements = {
            dropzone: app.artboard.frontImgElem,
            container: app.main.el
        };

        this.events = {
            'click .bct_done': 'done'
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
            app.sidebarHeaderView.title = this.sidebarConf.title || 'Drag & Drop Tool';

            this.bindAddToEvents();

            if (!this.mobile) {
                this.el.querySelector('.itemsLibraryList').addEventListener('scroll', throttle(() => {
                    this.onScroll();
                }, 20, {leading: false}));
                this.onScroll();
            }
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
                    container: this.dragDropElements.container,
                    dropzone: this.dragDropElements.dropzone,
                    onDrop: (event, elem) => {
                        const coords = {
                            x: event.x,
                            y: event.y
                        };
                        this.addItemToArtboard(elem, coords);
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

    addItemToArtboard (itemElem, coords) {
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
                                if (coords) {
                                    this.setItemPosition(imgModel, coords);
                                } else {
                                    imgModel.centerElement();
                                }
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

    setItemPosition (imgModel, absoluteCoords) {
        const container = app.artboard;

        // Calc drop position relative to the container
        const containerRect = this.dragDropElements.container.getBoundingClientRect();
        const dropzoneRect = this.dragDropElements.dropzone.getBoundingClientRect();

        const dropzonePosDiff = {
            x: containerRect.left - dropzoneRect.left,
            y: containerRect.top - dropzoneRect.top
        };
        const dropRelativeCoords = {
            x: absoluteCoords.x + dropzonePosDiff.x,
            y: absoluteCoords.y + dropzonePosDiff.y
        };

        // Calc drop position relative to the working area
        const workingArea = container.frontStage.getWorkingArea();
        const workingAreaPos = BaseHelper.getRotatedCoords(workingArea.x * container.zoom, workingArea.y * container.zoom, container.rotationAngle);

        let topLeftCoords = {
            x: (dropRelativeCoords.x - workingAreaPos.x),
            y: (dropRelativeCoords.y - workingAreaPos.y)
        };

        // Make sure rotation is included into calculations
        const rotated = this.isArtboardHorizontal();
        if (rotated) {
            const workingAreaSize = BaseHelper.getRotatedScaledSize(workingArea, container.zoom, container.rotationAngle);
            topLeftCoords = {
                x: topLeftCoords.y,
                y: workingAreaSize.width - topLeftCoords.x
            };
        }

        // Take into consideration image size
        const itemSize = BaseHelper.getRotatedScaledSize(imgModel.attributes.backStageItem.size(), container.zoom, imgModel.getRotation());
        const itemCoords = {
            x: (topLeftCoords.x - itemSize.width / 2) / container.zoom,
            y: (topLeftCoords.y - (rotated ? -1 : 1) * itemSize.height / 2) / container.zoom
        }

        imgModel.setPosition(itemCoords);
    }

    isArtboardHorizontal () {
        return app.artboard.direction === app.enums.DIRECTION.HORIZONTAL;
    }

    onScroll () {
        if (this.mobile)
            return;

        const listElem = this.el.querySelector('.itemsLibraryList'),
            hasScroll = listElem.scrollHeight > listElem.clientHeight,
            scrollPos = listElem.scrollTop,
            scrollTopClass = 'shadowTop',
            scrollBottonClass = 'shadowBottom';

        this.el.classList.remove(scrollTopClass);
        this.el.classList.remove(scrollBottonClass);

        if (hasScroll && scrollPos > 0) {
            this.el.classList.add(scrollTopClass);
        }
        if (hasScroll && (scrollPos + listElem.offsetHeight) < listElem.scrollHeight) {
            this.el.classList.add(scrollBottonClass);
        }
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
