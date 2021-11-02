'use strict';
import {app} from '/{{%VERSION%}}/js/app';
import {View} from '/{{%VERSION%}}/js/core/core';
import template from '/{{%VERSION%}}/html/templates/ItemsLibrary/ItemsLibraryView.html';

export class ItemsLibraryView extends View {
    initialize (options) {
        this.items = options.items || [];
        this.maxItemSize = options.maxItemSize;
        this.sidebarConf = Object.assign({ columnsNum: 2, showInfo: false }, options.sidebarConf);
        this.mobile = options.mobile;
        this.importTemplate = template;
        this.className = 'bct_text bct_tool_wrap';
        this.events = {
            'click .bct_itemsLibrary_list > .bct_tile': 'initializeModel',
            'click .weirdSubMenuDone' : 'done'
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
            app.sidebarHeaderView.title = this.sidebarConf.title || (this.mobile ? 'Add Graphics' : 'Click to Add Graphics');

        }, console.error.bind(console));
    }

    isArtboardHorizontal () {
        return app.artboard.direction === app.enums.DIRECTION.HORIZONTAL;
    }

    initializeModel (e, target) {
        e.preventDefault();

        const type = target.dataset.type || app.enums.TOOL_TYPE.IMAGE;
        const content = target.dataset.content || '';
        const name = target.dataset.name || '';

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
                                imgModel.editElement();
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

    done () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
