'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { googleFontsList } from './FontsConstants';

export const GoogleFontsHelper = {
    googleFonts: function () {
        return googleFontsList;
    },

    getFontList: function () {
        const url = 'https://www.googleapis.com/webfonts/v1/webfonts?key=' + app.fontApiKey;
        return this.makeRequest(url).then((fonts) => {
            this.set('fonts', fonts.items);
        });
    },

    makeRequest: function (url) {
        return new Promise((resolve, reject) => {
            const request = new XMLHttpRequest();
            request.overrideMimeType('application/json');
            request.open('GET', url, true);
            request.onreadystatechange = () => {
                // Request has completed
                if (request.readyState === 4) {
                    if (request.status !== 200) {
                        // On error
                        reject(new Error(`Response has status code ${request.status}`));
                    } else {
                        // On success
                        resolve(request.responseText);
                    }
                }
            };
            request.send();
        });
    }
};
