'use strict';
import { ArtboardTabsView } from '/{{%VERSION%}}/js/modules/ArtboardTabs/ArtboardTabsView';
import { UiDropdown } from '/{{%VERSION%}}/js/ui/drop-down';

export class ArtboardTabsDropdownView extends ArtboardTabsView {
    initialize (options) {
        this.parentElem = options.parentElem;
        this.dropdownOpen = !!options.dropdownOpen;
        this.dropdown = null;

        super.initialize(options);
        return this;
    }

    /**
     * Init Tabs UI and init parent element as drop-down
     */
    afterTabsRender () {
        super.afterTabsRender();

        this.dropdown = new UiDropdown(this.parentElem, {
            options: '.tab-item',
            closeOnSelectOption: true
        });

        if (this.dropdownOpen) {
            this.dropdown.open();
        }
    }

    remove() {
        if (this.dropdown) {
            this.dropdown.destroy();
            this.dropdown = null;
        }

        super.remove();
    }
}
