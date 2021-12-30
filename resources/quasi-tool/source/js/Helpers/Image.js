'use strict';
import { Image as KonvaImage } from 'konva';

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
    },

    /**
     * Get Image|Canvas natural size
     * @param {HTMLImageElement|HTMLCanvasElement} image
     * @returns {Object}
     */
    getImageNaturalSize(image) {
        let size = {
            width: image.width,
            height: image.height
        };
        if (image instanceof HTMLImageElement) {
            size = {
                width: image.naturalWidth,
                height: image.naturalHeight
            };
        }

        return size;
    },

    /**
     * Check image is svg based on it's source & detect Safari browser
     * @param {String} imageSrc
     * @returns {boolean}
     */
    isSafariSvgImage(imageSrc) {
        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        if (!imageSrc || !isSafari)
            return false;

        const base64Match = imageSrc.toLowerCase().match(/data:image\/([a-zA-Z0-9-.+]+).*,.*/);

        if ((base64Match || []).length > 1) {
            return base64Match[1].indexOf('svg') === 0;
        } else {
            return(imageSrc.toLowerCase().match(/\.(svg)$/) != null);
        }
    },

    /**
     * Create KonvaImage object based on loaded svg-image (special logic for Safari)
     * @param {HTMLImageElement} img
     * @returns {KonvaImage}
     */
    buildSvgKonvaImage(img) {
        const scale = 2;
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        return new KonvaImage({ image: canvas });
    },

    /**
     * Get KonvaImage object from URL - separate logic for svg-images in Safari
     * @param {String} imageSrc
     * @param {function|null} callback
     * @returns {Promise<KonvaImage>}
     */
    getKonvaImageFromSrc(imageSrc, callback= null) {
        return new Promise( (resolve) => {
            const callbackFunc = typeof callback === "function" ? callback : (() => {});

            if (this.isSafariSvgImage(imageSrc)) {
                const img = new window.Image();
                img.onload = () => {
                    const image = this.buildSvgKonvaImage(img);
                    callbackFunc(image);
                    resolve(image);
                }
                img.src = imageSrc;
            } else {
                KonvaImage.fromURL(imageSrc, (image) => {
                    callbackFunc(image);
                    resolve(image);
                });
            }
        });
    },

    /**
     * Get KonvaImage object from window.Image - separate logic for svg-images in Safari
     * @param {HTMLImageElement} img
     * @param {function|null} callback
     * @returns KonvaImage
     */
    getKonvaImageFromImg(img, callback = null) {
        const image = this.isSafariSvgImage(img.src) ?
            this.buildSvgKonvaImage(img) :
            new KonvaImage({ image: img });

        if (typeof callback === "function") {
            callback(image);
        }

        return image;
    }
};
