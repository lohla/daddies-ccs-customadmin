'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { SharedControlsView } from "/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js";

export class ImageControlsView extends SharedControlsView {
    render () {
    }

    changeImage (e) {
        let file = e.target.files[0];
        let regExp = /image\/.*/;

        if (file) {
            if (regExp.test(file.type)) {
                this.model.updateModelImages(file)
                    .then(() => {
                        e.target.value = '';
                        this.render();
                        this.model.selectElement();
                    });
            } else {
                //TODO show some note about not accepting other file types?
            }
        }
    }

    removeImage () {
        //TODO show warning about element deletion?
        this.model.deleteElement();
        app.main.navigateHome();
    }

    fill () {
        this.model.fill();
        this.model.redraw();
        return true;
    }

    fit () {
        this.model.fit(false);
        this.model.redraw();
        return true;
    }

    /**
     * Reset Element to the initial state
     * @param {Event} e
     * @returns {ImageControlsView}
     */
    reset(e) {
        e.preventDefault();

        this.model.resetElement();
        this.render();

        return this;
    }
}
