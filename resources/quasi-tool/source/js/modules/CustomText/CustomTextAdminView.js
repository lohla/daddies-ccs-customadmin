'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import { TextColorSelectorView } from '/{{%VERSION%}}/js/modules/Controls/ColorSelector/TextColorSelectorView.js';
import { FontSelectModel, FontSelectCollection, FontSelectCollectionView } from '/{{%VERSION%}}/js/modules/Controls/FontSelect/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/CustomTextAdminView.html';

export class CustomTextAdminView extends View {
    initialize (options) {
        this.className = 'bct_custom_text bct_text bct_tool_wrap';
        this.importTemplate = template;
        
        this.events = {
            'change .sizeSelect' : 'changeSize',
            'click .bold' : 'changeStyle',
            'click .italic' : 'changeStyle',
            'click .underline' : 'changeStyle',
            //'click .bct_custom_text_reset': 'reset',
            'click .weirdSubMenuDone' : 'back'
        };
        
        this.textColorSelectorView = new TextColorSelectorView({
            color: this.model.get('style').color
        });
        this.listenTo(this.textColorSelectorView, 'colorChanged', this.changeColor);

        this.fontSelectCollection = new FontSelectCollection([], {
            model: FontSelectModel
        });
        this.fontSelectCollectionView = new FontSelectCollectionView({
            collection: this.fontSelectCollection
        });
        this.listenTo(this.fontSelectCollection, 'fontChange', this.changeFont);
        
        this.render();
        return this;
    }
    
    render () {
        this.template('CustomTextView').then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            
            let node = this.el.querySelector('.TextColorSelectorView');
            node.parentNode.replaceChild(this.textColorSelectorView.el, node);
            node = this.el.querySelector('.FontSelectCollectionView');
            node.parentNode.replaceChild(this.fontSelectCollectionView.el, node);
            
            this.setAdminSidebar();
        }, console.error.bind(console));
    }
    
    setAdminSidebar () {
        const textStyles = this.model.get('style');
        this.fontSelectCollectionView.setCurrentByFontFamily(textStyles.fontFamily);
        this.el.querySelector('.sizeSelect').value = textStyles.fontSize;
        
        const fontStyleSelector = '.fontProperties > .fontOption';
        this.el.querySelector(fontStyleSelector + '.bold').classList.toggle('active', textStyles.bold);
        this.el.querySelector(fontStyleSelector + '.italic').classList.toggle('active', textStyles.italic);
        this.el.querySelector(fontStyleSelector + '.underline').classList.toggle('active', textStyles.underline);
    }
    
    /**
     * Change font family
     * @param {FontSelectModel} model
     */
    changeFont (model) {
        const fontFamily = model.get('fontFamily');
        this.model.setFontFamily(fontFamily);
    }
    
    /**
     * Change text color
     * @param {String} color
     */
    changeColor (color) {
        this.model.setColor(color);
    }
    
    /**
     * Change text color
     * @param {String} color
     */
    changeSize (e, target) {
        this.model.setFontSize(parseInt(target.value));
    }
    
    /**
     * Change text style
     * @param {Event} e
     */
    changeStyle (e, target) {
        target.classList.toggle('active');
        
        const fontStyleSelector = '.fontProperties > .fontOption';
        const bold = this.el.querySelector(fontStyleSelector + '.bold').classList.contains('active');
        const italic = this.el.querySelector(fontStyleSelector + '.italic').classList.contains('active');
        const underline = this.el.querySelector(fontStyleSelector + '.underline').classList.contains('active');
        
        this.model.setFontStyle(bold, italic, underline);
    }
    
    /**
     * Reset Element to the initial state
     * @param {Event} e
     */
    /*reset (e) {
        e.preventDefault();

        this.model.resetElement();
        this.render();
    }*/

    remove () {
        this.stopListening(this.textColorSelectorView, 'colorChanged', this.changeColor);
        this.stopListening(this.fontSelectCollection, 'fontChange', this.changeFont);

        super.remove();
    }
}
