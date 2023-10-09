'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageControlsView } from './ImageControlsView';
import template from '/{{%VERSION%}}/html/templates/AddImage/AddImageView.html';

export class AddImageView extends ImageControlsView {
    initialize (options) {
        this.className = 'bct_image bct_tool_wrap hidden-mobile';
        this.importTemplate = template;

        this.mobile = false;
        this.controlViews = [];

        this.events = {
            'click .delete' : 'removeImage',
            'change #changeImageInp' : 'changeImage',
            //'click .bct_image_edit__center ' : 'centerElement',
            //'click .bct_image_reset': 'reset'
        };

        this.render();
        return this;
    }

    render () {
        const config = {
            attributes: this.model.attributes,
            controlsBlockEnabled: this.model.controlsBlockEnabled,
            required: this.model.required
        };

        this.template('AddImageView', config, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.setSidebar();
        }, console.error.bind(console));
    }

    /**
     * Set Image Tool sidebar
     */
    setSidebar () {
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
     * Set image controls based on config
     * @return {Array}
     */
    getSidebarControls () {
        return [
            {
                method: this.initImageScale.bind(this),
                element: '.imageScaleViewWrap',
                config: this.model.controlsBlockEnabled.scale
            },
            {
                method: this.initImageRotate.bind(this),
                element: '.imageRotateViewWrap',
                config: this.model.controlsBlockEnabled.rotate
            },
            {
                method: this.initImageFitFill.bind(this),
                element: '.imageFittingViewWrap',
                config: this.model.controlsBlockEnabled.fit || this.model.controlsBlockEnabled.fill
            }
        ];
    }

    navigateHome () {
        app.main.navigateHome();
    }

    remove () {
        this.controlViews.forEach((controlView) => {
            controlView.remove();
        });
        this.controlViews = [];

        super.remove();
    }
}
