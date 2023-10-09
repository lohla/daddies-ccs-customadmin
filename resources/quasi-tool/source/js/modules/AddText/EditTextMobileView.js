'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { TextControlsView } from "./TextControlsView.js";
import template from '/{{%VERSION%}}/html/templates/AddText/EditTextMobileView.html';

export class EditTextMobileView extends TextControlsView {
    initialize (options) {
        this.className = 'bct_text bct_tool_wrap bct_text_mobile hidden-desktop';
        this.importTemplate = template;

        this.mobile = true;
        this.controls = Object.assign({}, app.enums.TEXT_CONTROLS, options.controls);

        this.events = {
            'click .editText': 'goToChange',
            'click .changeFont': 'goToChangeFont',
            'click .changeSize': 'goToChangeSize',
            'click .changeColor': 'goToChangeColor',
            'click .changeStyle': 'goToChangeStyle',
            'click .changeAlignment': 'goToChangeAlignment',
            'click .changeOrientation': 'goToChangeOrientation',
            'click .changeEffect': 'goToChangeEffect',
            'click .changeScale': 'goToChangeScale',
            'click .changeRotation': 'goToChangeRotation',
            'click .centerImage': 'centerElement',
            'click .weirdSubMenuDone': 'onComplete'
        };

        this.model.on('done:edit', this.onControlExit, this);
        this.model.on('cancel:edit', this.onControlExit, this);
        this.listenTo(app.router, 'navigateTo', this.onNavigateAway);

        this.render(true);
        return this;
    }

    render (initialRender = false) {
        const data = Object.assign({}, this.model ? this.model.attributes : {});
        data.name = data.name || '';
        data.controls = this.controls;

        this.template('AddTextMobileView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            app.sidebarHeaderView.title = 'Text Tool';

            if (initialRender && this.model && this.model.get('isNew')) {
                this.goToChange();
            }
        }, console.error.bind(console));
    }

    goToChange () {
        const editTextView = this.initEditText(this.el);
        if (editTextView) {
            app.sidebarHeaderView.title = 'Edit Text';
        }
    }

    /**
     * Navigate to the "Font Family" screen
     */
    goToChangeFont () {
        const fontFamilyView = this.initFontFamily(this.el);
        if (fontFamilyView) {
            app.sidebarHeaderView.title = 'Change Font';
        }
    }

    /**
     * Navigate to the "Font Size" screen
     */
    goToChangeSize () {
        const fontSizeView = this.initFontSize(this.el);
        if (fontSizeView) {
            app.sidebarHeaderView.title = 'Font Size';
        }
    }

    /**
     * Navigate to the "Text Color" screen
     */
    goToChangeColor () {
        const textColorView = this.initTextColor(this.el, this.controls.color);
        if (textColorView) {
            app.sidebarHeaderView.title = 'Text Color';
        }
    }

    /**
     * Navigate to the "Text Style" screen
     */
    goToChangeStyle () {
        const styleView = this.initFontStyle(this.el);
        if (styleView) {
            app.sidebarHeaderView.title = 'Change Style';
        }
    }

    /**
     * Navigate to the "Text Alignment" screen
     */
    goToChangeAlignment () {
        const alignmentView = this.initTextAlign(this.el);
        if (alignmentView) {
            app.sidebarHeaderView.title = 'Text Alignment';
        }
    }

    /**
     * Navigate to the "Text Orientation" screen
     */
    goToChangeOrientation () {
        const orientView = this.initTextOrientation(this.el);
        if (orientView) {
            app.sidebarHeaderView.title = 'Text Orientation';
        }
    }

    /**
     * Navigate to the "Text Effect" screen
     */
    goToChangeEffect () {
        const effectView = this.initTextEffect(this.el);
        if (effectView) {
            app.sidebarHeaderView.title = 'Text Effect';
        }
    }

    /**
     * Navigate to the "Scale Text" screen
     */
    goToChangeScale () {
        const scaleView = this.initTextScale(this.el);
        if (scaleView) {
            app.sidebarHeaderView.title = 'Scale';
        }
    }

    /**
     * Navigate to the "Rotate Text" screen
     */
    goToChangeRotation () {
        const rotateView = this.initTextRotate(this.el);
        if (rotateView) {
            app.sidebarHeaderView.title = 'Rotate';
        }
    }

    /**
     * Control Done/Cancel button event-handler
     * @param {Event} e
     */
    onControlExit (e) {
        this.render(false);
    }

    /**
     * Done button event-handler (on text control level)
     */
    onControlDone () {
        if (this.model && this.model.get('isNew')) {
            if (this.model.get('name').trim().length) {
                this.model.set('isNew', false);
            } else {
                this.model.trigger('delete:textModel', this);
                return;
            }
        }

        this.render();
    }

    /**
     * Done button event-handler
     */
    onComplete () {
        if (this.model.get('isNew')) {
            this.model.set('isNew', false);
        }

        this.stopListening(app.router, 'navigateTo', this.onNavigateAway);
        app.main.navigateHome();
    }

    /**
     * Before navigating to another route
     * @param {String} route
     */
    onNavigateAway (route) {
        if (this.model && this.model.get('isNew')) {
            this.onControlDone();
        }
    }

    remove () {
        this.model.off('done:edit', this.onControlExit);
        this.model.off('cancel:edit', this.onControlExit);
        this.stopListening(app.router, 'navigateTo', this.onNavigateAway);

        super.remove();
    }
}
