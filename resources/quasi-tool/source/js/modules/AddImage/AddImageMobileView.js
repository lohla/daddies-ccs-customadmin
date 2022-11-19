'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageControlsView } from './ImageControlsView.js';
import { ReplaceImageView, ImageFittingView, RotateView, ScaleView } from '/{{%VERSION%}}/js/modules/Controls/Image/_mixin';
import template from '/{{%VERSION%}}/html/templates/AddImage/AddImageMobileView.html';

export class AddImageMobileView extends ImageControlsView {
    initialize (options) {
        this.sidebarTitle = options.title || 'Image Tool';
        this.className = 'bct_image bct_image_mobile bct_tool_wrap hidden-desktop';
        this.importTemplate = template;
        this.rotationSnaps = [0, 45, 90, 135, 180, 225, 270, 315, 360];
        this.events = {
            'click .changeImage' : 'goToChange',
            'click .changeScale' : 'goToScale',
            'click .changeRotation' : 'goToRotate',
            'click .centerImage' : 'centerElement',
            'click .fitting' : 'goToFitting',
            'click .weirdSubMenuDone' : 'back'
        };
        this.render();
        return this;
    }
    render () {
        const config = {
            attributes: this.model.attributes,
            controlsBlockEnabled: this.model.controlsBlockEnabled
        };

        this.template('AddImageView', config, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this._unbindEvents();
            this._bindEvents();

            app.sidebarHeaderView.title = this.sidebarTitle;
            app.main.refreshBoardView();
        }, console.error.bind(console));
    }

    _bindEvents() {
        this.model.on('done', this.render, this);
        this.model.on('cancel', this.render, this);
    }

    _unbindEvents() {
        this.model.off('done', this.render);
        this.model.off('cancel', this.render);
    }

    goToChange () {
        const replaceImageView = new ReplaceImageView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(replaceImageView.el);
        app.sidebarHeaderView.title = 'Change Image';
    }
    goToRotate () {
        const rotateView = new RotateView({
            model: this.model,
            rotationSnaps: this.rotationSnaps
        });
        this.cleanNode(this.el);
        this.el.appendChild(rotateView.el);
        app.sidebarHeaderView.title = 'Rotate';
    }
    goToScale () {
        const scaleView = new ScaleView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(scaleView.el);
        app.sidebarHeaderView.title = 'Scale';
    }
    goToFitting () {
        const imageFittingView = new ImageFittingView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(imageFittingView.el);
        app.sidebarHeaderView.title = 'Fitting';
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
    remove () {
        this._unbindEvents();
        super.remove();
    }
}
