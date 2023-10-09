'use strict';
import { app } from "/{{%VERSION%}}/js/app.js";
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiDropdown, UiButtonsGroup } from '/{{%VERSION%}}/js/ui/ui-components.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Text/FontFamilyView.html';

export class FontFamilyView extends View {
    initialize (options) {
        this.className = 'textFontView bct_tool_wrap';
        this.importTemplate = template;

        this.mobile = !!options.mobile;
        this.fontFamilies = options.fontFamilies || app.data.getTextToolFontFamilies(app.artboard.type);
        this.defaultFont = options.defaultFont ||
            (this.fontFamilies.find((f) => { return !!f.default }) || this.fontFamilies[0]).fontFamily;
        this.initialFont = this.model.get('fontFamily') || this.defaultFont;
        this.selectedFont = null;

        this.dropdown = null;
        this.buttonsGroup = null;

        if (this.mobile) {
            this.events = {
                'click .weirdSubMenuDone': 'done',
                'click .weirdSubMenuCancel': 'cancel'
            };
        }

        this.render();
        return this;
    }

    render () {
        const data = {
            mobile: this.mobile,
            fonts: this.fontFamilies
        };

        this.template('FontFamilyView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.setSelectedFont(this.initialFont);
            this.initSidebarControl();
        }, console.error.bind(console));
    }

    initSidebarControl () {
        if (this.mobile) {
            const fontsListElem = this.el.querySelector('.fontsList');
            this.buttonsGroup = new UiButtonsGroup(fontsListElem, {
                buttons: '.font-option',
                multiselect: false,
                active: [this.initialFont],
                activeClass: 'current',
                onChanged: (btnData) => {
                    const fontFamily = btnData.button.dataset.value;
                    this.changeFontFamily(fontFamily);
                }
            });
        } else {
            const fontElem = this.el.querySelector('.FontFamilyWrapper');
            this.dropdown = new UiDropdown(fontElem, {
                options: '.font-option',
                closeOnSelectOption: true,
                onOptionSelected: (option) => {
                    const fontFamily = option.dataset.value;
                    this.changeFontFamily(fontFamily);
                }
            });
        }

        this.updateSidebarControl(this.mobile);
    }

    updateSidebarControl (scrollToSelected) {
        const selectedFont = this.selectedFont;

        if (!this.mobile) {
            const span = document.createElement('span');
            span.classList.add('font-value');
            if (selectedFont) {
                span.classList.add('font-type-' + selectedFont.className);
                span.innerHTML = selectedFont.name;
            }
            this.el.querySelector('.font-value').replaceWith(span);
        } else if (scrollToSelected) {
            const wrap = this.el.querySelector('.fontSelect');
            if (!wrap)
                return;

            const selectedItem = selectedFont ? wrap.querySelector('.font-type-' + selectedFont.className) : null;
            wrap.scrollTop = selectedItem ?
                Math.max(0, selectedItem.offsetTop - selectedItem.clientHeight) :
                0;
        }
    }

    changeFontFamily (fontFamily) {
        const font = this.fontFamilies.find((f) => { return f.fontFamily === fontFamily });

        this.model.trigger('set:fontFamily', fontFamily, this);
        if (font && font.hasOwnProperty('bold')) {
            this.model.trigger('set:fontStyle:bold', font.bold, this);
        }

        this.setSelectedFont(fontFamily);
        this.updateSidebarControl(false);
    }

    setSelectedFont (fontFamily) {
        this.selectedFont = fontFamily ?
            this.fontFamilies.find((f) => { return f.fontFamily === fontFamily }) :
            null;
    }

    done (e) {
        e.preventDefault();
        e.stopPropagation();
        this.model.trigger('done:edit');
    }
    cancel (e) {
        e.preventDefault();
        e.stopPropagation();
        this.changeFontFamily(this.initialFont);
        this.model.trigger('cancel:edit');
    }

    remove () {
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }
        if (this.buttonsGroup) {
            this.buttonsGroup.destroy();
            this.buttonsGroup = null;
        }

        super.remove();
    }
}
