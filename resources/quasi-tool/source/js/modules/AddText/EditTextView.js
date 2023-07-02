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

        this.events = {
            'click .bct_done': 'onDone',
            'click .bct_cancel': 'onCancel'
        };

        this.listenTo(app.router, 'navigateTo', this.onNavigateAway);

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

    /**
     * Set Edit Text sidebar
     */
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

    /**
     * Set text controls based on config
     * @return {Array}
     */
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

    /**
     * "Done" button click event-handler
     */
    onDone () {
        if (!this.model)
            return;

        if (!this.model.get('name').trim().length) {
            this.model.trigger('delete:textModel', this);
            return;
        }

        if (this.model.get('isNew')) {
            this.model.set('isNew', false);
        }

        this.stopListening(app.router, 'navigateTo', this.onNavigateAway);
        app.main.navigateHome();
    }

    /**
     * "Cancel" button click event-handler
     * @param {Event|null} e
     */
    onCancel (e = null) {
        if (!this.model)
            return;

        if (this.model && this.model.get('isNew')) {
            this.model.trigger('delete:textModel', this);
        } else {
            this.controlViews.forEach((controlView) => {
                if (typeof(controlView.cancel) === 'function')
                controlView.cancel(e || new Event('click'));
            });
            this.stopListening(app.router, 'navigateTo', this.onNavigateAway);
            app.main.navigateHome();
        }
    }

    /**
     * Before navigating to another route
     * @param {String} route
     */
    onNavigateAway (route) {
        if (this.model) {
            this.onDone();
        }
    }

    remove () {
        this.stopListening(app.router, 'navigateTo', this.onNavigateAway);

        this.controlViews.forEach((controlView) => {
            controlView.remove();
        });
        this.controlViews = [];

        super.remove();
    }
}
