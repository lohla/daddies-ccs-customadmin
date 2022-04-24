'use strict';
import { TextControlsView } from '/{{%VERSION%}}/js/modules/AddText/TextControlsView.js';
import { FontSelectModel, FontSelectCollection, FontSelectCollectionMobileView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/TextFontView.html';

export class TextFontView extends TextControlsView {
    initialize () {
        this.className = 'textFontView bct_tool_wrap';
        this.importTemplate = template;
        this.events = {
            'click .weirdSubMenuDone' : 'done',
            'click .weirdSubMenuCancel' : 'cancel'
        };
        this.fontSelectCollection = new FontSelectCollection([], {
            model : FontSelectModel
        });
        this.fontSelectCollectionMobileView = new FontSelectCollectionMobileView({
            collection: this.fontSelectCollection
        });
        this.cancelFont = this.model.get('backStageItem').fontFamily();
        this.listenTo(this.fontSelectCollection, 'fontChange', this.changeFont);
        this.render();
        return this;
    }
    render () {
        this.template('TextFontView', this.model.attributes, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.querySelector('.FontSelectCollectionMobileView').replaceWith(this.fontSelectCollectionMobileView.el);
            this.fontSelectCollectionMobileView.setCurrentByFontFamily(this.cancelFont);
        }, console.error.bind(console));
    }
    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.setFont(this.cancelFont);
        this.model.trigger('cancel');
    }
}
