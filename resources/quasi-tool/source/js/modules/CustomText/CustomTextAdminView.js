'use strict';
import { TextControlsView } from "/{{%VERSION%}}/js/modules/AddText/TextControlsView.js";
import { FontSelectModel, FontSelectCollection, FontSelectCollectionView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/CustomText/CustomTextAdminView.html';

export class CustomTextAdminView extends TextControlsView {
    initialize (options) {
        this.className = 'bct_custom_text bct_text bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = false;
        this.controls = {
            fontFamily: true,
            fontSize: true,
            fontStyle: true,
            color: {
                simple: true,
                palette: null
            }
        };
        this.controlViews = [];

        this.render();
        return this;
    }

    render () {
        const data = {
            controls: this.controls
        };
        this.template('CustomTextAdminView', data).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.setAdminSidebar();
        }, console.error.bind(console));
    }

    setAdminSidebar () {
        const sidebarControls = this.getAdminSidebarControls();
        sidebarControls.forEach((control) => {
            const controlElem = this.el.querySelector(control.element);
            if (!controlElem)
                return;

            const controlView = control.method.call(this, controlElem, control.config);
            if (controlView) {
                this.controlViews.push(controlView);
            }
        });
    }

    getAdminSidebarControls () {
        return [
            {
                method: this.initFontFamily.bind(this),
                element: '.fontFamilyViewWrap',
                config: this.controls.fontFamily
            },
            {
                method: this.initFontSize.bind(this),
                element: '.fontSizeViewWrap',
                config: this.controls.fontSize
            },
            {
                method: this.initTextColor.bind(this),
                element: '.textColorViewWrap',
                config: this.controls.color
            },
            {
                method: this.initFontStyle.bind(this),
                element: '.textStyleViewWrap',
                config: this.controls.fontStyle
            }
        ];
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    /*reset (e) {
        e.preventDefault();

        this.model.resetElement();
        this.render();
    }*/

    remove () {
        this.controlViews.forEach((controlView) => {
            controlView.remove();
        });
        this.controlViews = [];

        super.remove();
    }
}
