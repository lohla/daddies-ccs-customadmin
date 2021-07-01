'use strict';
import {View} from '/{{%VERSION%}}/js/core/core.js';
import {app} from '/{{%VERSION%}}/js/app.js';
import { BaseHelper } from '/{{%VERSION%}}/js/modules/Base/Helper.js';
import template from '/{{%VERSION%}}/html/templates/CustomBackgroundSelector/CustomBackgroundSelectorView.html';

export class CustomBackgroundSelectorView extends View {

    initialize(options) {
        this.itemsList = options.itemsList || [];
        this.dropDownPosition = options.position || 'bottom';
        this.importTemplate = template;
        this.templateName = 'CustomBackgroundSelectorView';
        this.className = 'CustomBackgroundSelectorView bct_dropdown hidden-mobile';
        this.expandedClassName = 'active';
        this.selectedClassName = 'icon-check';
        this.defaultOptionId = options.defaultOptionId || null;
        this.label = options.label || null;

        this.events = {
            'click .bct_dropdown': 'toggleDropdown',
            'click .swatch': 'setActiveElement',
        };
        this.globalListener = void 0;
        this.render();

        return this;
    }

    render() {
        this.template(this.templateName, {itemsList: this.itemsList}).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            this.el.classList.add(this.dropDownPosition);

            this.setLabel();

            if (this.defaultOptionId) {
                this.setDefaultItem(this.defaultOptionId);
            }

        }, console.error.bind(console));
    }

    setLabel() {
        if(this.label) {
            const bgControl = this.el.querySelector('.dropdown-label');

            bgControl.innerText = this.label;
        }
    }

    /**
     * @param {Object} item
     */
    saveOptionData(item) {
        this.resetActiveElement();
        this.updateView(item);
    }

    /**
     * Set default item to active state & pass data for saving
     * @param {Number|String} id
     */
    setDefaultItem(id) {
        const item = BaseHelper.findById(this.itemsList, id);

        if (!item) {
            return;
        }

        this.saveOptionData(item);

        this.el.querySelector(`.swatch-${id}`).classList.add(this.selectedClassName);
    }

    /**
     * Set active state on click over an element & pass data for saving
     * @param {Object} e
     */
    setActiveElement(e, target) {
        e.preventDefault();

        const id = target.getAttribute('data-id');
        const item = BaseHelper.findById(this.itemsList, id);

        if (!item) {
            return;
        }

        this.saveOptionData(item);
        target.classList.add(this.selectedClassName);
    }

    /**
     * Remove active state & reset cached element data
     */
    resetActiveElement() {
        this.el.querySelectorAll('.swatch').forEach((el) => {
            el.classList.remove(this.selectedClassName);
        });
    }

    /**
     * Update dropdown's preview area & set background to the artboard
     * @param {Object} colorInfo
     */
    updateView(colorInfo) {
        this.el.querySelector('.bct_dropdown_preview').style.backgroundColor = colorInfo.hex;
        this.el.querySelector('.color-label').innerHTML = colorInfo.title;

        //document.querySelector('.bct_backgroundSelector_custom').style.backgroundImage = `url(${colorInfo.img})`;

        this.updateArtboard(colorInfo);
    }

    /**
     * Update Artboard info
     * @param {Object} colorInfo
     */
    updateArtboard(colorInfo) {
        const {id, hex} = colorInfo;

        app.artboard.setBackgroundColor({id, hex});
    }

    /**
     * Show custom dropdonw list
     */
    showDropdown() {
        this.el.classList.add(this.expandedClassName);
    }

    /**
     * Hide dropdown list & detach global events
     */
    hideDropdown() {
        this.el.classList.remove(this.expandedClassName);
        this.detachGlobalListeners();
    }

    /**
     * Expand custom dropdown
     * @param {Object} e
     */
    toggleDropdown(e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.el.classList.contains(this.expandedClassName)) {
            this.attachGlobalListeners();
            this.showDropdown();
        } else {
            if (this.el.querySelector('.bct_dropdown_content').contains(e.target)) {
                return;
            }
            this.hideDropdown();
        }
    }

    /**
     * Attache global event to handle outer click
     */
    attachGlobalListeners() {
        this.globalListener = this.toggleDropdown.bind(this);
        document.body.addEventListener('click', this.globalListener);
    }

    /**
     * Detach a global event when colorPicker has been closed
     */
    detachGlobalListeners() {
        if (this.globalListener) {
            document.body.removeEventListener('click', this.globalListener);
            this.globalListener = void 0;
        }
    }
}
