'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { TextControlsView } from "./TextControlsView.js";
import template from '/{{%VERSION%}}/html/templates/AddText/EditTextView.html';

export class EditTextView extends TextControlsView {
    initialize (options) {
        this.className = 'bct_text bct_tool_wrap hidden-mobile';
        this.importTemplate = template;

        this.mobile = false;
        this.controls = Object.assign({}, app.enums.TEXT_CONTROLS, options.controls);
        this.controlViews = [];

        this.listenTo(app.router, 'navigate', this.stopListeningEverything);

        this.render();
        return this;
    }

    render () {
        const data = Object.assign({}, this.model ? this.model.attributes : {});
        data.name = data.name || '';
        data.controls = this.controls;

        this.template('editTextView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.setSidebar();
        }, console.error.bind(console));
    }

    setSidebar () {
        app.sidebarHeaderView.title = 'Text Tool';

        const sidebarControls = this.getSidebarControls();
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

    getSidebarControls () {
        return [
            {
                method: this.initEditText.bind(this),
                element: '.editTextViewWrap',
                config: true
            },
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
            },
            {
                method: this.initTextAlign.bind(this),
                element: '.textAlignmentViewWrap',
                config: this.controls.textAlign
            },
            {
                method: this.initTextOrientation.bind(this),
                element: '.textOrientationViewWrap',
                config: this.controls.orientation
            },
            {
                method: this.initTextEffect,
                element: '.textEffectViewWrap',
                config: this.controls.textEffect
            },
            {
                method: this.initTextScale.bind(this),
                element: '.textScaleViewWrap',
                config: this.controls.scale
            },
            {
                method: this.initTextRotate.bind(this),
                element: '.textRotateViewWrap',
                config: this.controls.rotate
            }
        ];
    }

    stopListeningEverything () {
        this.stopListening();
        this.off();
    }

    remove () {
        this.stopListening(app.router, 'navigate', this.stopListeningEverything);

        this.controlViews.forEach((controlView) => {
            controlView.remove();
        });
        this.controlViews = [];

        super.remove();
    }
}
