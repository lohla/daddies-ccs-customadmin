'use strict';

export const ImageHelper = {
    /**
     * Read Image from Blob
     * @param {Blob} image
     * @returns {Promise<Object>}
     */
    readImageFromBlob(image) {
        return new Promise((resolve) => {
            let reader = new FileReader();

            reader.onload = (e) => {
                return resolve(e.target);
            };
            reader.readAsDataURL(image);
        });
    },

    /**
     * Load file from URL & return Blob
     * @param url
     * @returns {Promise<Blob>}
     */
    getImageBlobFromURL(url) {
        return fetch(url, {
            //mode: 'no-cors'
        }).then(res => res.blob());
    },

    /**
     * Get Image from URL & Read received Blob
     * @param {String} url
     * @returns {Promise<Blob>}
     */
    readImageFromUrl(url) {
        return this.getImageBlobFromURL(url)
            .then(blob => this.readImageFromBlob(blob));
    },

    /**
     * Parse Image
     * @param {File|Blob|String} image
     * @returns {Promise<Object>|Promise<{date: *, image: null, size, name, type}>|Promise<Blob>}
     */
    parseImage(image) {
        let imageData = {
            name: image.name,
            size: image.size || null,
            type: image.type || null,
            date: image.lastModified || new Date(),
            image: null,
        };
        if (image && typeof image === 'string') {
            return this.readImageFromUrl(image)
                .then((target) => {
                    imageData.image = target.result;

                    return imageData;
                });
        } else {
            return this.readImageFromBlob(image)
                .then(target => {
                    imageData.image = target.result;

                    return imageData;
                });
        }
    }
};
