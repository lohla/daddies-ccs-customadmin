'use strict';
import { Model } from '/{{%VERSION%}}/js/core/core.js';
export class FontSelectModel extends Model {
    initialize () {
        return this;
    }

    /**
     * just some default attributes
     * */
    defaults () {
        return {
            name : '',
            fontFamily : '',
            src : '',
            className : ''
        };
    }

}