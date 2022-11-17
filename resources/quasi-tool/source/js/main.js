/**
 * Ihor Shamrai @ Guidance © 2019
 * This is the main file to kickstart the app
 * Handles global events, injects to app with common elements etc etc
 * */
'use strict';
import mainStyle from '/{{%VERSION%}}/design/styles/main.scss';
import { app } from '/{{%VERSION%}}/js/app';
import Router from '/{{%VERSION%}}/js/router';
import { Artboard } from '/{{%VERSION%}}/js/modules/Artboard/Artboard';
import { ItemModel } from '/{{%VERSION%}}/js/modules/Base/ItemModel';
import { ItemsCollection } from '/{{%VERSION%}}/js/modules/Base/ItemsCollection';
import { ArtboardTabsCollection } from "/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsCollection";
import { ToolInstancePopup } from "/{{%VERSION%}}/js/modules/ToolPopup/ToolInstancePopup";
import html from '/{{%VERSION%}}/main.html';
import uuid from 'uuid';

export const BaseEnums = Object.freeze({
    TYPE: {
        SKATEBOARD: 'SKATEBOARD',
        GRIPTAPE: 'GRIPTAPE',
        TOP_GRAPHIC: 'TOP_GRAPHIC',
        TSHIRT: 'T-SHIRT',
        TSHIRT_BACK: 'T-SHIRT-BACK',
        TSHIRT_FULL: 'T-SHIRT-FULL',
        TSHIRT_FRONT_BACK: 'T-SHIRT-FRONT-BACK',
        HOODIE: 'HOODIE',
        HOODIE_BACK: 'HOODIE-BACK',
        HOODIE_FULL: 'HOODIE-FULL',
        HOODIE_FRONT_BACK: 'HOODIE-FRONT-BACK',
        LONG_SLEEVE: 'LONG-SLEEVE',
        LONG_SLEEVE_BACK: 'LONG-SLEEVE-BACK',
        LONG_SLEEVE_FULL: 'LONG-SLEEVE-FULL',
        LONG_SLEEVE_FRONT_BACK: 'LONG-SLEEVE-FRONT-BACK',
        PANTS: 'PANTS',
        UNDEFINED: 'UNDEFINED',
        TOOL_POPUP: 'TOOL_POPUP'
    },
    STAGE: {
        'SKATEBOARD': {
            SIZE_ORIG: {
                width: 1356,
                height: 4978
            },
            SIZE_INIT: {
                width: 160,
                height: 4978 / (1356 / 160)
            }
        },
        'GRIPTAPE': {
            SIZE_ORIG: {
                width: 1356,
                height: 4978
            },
            SIZE_INIT: {
                width: 160,
                height: 4978 / (1356 / 160)
            }
        },
        'T-SHIRT': {
            SIZE_ORIG: {
                width: 5526,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (5526 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'T-SHIRT-BACK': {
            SIZE_ORIG: {
                width: 5526,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (5526 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'T-SHIRT-FULL': {
            SIZE_ORIG: {
                width: 5526,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (5526 / 500)
            },
            ZOOM: {
                min: 0.6,
                max: 5
            }
        },
        'T-SHIRT-FRONT-BACK': {
            SIZE_ORIG: {
                width: 5526,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (5526 / 500)
            },
            ZOOM: {
                min: 0.6,
                max: 5
            }
        },
        'HOODIE': {
            SIZE_ORIG: {
                width: 3982,
                height: 4803
            },
            SIZE_INIT: {
                width: 500,
                height: 4803 / (3982 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'HOODIE-BACK': {
            SIZE_ORIG: {
                width: 3982,
                height: 4803
            },
            SIZE_INIT: {
                width: 500,
                height: 4803 / (3982 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'HOODIE-FULL': {
            SIZE_ORIG: {
                width: 3982,
                height: 4803
            },
            SIZE_INIT: {
                width: 500,
                height: 4803 / (3982 / 500)
            },
            ZOOM: {
                min: 0.5,
                max: 4
            }
        },
        'HOODIE-FRONT-BACK': {
            SIZE_ORIG: {
                width: 3982,
                height: 4803
            },
            SIZE_INIT: {
                width: 500,
                height: 4803 / (3982 / 500)
            },
            ZOOM: {
                min: 0.5,
                max: 4
            }
        },
        'LONG-SLEEVE': {
            SIZE_ORIG: {
                width: 6150,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (6150 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'LONG-SLEEVE-BACK': {
            SIZE_ORIG: {
                width: 6150,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (6150 / 500)
            },
            ZOOM: {
                min: 0.8,
                max: 6
            }
        },
        'LONG-SLEEVE-FULL': {
            SIZE_ORIG: {
                width: 6150,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (6150 / 500)
            },
            ZOOM: {
                min: 0.6,
                max: 6
            }
        },
        'LONG-SLEEVE-FRONT-BACK': {
            SIZE_ORIG: {
                width: 6150,
                height: 4978
            },
            SIZE_INIT: {
                width: 500,
                height: 4978 / (6150 / 500)
            },
            ZOOM: {
                min: 0.6,
                max: 6
            }
        },
        'PANTS': {
            SIZE_ORIG: {
                width: 5936,
                height: 2520
            },
            SIZE_INIT: {
                width: 480,
                height: 2520 / (5936 / 480)
            },
            ZOOM: {
                min: 0.8,
                max: 5
            }
        },
        'UNDEFINED': {
            SIZE_ORIG: {
                width: 1356,
                height: 2034
            },
            SIZE_INIT: {
                width: 160,
                height: 2034 / (1356 / 160)
            }
        },
        'TOP_GRAPHIC': {
            SIZE_ORIG: {
                width: 1900,
                height: 2400
            },
            SIZE_INIT: {
                width: 160,
                height: 2400 / (1900 / 160)
            }
        }
    },
    BACKGROUND_SELECTOR_TYPE: {
        SIMPLE: 'simple',
        CUSTOM: 'custom'
    },
    DIRECTION: {
        HORIZONTAL: 'horizontal',
        VERTICAL: 'vertical'
    },
    TOOL_TYPE: {
        IMAGE: 'image',
        TEXT: 'text',
        COLOR_BY_NUMBER: 'colorByNumber',
        COLOR_BY_AREA: 'colorByArea',
        CUSTOM_TEXT: 'customText',
        CHANGE_IMAGE: 'changeImage',
        AI: 'artificialIntelligence'
    },
    SWATCH_TYPE: {
        COLOR: 'color',
        PATTERN: 'pattern'
    },
    BODY_CSS_CLASS: 'quasi_tool_opened',
    MOBILE_BREAKPOINT: 992,
    IMAGE_CONTROLS_BLOCK: {
        fill: true,
        fit: true,
        scale: true,
        rotate: true,
        center: true,
        change: true,
        reset: false,
        done: true
    },
    CHANGE_TEXT_CONTROLS_BLOCK: {
        reset: true,
        done: true
    },
    COLOR_BY_NUMBER_CONTROLS_BLOCK: {
        reset: true,
        done: true
    }
});

export class Main {
    constructor (options) {
        if (!options.el) {
            throw new Error('"el" property is required');
        }

        this.el = options.el; // main element to attach to
        this.initMainElem();

        if (options.config.tools.addImage) {
            this.initFileUploader();
        }

        this.exportFunc = options.exportResult || this.exportDefault;
        this.closeTool = options.closeTool || this.closeTool;
        this.onBackgroundChanged = typeof (options.onBackgroundChanged) === 'function' ?
                                    options.onBackgroundChanged.bind(this) :
                                    function () { };

        this.initApp(options.config);

        this.navigateAfterInit();
    }

    initMainElem () {
        this.el.innerHTML = html;
        this.updateBodyAndMeta(true);

        /**
         * Binding to have proper state management based on links
         * */
        this.el.addEventListener('click', function (event) { //will listen to all clicks on the element and trigger on click on links
            let target = event.target,
                href = target.getAttribute('href');

            if (!href && target.tagName.toLowerCase() !== 'a') {
                href = target.getAttribute('nav-link');
            }

            if ((!target.hostname || target.hostname === window.location.hostname) && target.getAttribute('target') !== '_blank' && href && href !== '#') {
                event.preventDefault();
                app.router.navigate(href);
            }
        });
    }

    /**
     * Responsible for adding/removing specific class to the body tag
     * and making sure <meta name="viewport" /> is accurate for mobile devices
     * */
    updateBodyAndMeta (open) {
        let metaViewport = document.head.querySelector('meta[name=viewport]');
        if (!metaViewport) {
            metaViewport = document.createElement('meta');
            metaViewport.name = 'viewport';
            metaViewport.setAttribute('content', 'width=device-width');
            document.head.appendChild(metaViewport);
        }
        if (!window._quasi_meta_viewport_orig) {
            window._quasi_meta_viewport_orig = metaViewport.getAttribute('content');
        }

        if (open) {
            document.body.classList.add(BaseEnums.BODY_CSS_CLASS);
            if (this.isMobile()) {
                metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=1.0, user-scalable=0, minimal-ui');
            }
        } else {
            document.body.classList.remove(BaseEnums.BODY_CSS_CLASS);
            if (this.isMobile()) {
                metaViewport.setAttribute('content', window._quasi_meta_viewport_orig);
            }
        }
    }

    initApp (config) {
        app.enums = BaseEnums;
        app.config = config;
        app.main = this;
        app.export = this.export;

        /**
         * Konva canvas initializing
         * */
        app.artboard = new Artboard({
            mainElem: this.el.querySelector('.bct_main'),
            parentElem: this.el.querySelector('.bct_canvas_wrapper'),
            backStageElem: this.el.querySelector('.bct_canvas_main'),
            frontStageElem: this.el.querySelector('.bct_canvas_front'),
            frontImgElem: this.el.querySelector('.bct_canvas_front_img'),
            type: config.type || BaseEnums.TYPE.SKATEBOARD,
            direction: config.direction || BaseEnums.DIRECTION.VERTICAL,
            hasTabs: (config.tabs || []).length > 1
        });

        /**
         * Global modules
         * */
        app.itemsCollection = new ItemsCollection([], {
            model: ItemModel,
            backStage: app.artboard.backStage,
            frontStage: app.artboard.frontStage
        });

        if ((config.tabs || []).length > 1) {
            app.tabsCollection = new ArtboardTabsCollection([], {
                tabs: config.tabs,
                items: config.items || {}
            });
        } else {
            const savedConf = config.items[0] || {};
            app.itemsCollection.restoreSavedData(savedConf.items || []);
        }

        if (this.isMobile()) {
            app.toolPopup = new ToolInstancePopup({
                el: this.el.querySelector('.bct_tool_instance_popup')
            });
        }

        if (!config.admin) {
            this.initRequiredTools();
        } else {
            this.initAdminTools();
        }


        /**
         * Kickstart the app
         * */
        app.router = new Router();
    }

    initRequiredTools () {
        if (app.config.tools.colorByNumber && app.config.tools.colorByNumber.required) {
            app.itemsCollection.initColorByNumber();
        }

        if (app.config.tools.colorByArea && app.config.tools.colorByArea.required) {
            app.itemsCollection.initColorByArea();
        }

        if (app.config.tools.customText && app.config.tools.customText.required) {
            app.itemsCollection.initCustomText();
        }

        if (app.config.tools.customImageChange && app.config.tools.customImageChange.required) {
            app.itemsCollection.initChangeImage();
        }
    }

    initAdminTools () {
        if (!app.config.admin)
            return;

        if (app.config.tools.adminImages) {
            app.itemsCollection.initAdminImages(app.config.tools.adminImages);
        }

        if (app.config.tools.adminCustomText) {
            app.itemsCollection.initAdminCustomText(app.config.tools.adminCustomText);
        }
    }

    /**
     * The file uploader stuff.
     * Handles drag'n'drop of the files and change on the file input
    * */
    initFileUploader () {
        const toggleDragOver = ((flag) => {
            let el = this.el.querySelector('.DragOver');
            flag = typeof flag === 'boolean' ? flag : !el.classList.contains('active');
            el.classList.toggle('active', flag);
        });
        const onFileDragDropComplete = ((files) => {
            let regExp = /image\/.*/;
            for (let i = 0, length = files.length; i < length; i++) {
                if (regExp.test(files[i].type)) {
                    app.itemsCollection.initImageModel(files[i]);
                } else {
                    //TODO show some note about not accepting other file types?
                }
            }
        });

        this.el.addEventListener('dragover', (e) => {
            e.preventDefault();
            const items = e.dataTransfer.items;
            if (items.length > 0 && items[0].kind === 'file') {
                toggleDragOver(true);
            }
        });
        this.el.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            let files = e.dataTransfer.files;
            onFileDragDropComplete(files);
            toggleDragOver(false);
        });
        this.el.addEventListener('dragleave', (e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
                toggleDragOver(false);
            }
        });
        /*FIXME there can be no #FileInput as of yet. Should be event delegation? Element creation on the fly?*/
        this.el.querySelector('#CustomizationToolFileInput').addEventListener('change', (e) => {
            let files = e.target.files;
            onFileDragDropComplete(files);
            e.target.value = '';
        });
    }

    /**
     * Check if itemsLibrary has navigateAfterInit = true
     * It's a workaround for views which do not have models
     */
    navigateAfterInit() {
        if (app.config.tools.itemsLibrary && app.config.tools.itemsLibrary.navigateAfterInit) {
            app.router.navigate(app.router.ROUTE_PATH.ADD_ITEMS);
        }
        return this;
    }

    updateCustomBackground (data) {
        if (app.config.tools.backgroundSelector.type === BaseEnums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            app.config.tools.backgroundSelector.defaultOptionId = data.id;
            app.artboard.background = app.artboard.getBackgroundObjectByConfig();
            app.artboard.setBackgroundColor(app.artboard.background);
            //app.router.uiResolver.adjustBgControl();
        }
    }

    isMobile () {
        const elem = document.createElement("div");
        elem.classList.add('hidden-mobile');

        this.el.appendChild(elem);
        const res = window.getComputedStyle(elem).display === "none";

        elem.remove();
        return res;
    }

    toggleOverlay (show) {
        this.el.querySelector('.bct_overlay').style.display = show ? 'block' : 'none';
    }

    refreshBoardView (fitToScreen) {
        if (fitToScreen) {
            app.zoomView.fitToScreen();
        } else {
            app.artboard.refreshStages();
        }
    }

    navigateHome () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }

    exportResult () {
        this.toggleOverlay(true);

        let data = [];
        if ((app.config.tabs || []).length > 1) {
            data = app.tabsCollection.convertToJSON();
        } else {
            let resItems = app.itemsCollection.convertToJSON(),
                resBg = app.artboard.frontStage.fillColor,
                hasChanges = (resItems || []).length > 0;

            if (!hasChanges && app.config.exportWithBackground) {
                const initBg = app.config.initBackground || app.artboard.frontStage.defaultFillColor;
                hasChanges = resBg && resBg.toLowerCase() !== initBg.toLowerCase();
            }

            // Export result if there are some items OR background is changed
            // In other case return previous saved data
            data = hasChanges ? [{
                tab: null,
                image: {
                    src: app.artboard.convertToImage(true),
                    name: uuid() + '.png'
                },
                model: {
                    background: resBg,
                    items: resItems
                }
            }] : [];
        }

        this.exportFunc(data, () => {
            this.toggleOverlay(false);
        });
    }

    exportDefault (data, callback) {
        data.forEach((d) => {
            const link = window.document.createElement('a');
            link.download = d.image.name;
            link.href = d.image.src;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
        callback();
    }

    closeTool () {
        const modalElement = document.querySelector('.customPopup');

        app.itemsCollection.removeTransformers();
        app.router.navigate(app.router.ROUTE_PATH.MAIN);

        if (modalElement) {
            modalElement.remove();
        }
        this.updateBodyAndMeta(false);
    }

    destroy () {
        if (app.tabsCollection) {
            app.tabsCollection.clearAllTabs();
            app.tabsCollection.destroy();
        }
        if (app.artboardTabsView) {
            app.artboardTabsView.destroy();
        }

        if (app.toolPopup) {
            app.toolPopup.destroy();
        }

        app.itemsCollection.removeTransformers();
        app.itemsCollection.destroy();

        app.artboard.destroy();
        app.router = null;

        this.el.innerHTML = '';
        this.updateBodyAndMeta(false);
    }
}
