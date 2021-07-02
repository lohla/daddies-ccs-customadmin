'use strict';

import { Collection } from '/{{%VERSION%}}/js/core/core.js';
import { customFontsList } from './FontsConstants';

export class FontSelectCollection extends Collection {
    initialize () {
        this.add(this.sortFontsByName(customFontsList));

        return this;
    }

    sortFontsByName(array) {
        return array.sort((a, b) => (a.name > b.name) ? 1 : -1);
    }
}
