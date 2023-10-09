'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageControlsView } from './ImageControlsView.js';
import { ReplaceImageView } from '/{{%VERSION%}}/js/modules/Controls/Image/ReplaceImageView.js';
import template from '/{{%VERSION%}}/html/templates/AddImage/AddImageMobileView.html';

export class AddImageMobileView extends ImageControlsView {
    initialize (options) {
        this.sidebarTitle = options.title || 'Image Tool';
        this.className = 'bct_image bct_image_mobile bct_tool_wrap hidden-desktop';
        this.importTemplate = template;

        this.mobile = true;
        this.events = {
            'click .changeImage' : 'goToChange',
            'click .changeScale' : 'goToChangeScale',
            'click .changeRotation' : 'goToChangeRotation',
            'click .fitting' : 'goToFitFill',
            'click .centerImage' : 'centerElement',
            'click .weirdSubMenuDone' : 'back'
        };

        this.render();
        return this;
    }

    render () {
        const data = {
            attributes: this.model.attributes,
            controlsBlockEnabled: this.model.controlsBlockEnabled
        };

        this.template('AddImageMobileView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this._bindEvents();

            app.sidebarHeaderView.title = this.sidebarTitle;
        }, console.error.bind(console));
    }

    /**
     * Bind image view events
     */
    _bindEvents() {
        this.model.on('done:edit', this.render, this);
        this.model.on('cancel:edit', this.render, this);
    }

    /**
     * Navigate to the "Change Image" screen
     */
    goToChange () {
        const replaceImageView = new ReplaceImageView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(replaceImageView.el);
        app.sidebarHeaderView.title = 'Change Image';
    }

    /**
     * Navigate to the "Scale Image" screen
     */
    goToChangeScale () {
        const scaleView = this.initImageScale(this.el);
        if (scaleView) {
            app.sidebarHeaderView.title = 'Scale';
        }
    }

    /**
     * Navigate to the "Rotate Image" screen
     */
    goToChangeRotation () {
        const rotateView = this.initImageRotate(this.el);
        if (rotateView) {
            app.sidebarHeaderView.title = 'Rotate';
        }
    }

    /**
     * Navigate to the "Fit|Fill Image" screen
     */
    goToFitFill () {
        const fittingView = this.initImageFitFill(this.el);
        if (fittingView) {
            app.sidebarHeaderView.title = 'Fitting';
        }
    }

    /**
     * Navigate to home page
     */
    back () {
        app.main.navigateHome();
    }

    remove () {
        this.model.off('done:edit', this.render);
        this.model.off('cancel:edit', this.render);

        super.remove();
    }
}
