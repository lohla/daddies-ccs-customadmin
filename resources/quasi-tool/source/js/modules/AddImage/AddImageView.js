'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ImageControlsView } from './ImageControlsView';
import template from '/{{%VERSION%}}/html/templates/AddImageView.html';

export class AddImageView extends ImageControlsView {
    initialize () {
        this.className = 'bct_image hidden-mobile';
        this.importTemplate = template;
        this.events = {
            'click .bct_image_preview_controls__delete' : 'removeImage',
            'change #changeImageInp' : 'changeImage',
            'click .image_fittings > .image_fitting' : 'setActiveFitting',
            'click .image_fittings > fill' : 'fill',
            'click .image_fittings > fit' : 'fit',
            'click .bct_image_edit_scale_decrement' : 'decrementScale',
            'click .bct_image_edit_scale_increment' : 'incrementScale',
            'click .bct_image_edit_rotate_decrement' : 'decrementRotation',
            'change .bct_image_edit_rotate_value' : 'changeRotation',
            'keydown .bct_image_edit_rotate_value' : 'onlyNumbers',
            'keyup .bct_image_edit_rotate_value' : 'changeRotation',
            'click .bct_image_edit_rotate_increment' :'incrementRotation',
            'click .bct_image_edit__center ' : 'centerElement',
            'click .bct_image_reset': 'reset'
        };
        this.model.on('customSyncAfter', this.updateRotateValue, this);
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
            this.updateRotateValue();
        }, console.error.bind(console));
    }

    setActiveFitting (e) {
        e.preventDefault();
        e.stopPropagation();

        let target = e.target;
        if (!target.classList.contains('image_fitting')) {
            let end = false;
            while (target.parentNode && !end && !target.classList.contains('image_fittings')) {
                target = target.parentNode;
                if(target.classList.contains('image_fitting')) {
                    end = true;
                }
            }
        }

        const flag = !target.classList.contains('active');
        const type = target.dataset.type;
        if (this[type] && flag) { // fill / fit / tile etc
            this[type]();
        }

        let elements = this.el.querySelectorAll('.image_fittings > div');
        elements.forEach((el) => {
            el.classList.remove('active');
        });
        target.classList.toggle('active', flag);
    }

    navigateHome () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
    refreshBoardView () {
        app.main.refreshBoardView();
    }

    remove () {
        this.model.off('customSyncAfter', this.updateRotateValue);
        super.remove();
    }
}
