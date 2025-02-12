'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { SharedControlsView } from '/{{%VERSION%}}/js/modules/Controls/SharedContolsView.js';
import { EditTextView, FontFamilyView, FontSizeView, TextColorView, TextStyleView, TextAlignView, TextOrientationView, TextEffectView } from '/{{%VERSION%}}/js/modules/Controls/Text/_mixin.js';

export class TextControlsView extends SharedControlsView {

    /**
     * Render "Edit Text" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initEditText (element) {
        const editTextView = new EditTextView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(editTextView, element);

        return editTextView;
    }

    /**
     * Render "Font" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initFontFamily (element) {
        if (!this.controls.fontFamily)
            return null;

        const fontFamilyView = new FontFamilyView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(fontFamilyView, element);

        return fontFamilyView;
    }

    /**
     * Render "Text Color" control in sidebar
     * @param {HTMLElement} element
     * @param {Object} config
     * @return {View}
     */
    initTextColor (element, config = {}) {
        if (!this.controls.color)
            return null;

        const textColorView = new TextColorView({
            mobile: this.mobile,
            palette: app.data.getTextToolColorPalette({ color: config }),
            model: this.model
        });
        this._renderControl(textColorView, element);

        return textColorView;
    }

    /**
     * Render "Font Size" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initFontSize (element) {
        if (!this.controls.fontSize)
            return null;

        const fontSizeView = new FontSizeView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(fontSizeView, element);

        return fontSizeView;
    }

    /**
     * Render "Font Style" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initFontStyle (element) {
        if (!this.controls.fontStyle)
            return null;

        const fontStyleView = new TextStyleView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(fontStyleView, element);

        return fontStyleView;
    }

    /**
     * Render "Text Align" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initTextAlign (element) {
        if (!this.controls.textAlign)
            return null;

        const textAlignView = new TextAlignView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(textAlignView, element);

        return textAlignView;
    }

    /**
     * Render "Text Orientation" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initTextOrientation (element) {
        if (!this.controls.orientation)
            return null;

        const textOrientationView = new TextOrientationView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(textOrientationView, element);

        return textOrientationView;
    }

    /**
     * Render "Text Effect" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initTextEffect (element) {
        if (!this.controls.textEffect)
            return null;

        const textEffectView = new TextEffectView({
            mobile: this.mobile,
            model: this.model
        });
        this._renderControl(textEffectView, element);

        return textEffectView;
    }

    /**
     * Render "Scale Text" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initTextScale (element) {
        if (!this.controls.scale)
            return null;

        return this.initScaleControl(element);
    }

    /**
     * Render "Rotate Text" control in sidebar
     * @param {HTMLElement} element
     * @return {View}
     */
    initTextRotate (element) {
        if (!this.controls.rotate)
            return null;

        return this.initRotateControl(element);
    }
}
