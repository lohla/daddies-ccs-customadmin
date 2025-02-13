'use strict';

export const BaseHelper = {

    /**
     * Center node according to parent size
     * @param {Konva.Node} node
     * @param {Object} relativeSize
     */
    centerToRelative: function (node, relativeSize) {
        const scaledRelativeAngledMiddlePoint = this.getNodeRelativeMiddlePoint(node);
        let position = {
            x : relativeSize.width / 2 - node.offsetX() * node.scaleX() - scaledRelativeAngledMiddlePoint.x,
            y : relativeSize.height / 2 - node.offsetY() * node.scaleY() - scaledRelativeAngledMiddlePoint.y
        };
        node.position(position);
    },

    /**
     * Get node size taking into consideration scale and rotation
     * @param {Konva.Node} node
     * @return {{width: number, height: number}}
     */
    getRelativeSize: function (node) {
        const position = node.position();
        const oldMiddlePoint = this.getNodeRelativeMiddlePoint(node);
        return {
            width: (position.x + oldMiddlePoint.x) * 2,
            height: (position.y + oldMiddlePoint.y) * 2
        };
    },

    /**
     * Get top left position after applying rotation
     * @param {Number} x
     * @param {Number} y
     * @param {Number} degrees
     * @return {{x: number, y: number}}
     */
    getRotatedCoords: function (x, y, degrees) {
        const rad = this.degreesToRadians(degrees);
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        return {
            x : x * cos - y * sin,
            y : x * sin + y * cos
        };
    },

    /**
     * Get object size taking into consideration scale and rotation parameters
     * @param {Object} size
     * @param {Object|Number} scale
     * @param {Number} degrees
     * @return {{width: number, height: number}}
     */
    getRotatedScaledSize: function (size, scale, degrees) {
        if (typeof (scale) === 'number') {
            scale = {
                x: scale,
                y: scale
            };
        }

        const rad = this.degreesToRadians(degrees);
        const angle = ((rad > Math.PI * 0.5 && rad < Math.PI * 1) || (rad > Math.PI * 1.5 && rad < Math.PI * 2)) ? Math.PI - rad : rad;
        const scaledSize = {
            w: size.width * scale.x,
            h: size.height * scale.y
        };
        return {
            width: Math.abs(Math.sin(angle) * scaledSize.h + Math.cos(angle) * scaledSize.w),
            height: Math.abs(Math.sin(angle) * scaledSize.w + Math.cos(angle) * scaledSize.h)
        };
    },

    /**
     * Get center of the object by size, scale and rotation parameters
     * @param {Object} size
     * @param {Object|Number} scale
     * @param {Number|null} rotation
     * @return {{x: number, y: number}}
     */
    getRotatedScaledRelativeMiddlePoint: function (size, scale, rotation) {
        if (typeof (scale) === 'number') {
            scale = {
                x: scale,
                y: scale
            };
        }

        const relativeMiddlePoint = {
            x: size.width / 2,
            y: size.height / 2
        };

        const relativeAngledMiddlePoint = this.getRotatedCoords(relativeMiddlePoint.x, relativeMiddlePoint.y, rotation);
        return {
            x: relativeAngledMiddlePoint.x * scale.x,
            y: relativeAngledMiddlePoint.y * scale.y
        };
    },

    /**
     * Get center of the node taking into consideration scale and rotation
     * @param {Konva.Node} node
     * @return {{x: number, y: number}}
     */
    getNodeRelativeMiddlePoint: function (node) {
        return this.getRotatedScaledRelativeMiddlePoint(node.size(), node.scale(), node.rotation());
    },

    /**
     * Normalize rotation angle to the positive value
     * @param {Number} angle
     * @return {Number}
     */
    normalizeRotationAngle: function (angle) {
        // force it to be the positive remainder, so that 0 <= angle < 360
        return (Math.round(angle) + 360) % 360;
    },

    /**
     * Convert degrees to radians
     * @param {Number} degrees
     * @return {Number}
     */
    degreesToRadians: function (degrees) {
        return (degrees * Math.PI) / 180;
    },

    /**
     * Check provided string is a valid HEX color-code
     * @param {String} str
     * @return {Boolean}
     */
    isValidHex: function (str) {
        return /^#[0-9A-F]{6}$/i.test(str);
    },

    /**
     * Converts HEX color-code to RGB object
     * @param {String} hex
     * @return {{r: number, b: number, g: number}|null}
     */
    hexToRgb: function (hex) {
        let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    },

    /**
     * Find option from the list
     * @param {Array} array
     * @param {Number|String} id
     * @returns {Object|undefined}
     */
    findById: (array, id) => {
        return array.find((item) => {
            return ('' + item.id) === ('' + id);
        });
    },

    /**
     * Convert `px` value to `inches`
     * @param {String|Number} value
     * @param {String} prefix
     * @return {Number|String}
     */
    pxToInches: (value, prefix = null, ppi = 72, roundTo = 3) => {
        if (typeof (value) === 'string') {
            if (value.indexOf('px') !== -1) {
                value = value.replace('px', '').trim();
            }
            value = parseFloat(value);
        }

        let inVal = value / ppi;
        if (roundTo !== null) {
            inVal = parseFloat(inVal.toFixed(roundTo));
        }
        return prefix ? (inVal + prefix) : inVal;
    },

    /**
     * Convert `inches` value to `px`
     * @param {String|Number} value
     * @param {String} prefix
     * @return {Number|String}
     */
    inchesToPx: (value, prefix = null, ppi = 72) => {
        if (typeof (value) === 'string') {
            if (value.indexOf('in') !== -1) {
                value = value.replace('in', '').trim();
            }
            value = parseFloat(value);
        }

        const pxVal = value * ppi;
        return prefix ? (pxVal + prefix) : pxVal;
    }
};
