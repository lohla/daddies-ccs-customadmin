'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Image/UploadImageView.html';

export class UploadImageView extends View {
    initialize () {
        this.importTemplate = template;
        this._internal = {};
        this.className = 'bct_tool_item UploadImage bct_addImage_tool';
        this.tagName = 'label';
        this.for = 'uploadImageInp';
        this.events = {
            'click' : 'listenToChange'
        };
        this.render();
        return this;
    }
    set for (id) {
        this._internal.for = id;
        this.el.setAttribute('for', id);
        return this._internal.for;
    }
    get for () {
        return this._internal.for;
    }
    render () {
        this.el.setAttribute('data-tool', 'addImage');
        this.template('UploadImageView').then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }

    listenToChange () {
        let element = this.el.querySelector('#uploadImageInp');
        let listener = (e) => {
            let regExp = /image\/.*/;
            let modelPromise;
            let file = e.target.files[0];
            if (file) {
                if( regExp.test( file.type ) ) {
                    modelPromise = app.itemsCollection.initImageModel(file);
                } else {
                    //TODO show some note about not accepting other file types?
                }
                modelPromise.then((model) => {
                    model.initialized.then((imgModel) => {
                        imgModel.editElement();
                    });
                });
            }
            element.removeEventListener('change', listener);
            e.target.value = '';
        };
        element.addEventListener('change', listener);
    }

}
