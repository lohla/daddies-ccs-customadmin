'use strict';
import { app } from "/{{%VERSION%}}/js/app";
import { BaseData } from '/{{%VERSION%}}/js/base/data';

export const QuasiData = {
    enums: BaseData.mergeDeep({
        TYPE: {
            SKATEBOARD: 'SKATEBOARD',
            CRUISER: 'CRUISER',
            GRIPTAPE: 'GRIPTAPE',
            MINIDECK: 'MINIDECK',
            PINTAIL: 'PINTAIL',
            DROP_THROUGH: 'DROP_THROUGH',
            SHP1_SHAPE: 'SHP1_SHAPE',
            EGG1_SHAPE: 'EGG1_SHAPE',
            TOP_GRAPHIC: 'TOP_GRAPHIC',
            TSHIRT: 'T-SHIRT',
            TSHIRT_BACK: 'T-SHIRT-BACK',
            TSHIRT_FULL: 'T-SHIRT-FULL',
            TSHIRT_FRONT_BACK: 'T-SHIRT-FRONT-BACK',
            HOODIE: 'HOODIE',
            HOODIE_BACK: 'HOODIE-BACK',
            HOODIE_FULL: 'HOODIE-FULL',
            HOODIE_FRONT_BACK: 'HOODIE-FRONT-BACK',
            LONG_SLEEVE: 'LONG-SLEEVE',
            LONG_SLEEVE_BACK: 'LONG-SLEEVE-BACK',
            LONG_SLEEVE_FULL: 'LONG-SLEEVE-FULL',
            LONG_SLEEVE_FRONT_BACK: 'LONG-SLEEVE-FRONT-BACK',
            PANTS: 'PANTS',
            TOOL_POPUP: 'TOOL_POPUP'
        },
        STAGE: {
            'SKATEBOARD': {
                SIZE_ORIG: {
                    width: 1356,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 160,
                    height: 4978 / (1356 / 160)
                }
            },
            'CRUISER': {
                SIZE_ORIG: {
                    width: 1313,
                    height: 4194
                },
                SIZE_INIT: {
                    width: 170,
                    height: 4194 / (1313 / 170)
                }
            },
            'MINIDECK': {
                SIZE_ORIG: {
                    width: 1132,
                    height: 4244
                },
                SIZE_INIT: {
                    width: 148,
                    height: 4244 / (1132 / 148)
                },
                ZOOM: {
                    min: 0.6,
                    max: 8
                }
            },
            'PINTAIL': {
                SIZE_ORIG: {
                    width: 1518,
                    height: 6007
                },
                SIZE_INIT: {
                    width: 136,
                    height: 6007 / (1518 / 136)
                },
                ZOOM: {
                    min: 0.6,
                    max: 11.5
                }
            },
            'DROP_THROUGH': {
                SIZE_ORIG: {
                    width: 1575,
                    height: 6156
                },
                SIZE_INIT: {
                    width: 140,
                    height: 6156 / (1575 / 140)
                },
                ZOOM: {
                    min: 0.6,
                    max: 11.5
                }
            },
            'SHP1_SHAPE': {
                SIZE_ORIG: {
                    width: 1461,
                    height: 4876
                },
                SIZE_INIT: {
                    width: 148,
                    height: 4876 / (1461 / 148)
                },
                ZOOM: {
                    min: 0.7,
                    max: 10
                }
            },
            'EGG1_SHAPE': {
                SIZE_ORIG: {
                    width: 1426,
                    height: 5003
                },
                SIZE_INIT: {
                    width: 144,
                    height: 5003 / (1426 / 144)
                },
                ZOOM: {
                    min: 0.65,
                    max: 10
                }
            },
            'GRIPTAPE': {
                SIZE_ORIG: {
                    width: 1356,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 160,
                    height: 4978 / (1356 / 160)
                }
            },
            'T-SHIRT': {
                SIZE_ORIG: {
                    width: 5526,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (5526 / 500)
                },
                ZOOM: {
                    min: 0.6,
                    max: 6
                }
            },
            'T-SHIRT-BACK': {
                SIZE_ORIG: {
                    width: 5526,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (5526 / 500)
                },
                ZOOM: {
                    min: 0.6,
                    max: 6
                }
            },
            'T-SHIRT-FULL': {
                SIZE_ORIG: {
                    width: 5526,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (5526 / 500)
                },
                ZOOM: {
                    min: 0.6,
                    max: 5
                }
            },
            'T-SHIRT-FRONT-BACK': {
                SIZE_ORIG: {
                    width: 5526,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (5526 / 500)
                },
                ZOOM: {
                    min: 0.6,
                    max: 5
                }
            },
            'HOODIE': {
                SIZE_ORIG: {
                    width: 3982,
                    height: 4803
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4803 / (3982 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 6
                }
            },
            'HOODIE-BACK': {
                SIZE_ORIG: {
                    width: 3982,
                    height: 4803
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4803 / (3982 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 4
                }
            },
            'HOODIE-FULL': {
                SIZE_ORIG: {
                    width: 3982,
                    height: 4803
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4803 / (3982 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 4
                }
            },
            'HOODIE-FRONT-BACK': {
                SIZE_ORIG: {
                    width: 3982,
                    height: 4803
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4803 / (3982 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 4
                }
            },
            'LONG-SLEEVE': {
                SIZE_ORIG: {
                    width: 6150,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (6150 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 4
                }
            },
            'LONG-SLEEVE-BACK': {
                SIZE_ORIG: {
                    width: 6150,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (6150 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 6
                }
            },
            'LONG-SLEEVE-FULL': {
                SIZE_ORIG: {
                    width: 6150,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (6150 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 6
                }
            },
            'LONG-SLEEVE-FRONT-BACK': {
                SIZE_ORIG: {
                    width: 6150,
                    height: 4978
                },
                SIZE_INIT: {
                    width: 500,
                    height: 4978 / (6150 / 500)
                },
                ZOOM: {
                    min: 0.4,
                    max: 6
                }
            },
            'PANTS': {
                SIZE_ORIG: {
                    width: 5936,
                    height: 2520
                },
                SIZE_INIT: {
                    width: 480,
                    height: 2520 / (5936 / 480)
                },
                ZOOM: {
                    min: 0.8,
                    max: 5
                }
            },
            'TOP_GRAPHIC': {
                SIZE_ORIG: {
                    width: 1900,
                    height: 2400
                },
                SIZE_INIT: {
                    width: 160,
                    height: 2400 / (1900 / 160)
                }
            }
        },
        TOOL_TYPE: {
            COLOR_BY_NUMBER: 'colorByNumber',
            COLOR_BY_AREA: 'colorByArea',
            CUSTOM_TEXT: 'customText',
            CHANGE_IMAGE: 'changeImage',
            AI_IMAGE: 'aiImage'
        },
        SWATCH_TYPE: {
            COLOR: 'color',
            PATTERN: 'pattern'
        },
        CHANGE_TEXT_CONTROLS_BLOCK: {
            reset: true,
            done: true
        },
        COLOR_BY_NUMBER_CONTROLS_BLOCK: {
            reset: true,
            done: true
        }
    }, BaseData.enums),

    /**
     * Working area shape based on product type.
     * @param {String} type
     * @param {Object} size
     * @param {Array} ...args
     * @return {Object|Array}
     */
    getWorkingArea (type, size, ...args) {
        let obj;

        const activeTab = args.length ? args.shift() : null;
        switch (type) {
            case this.enums.TYPE.SKATEBOARD:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawSkateboardShape(ctx, stage);
                    }
                };
                break;
            case this.enums.TYPE.CRUISER:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawCruiserShape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.MINIDECK:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawMiniDeckShape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.PINTAIL:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawPintailShape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.DROP_THROUGH:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawDropThroughShape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.SHP1_SHAPE:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawSHP1Shape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.EGG1_SHAPE:
                obj = {
                    x: 0,
                    y: 0,
                    width: size.width,
                    height: size.height,
                    clipFunc: (ctx, stage) => {
                        this._drawEgg1Shape(ctx, stage, this.enums.STAGE[type].SIZE_ORIG);
                    }
                };
                break;
            case this.enums.TYPE.TSHIRT:
                obj = {
                    x: size.width * 663/2326,
                    y: size.height * 342/2095,
                    width: size.width * 1000/2326,
                    height: size.height * 1143.5/2095
                };
                break;
            case this.enums.TYPE.TSHIRT_BACK:
                obj = {
                    x: size.width * 663/2326,
                    y: size.height * 277/2095,
                    width: size.width * 1000/2326,
                    height: size.height * 1143.5/2095
                };
                break;
            case this.enums.TYPE.TSHIRT_FULL:
            case this.enums.TYPE.TSHIRT_FRONT_BACK:
                obj = {
                    x: size.width * 663/2326,
                    y: size.height * 342/2095,
                    width: size.width * 1000/2326,
                    height: size.height * 1143.5/2095
                };

                switch (activeTab) {
                    case "back":
                        obj.x = size.width * 663/2326;
                        obj.y = size.height * 277/2095;
                        obj.width = size.width * 1000/2326;
                        obj.height = size.height * 1143.5/2095;
                        break;
                    case "left-sleeve":
                        obj.x = size.width * 1021/2284;
                        obj.y = size.height * 476/2057;
                        obj.width = size.width * 283/2284;
                        obj.height = size.height * 424/2057;
                        break;
                    case "right-sleeve":
                        obj.x = size.width * 979/2284;
                        obj.y = size.height * 476/2057;
                        obj.width = size.width * 283/2284;
                        obj.height = size.height * 424/2057;
                        break;
                }
                break;
            case this.enums.TYPE.HOODIE:
                obj = {
                    x: size.width * 379/1604,
                    y: size.height * 402/1935,
                    width: size.width * 846/1604,
                    height: size.height * 604.5/1935
                };
                break;
            case this.enums.TYPE.HOODIE_BACK:
                obj = {
                    x: size.width * 379/1604,
                    y: size.height * 473/1935,
                    width: size.width * 846/1604,
                    height: size.height * 967/1935
                };
                break;
            case this.enums.TYPE.HOODIE_FULL:
            case this.enums.TYPE.HOODIE_FRONT_BACK:
                obj = {
                    x: size.width * 379/1604,
                    y: size.height * 402/1935,
                    width: size.width * 846/1604,
                    height: size.height * 604.5/1935
                };

                switch (activeTab) {
                    case "back":
                        obj.x = size.width * 379/1604;
                        obj.y = size.height * 473/1935;
                        obj.width = size.width * 846/1604;
                        obj.height = size.height * 967/1935;
                        break;
                    case "left-sleeve":
                        obj.x = size.width * 635/1604;
                        obj.y = size.height * 444.5/1935;
                        obj.width = size.width * 322.5/1604;
                        obj.height = size.height * 1225/1935;
                        break;
                    case "right-sleeve":
                        obj.x = size.width * 652/1604;
                        obj.y = size.height * 444.5/1935;
                        obj.width = size.width * 322.5/1604;
                        obj.height = size.height * 1225/1935;
                        break;
                }
                break;
            case this.enums.TYPE.LONG_SLEEVE:
                obj = {
                    x: size.width * 795/2591,
                    y: size.height * 345/2097,
                    width: size.width * 1000/2591,
                    height: size.height * 1142.5/2097
                };
                break;
            case this.enums.TYPE.LONG_SLEEVE_BACK:
                obj = {
                    x: size.width * 796/2591,
                    y: size.height * 276/2097,
                    width: size.width * 1000/2591,
                    height: size.height * 1142.5/2097
                };
                break;
            case this.enums.TYPE.LONG_SLEEVE_FULL:
            case this.enums.TYPE.LONG_SLEEVE_FRONT_BACK:
                obj = {
                    x: size.width * 795/2591,
                    y: size.height * 345/2097,
                    width: size.width * 1000/2591,
                    height: size.height * 1142.5/2097
                };

                switch (activeTab) {
                    case "back":
                        obj.x = size.width * 796/2591;
                        obj.y = size.height * 276/2097;
                        obj.width = size.width * 1000/2591;
                        obj.height = size.height * 1142.5/2097;
                        break;
                    case "left-sleeve":
                        obj.x = size.width * 1122/2565;
                        obj.y = size.height * 566/2076;
                        obj.width = size.width * 306.75/2565;
                        obj.height = size.height * 1168/2076;
                        break;
                    case "right-sleeve":
                        obj.x = size.width * 1139/2565;
                        obj.y = size.height * 566/2076;
                        obj.width = size.width * 306.75/2565;
                        obj.height = size.height * 1168/2076;
                        break;
                }
                break;
            case this.enums.TYPE.PANTS:
                obj = {
                    x: size.width * 0.09,
                    y: size.height * 0.307
                };
                obj.width = size.width - obj.x * 2;
                obj.height = size.height * 0.942 - obj.y;
                break;
        }

        return obj;
    },

    /**
     * Background image based on product type.
     * @param {String} type
     * @param {String} color
     * @param {Array} ...args
     * @return {String}
     */
    getBackgroundImage: function (type, color, ...args) {
        let backImg = null;
        const activeTab = args.length ? args.shift() : null;

        switch (type) {
            case this.enums.TYPE.TSHIRT:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='5526' height='4978' viewBox='0 0 5526 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1882.426702 2068.95651 L 1875.60485 810.312229 L 2184.049902 855.790521 C 2195.158225 857.427898 2205.783149 850.666322 2209.004168 839.911588 L 2321.466897 464.307979 C 2324.35414 454.664555 2320.51654 444.273134 2312.052116 438.820145 L 1814.809964 118.494426 L 1419.709797 12.36252 L 1353.094386 2.3377 C 1296.765191 27.412902 1163.582052 27.412902 1163.582052 27.412902 L 1163.108518 27.412902 C 1163.108518 27.412902 1029.910582 27.412902 973.5633 2.3377 L 906.995572 12.36252 L 511.943087 118.494426 L 14.610503 438.820145 C 6.146079 444.27149 2.306835 454.664555 5.195722 464.309622 L 117.669961 839.911588 C 120.89098 850.666322 131.517548 857.427898 142.624227 855.790521 L 451.102163 810.312229 L 444.339503 2068.958154 C 444.275379 2080.888315 453.928571 2090.592564 465.859002 2090.592564 L 1860.908847 2090.592564 C 1872.839278 2090.592564 1882.49247 2080.886671 1882.426702 2068.95651 Z M 1882.426702 2068.95651 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1344.815759 57.176655 C 1292.271549 80.556943 1168.041166 80.556943 1168.041166 80.556943 L 1167.600516 80.556943 C 1167.600516 80.556943 1043.353692 80.556943 990.793039 57.176655 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1340.91239 68.866799 C 1289.527352 91.722666 1168.032945 91.722666 1168.032945 91.722666 L 1167.607093 91.722666 C 1167.607093 91.722666 1046.097888 91.722666 994.698052 68.866799 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.75549 2011.015417 L 448.747646 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.34418 2011.015417 L 1877.234268 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.033357 2011.015417 L 1882.025513 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.75549 2020.948176 L 448.747646 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.34418 2020.948176 L 1877.234268 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.033357 2020.948176 L 1882.025513 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 48.23472 422.117591 L 49.380738 425.943067 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95555,1.59111;stroke-miterlimit:4;' d='M 49.837831 427.467011 L 175.580892 847.394858 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 175.809438 848.157651 L 176.955456 851.981484 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 55.193042 416.163196 L 56.337416 419.988673 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.01432,1.60286;stroke-miterlimit:4;' d='M 56.797797 421.524124 L 183.48135 844.55082 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 183.71154 845.318546 L 184.857558 849.144023 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2287.374078 422.117591 L 2286.22806 425.943067 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95554,1.59111;stroke-miterlimit:4;' d='M 2285.770968 427.467011 L 2160.029551 847.394858 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2159.801005 848.157651 L 2158.654986 851.981484 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2280.432198 416.163196 L 2279.28618 419.988673 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0144,1.60288;stroke-miterlimit:4;' d='M 2278.827444 421.524124 L 2152.127449 844.55082 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2151.897258 845.318546 L 2150.75124 849.144023 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 511.943087 118.494426 C 511.943087 118.494426 554.156688 331.930376 451.700658 812.68774 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1814.809964 118.494426 C 1814.809964 118.494426 1773.150463 329.554866 1875.60485 810.312229 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1167.584074 226.260421 C 948.525179 226.260421 929.87977 9.493824 929.87977 9.493824 L 977.581764 2.3377 C 977.581764 2.3377 988.306985 177.558339 1167.584074 177.558339 C 1346.843077 177.558339 1357.569942 2.3377 1357.569942 2.3377 L 1405.271936 9.493824 C 1405.271936 9.493824 1386.626527 226.260421 1167.584074 226.260421 Z M 1167.584074 226.260421 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 659.358559 338.230001 L 1667.359963 338.230001 L 1667.359963 1490.229463 L 659.358559 1490.229463 Z M 659.358559 338.230001 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                break;
            case this.enums.TYPE.TSHIRT_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='5526' height='4978' viewBox='0 0 5526 4978' version='1.1'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1882.456298 2070.932541 L 1875.634445 812.311275 L 2184.972307 857.921083 C 2195.565991 859.484482 2205.702582 853.033614 2208.773978 842.773708 L 2321.720106 465.557382 C 2324.474168 456.357826 2320.814143 446.444795 2312.741042 441.24333 L 1814.83956 120.493472 L 1419.739392 14.361566 L 1353.123982 4.336746 C 1256.610148 50.464399 1088.074722 50.464399 973.592896 4.336746 L 907.025168 14.361566 L 511.972683 120.493472 L 13.980768 441.24333 C 5.906024 446.444795 2.244355 456.357826 5.000061 465.559026 L 117.957699 842.775352 C 121.030738 853.033614 131.165686 859.484482 141.761013 857.921083 L 451.131759 812.311275 L 444.369099 2070.934185 C 444.304974 2082.875853 453.968032 2092.59161 465.911617 2092.59161 L 1860.91378 2092.59161 C 1872.857365 2092.59161 1882.520422 2082.875853 1882.456298 2070.932541 Z M 1882.456298 2070.932541 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.785086 2013.014463 L 448.777242 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.373776 2013.014463 L 1877.263863 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.062952 2013.014463 L 1882.055109 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.785086 2022.947222 L 448.777242 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.373776 2022.947222 L 1877.263863 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.062952 2022.947222 L 1882.055109 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 48.264316 424.116637 L 49.410334 427.942113 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95555,1.59111;stroke-miterlimit:4;' d='M 49.865782 429.466057 L 175.610488 849.393903 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 175.839034 850.156697 L 176.983408 853.98053 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 55.220994 418.162242 L 56.367012 421.987719 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.01432,1.60286;stroke-miterlimit:4;' d='M 56.827393 423.52317 L 183.510945 846.549866 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 183.741136 847.319236 L 184.88551 851.143069 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2287.40203 424.116637 L 2286.257656 427.942113 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95554,1.59111;stroke-miterlimit:4;' d='M 2285.800564 429.466057 L 2160.057502 849.393903 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2159.830601 850.156697 L 2158.684582 853.98053 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2280.461794 418.162242 L 2279.315776 421.987719 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0144,1.60288;stroke-miterlimit:4;' d='M 2278.855395 423.52317 L 2152.157045 846.55151 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2151.926854 847.319236 L 2150.780836 851.143069 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 511.972683 120.493472 C 511.972683 120.493472 554.18464 333.929422 451.730254 814.686786 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1814.83956 120.493472 C 1814.83956 120.493472 1773.180059 331.553911 1875.634445 812.311275 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 906.891986 14.527605 C 961.738099 58.381672 1014.339856 86.677377 1163.100297 86.677377 C 1312.171495 86.677377 1364.681176 58.263308 1419.652249 14.253065 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 891.487327 18.890654 C 950.236808 67.155445 1002.623173 100.604939 1163.100297 100.604939 C 1323.577421 100.604939 1375.963786 67.155445 1434.713267 18.890654 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 659.358559 272.310808 L 1667.359963 272.310808 L 1667.359963 1424.311914 L 659.358559 1424.311914 Z M 659.358559 272.310808 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                break;
            case this.enums.TYPE.TSHIRT_FULL:
            case this.enums.TYPE.TSHIRT_FRONT_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='5526' height='4978' viewBox='0 0 5526 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1882.426702 2068.95651 L 1875.60485 810.312229 L 2184.049902 855.790521 C 2195.158225 857.427898 2205.783149 850.666322 2209.004168 839.911588 L 2321.466897 464.307979 C 2324.35414 454.664555 2320.51654 444.273134 2312.052116 438.820145 L 1814.809964 118.494426 L 1419.709797 12.36252 L 1353.094386 2.3377 C 1296.765191 27.412902 1163.582052 27.412902 1163.582052 27.412902 L 1163.108518 27.412902 C 1163.108518 27.412902 1029.910582 27.412902 973.5633 2.3377 L 906.995572 12.36252 L 511.943087 118.494426 L 14.610503 438.820145 C 6.146079 444.27149 2.306835 454.664555 5.195722 464.309622 L 117.669961 839.911588 C 120.89098 850.666322 131.517548 857.427898 142.624227 855.790521 L 451.102163 810.312229 L 444.339503 2068.958154 C 444.275379 2080.888315 453.928571 2090.592564 465.859002 2090.592564 L 1860.908847 2090.592564 C 1872.839278 2090.592564 1882.49247 2080.886671 1882.426702 2068.95651 Z M 1882.426702 2068.95651 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1344.815759 57.176655 C 1292.271549 80.556943 1168.041166 80.556943 1168.041166 80.556943 L 1167.600516 80.556943 C 1167.600516 80.556943 1043.353692 80.556943 990.793039 57.176655 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1340.91239 68.866799 C 1289.527352 91.722666 1168.032945 91.722666 1168.032945 91.722666 L 1167.607093 91.722666 C 1167.607093 91.722666 1046.097888 91.722666 994.698052 68.866799 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.75549 2011.015417 L 448.747646 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.34418 2011.015417 L 1877.234268 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.033357 2011.015417 L 1882.025513 2011.015417 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.75549 2020.948176 L 448.747646 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.34418 2020.948176 L 1877.234268 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.033357 2020.948176 L 1882.025513 2020.948176 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 48.23472 422.117591 L 49.380738 425.943067 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95555,1.59111;stroke-miterlimit:4;' d='M 49.837831 427.467011 L 175.580892 847.394858 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 175.809438 848.157651 L 176.955456 851.981484 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 55.193042 416.163196 L 56.337416 419.988673 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.01432,1.60286;stroke-miterlimit:4;' d='M 56.797797 421.524124 L 183.48135 844.55082 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 183.71154 845.318546 L 184.857558 849.144023 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2287.374078 422.117591 L 2286.22806 425.943067 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95554,1.59111;stroke-miterlimit:4;' d='M 2285.770968 427.467011 L 2160.029551 847.394858 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2159.801005 848.157651 L 2158.654986 851.981484 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2280.432198 416.163196 L 2279.28618 419.988673 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0144,1.60288;stroke-miterlimit:4;' d='M 2278.827444 421.524124 L 2152.127449 844.55082 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2151.897258 845.318546 L 2150.75124 849.144023 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 511.943087 118.494426 C 511.943087 118.494426 554.156688 331.930376 451.700658 812.68774 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1814.809964 118.494426 C 1814.809964 118.494426 1773.150463 329.554866 1875.60485 810.312229 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1167.584074 226.260421 C 948.525179 226.260421 929.87977 9.493824 929.87977 9.493824 L 977.581764 2.3377 C 977.581764 2.3377 988.306985 177.558339 1167.584074 177.558339 C 1346.843077 177.558339 1357.569942 2.3377 1357.569942 2.3377 L 1405.271936 9.493824 C 1405.271936 9.493824 1386.626527 226.260421 1167.584074 226.260421 Z M 1167.584074 226.260421 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 659.358559 338.230001 L 1667.359963 338.230001 L 1667.359963 1490.229463 L 659.358559 1490.229463 Z M 659.358559 338.230001 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";

                switch (activeTab) {
                    case "back":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='5526' height='4978' viewBox='0 0 5526 4978' version='1.1'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1882.456298 2070.932541 L 1875.634445 812.311275 L 2184.972307 857.921083 C 2195.565991 859.484482 2205.702582 853.033614 2208.773978 842.773708 L 2321.720106 465.557382 C 2324.474168 456.357826 2320.814143 446.444795 2312.741042 441.24333 L 1814.83956 120.493472 L 1419.739392 14.361566 L 1353.123982 4.336746 C 1256.610148 50.464399 1088.074722 50.464399 973.592896 4.336746 L 907.025168 14.361566 L 511.972683 120.493472 L 13.980768 441.24333 C 5.906024 446.444795 2.244355 456.357826 5.000061 465.559026 L 117.957699 842.775352 C 121.030738 853.033614 131.165686 859.484482 141.761013 857.921083 L 451.131759 812.311275 L 444.369099 2070.934185 C 444.304974 2082.875853 453.968032 2092.59161 465.911617 2092.59161 L 1860.91378 2092.59161 C 1872.857365 2092.59161 1882.520422 2082.875853 1882.456298 2070.932541 Z M 1882.456298 2070.932541 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.785086 2013.014463 L 448.777242 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.373776 2013.014463 L 1877.263863 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.062952 2013.014463 L 1882.055109 2013.014463 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 444.785086 2022.947222 L 448.777242 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98483,1.59697;stroke-miterlimit:4;' d='M 450.373776 2022.947222 L 1877.263863 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1878.062952 2022.947222 L 1882.055109 2022.947222 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 48.264316 424.116637 L 49.410334 427.942113 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95555,1.59111;stroke-miterlimit:4;' d='M 49.865782 429.466057 L 175.610488 849.393903 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 175.839034 850.156697 L 176.983408 853.98053 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 55.220994 418.162242 L 56.367012 421.987719 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.01432,1.60286;stroke-miterlimit:4;' d='M 56.827393 423.52317 L 183.510945 846.549866 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 183.741136 847.319236 L 184.88551 851.143069 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2287.40203 424.116637 L 2286.257656 427.942113 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.95554,1.59111;stroke-miterlimit:4;' d='M 2285.800564 429.466057 L 2160.057502 849.393903 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2159.830601 850.156697 L 2158.684582 853.98053 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2280.461794 418.162242 L 2279.315776 421.987719 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0144,1.60288;stroke-miterlimit:4;' d='M 2278.855395 423.52317 L 2152.157045 846.55151 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2151.926854 847.319236 L 2150.780836 851.143069 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 511.972683 120.493472 C 511.972683 120.493472 554.18464 333.929422 451.730254 814.686786 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1814.83956 120.493472 C 1814.83956 120.493472 1773.180059 331.553911 1875.634445 812.311275 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 906.891986 14.527605 C 961.738099 58.381672 1014.339856 86.677377 1163.100297 86.677377 C 1312.171495 86.677377 1364.681176 58.263308 1419.652249 14.253065 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 891.487327 18.890654 C 950.236808 67.155445 1002.623173 100.604939 1163.100297 100.604939 C 1323.577421 100.604939 1375.963786 67.155445 1434.713267 18.890654 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 659.358559 272.310808 L 1667.359963 272.310808 L 1667.359963 1424.311914 L 659.358559 1424.311914 Z M 659.358559 272.310808 ' transform='matrix(2.375752,0,0,2.376134,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                    case "left-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='5526' height='4978' viewBox='0 0 5526 4978' version='1.1'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 941.625051 163.686044 C 937.500681 187.428332 924.845082 228.048 924.845082 228.048 C 924.845082 228.048 821.345197 387.180573 795.47063 560.543347 C 769.594448 733.907735 781.723808 868.113245 783.825541 1211.30384 C 785.72711 1521.785635 769.594448 1929.922503 765.400667 2030.050428 C 764.87604 2042.543821 774.86331 2052.951753 787.367172 2052.951753 L 1460.900129 2052.951753 C 1473.371707 2052.951753 1483.347677 2042.593859 1482.871478 2030.131135 C 1478.220867 1908.425474 1456.719262 1335.243462 1457.873439 1172.492002 C 1459.168056 990.072325 1483.748007 571.653427 1457.873439 402.705309 C 1433.396799 242.885115 1381.541125 112.903792 1328.497374 55.978148 L 1307.788357 14.346418 C 1304.437206 7.609025 1297.249019 3.647942 1289.77027 4.463079 C 1264.496198 7.213562 1201.697626 18.087979 1104.804805 61.044912 C 1020.76452 98.305569 964.687622 140.013163 947.847926 153.28941 C 944.567801 155.875252 942.340157 159.570003 941.625051 163.686044 Z M 941.625051 163.686044 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 924.845082 228.048 C 992.190952 180.576336 1058.774903 142.013074 1117.936604 116.322526 C 1186.36724 86.604715 1237.40934 73.945067 1328.497374 55.978148 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 926.230095 214.671676 C 993.574351 167.200012 1058.143738 130.896537 1117.303824 105.204375 C 1185.73446 75.486564 1234.839478 63.209465 1325.929126 45.24416 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 986.570187 1016.121211 L 1341.729255 1016.121211 C 1353.183864 1016.121211 1362.759504 1007.398434 1363.829742 995.994581 C 1385.704236 762.839462 1387.691359 634.465816 1381.917241 444.879387 C 1376.598338 270.278573 1284.838783 228.048 1165.086784 228.048 L 1165.08517 228.048 C 1045.333171 228.048 957.584989 290.897514 939.198856 453.934676 C 921.424518 611.561263 931.460215 820.704532 964.745734 997.983193 C 966.718329 1008.49443 975.874268 1016.121211 986.570187 1016.121211 Z M 986.570187 1016.121211 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 959.254108 967.216196 L 1366.475473 967.216196 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 957.644716 957.557221 L 1367.339088 957.557221 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1141.67231 2052.951753 L 1141.67231 1016.121211 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1147.974282 228.048 L 1147.974282 104.500613 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 767.534685 2002.947514 L 1481.533277 2002.947514 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 768.270776 1992.928587 L 1481.530049 1992.928587 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 1018.864565 472.285759 L 1306.865015 472.285759 L 1306.865015 904.285975 L 1018.864565 904.285975 Z M 1018.864565 472.285759 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                    case "right-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='5526' height='4978' viewBox='0 0 5527 4978' version='1.1'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1341.921349 163.686044 C 1346.045719 187.428332 1358.699704 228.048 1358.699704 228.048 C 1358.699704 228.048 1462.201203 387.180573 1488.07577 560.543347 C 1513.951952 733.907735 1501.822593 868.113245 1499.719245 1211.30384 C 1497.819291 1521.785635 1513.951952 1929.922503 1518.145733 2030.050428 C 1518.668745 2042.543821 1508.68309 2052.951753 1496.177614 2052.951753 L 822.646271 2052.951753 C 810.174694 2052.951753 800.198723 2042.593859 800.674923 2030.131135 C 805.325533 1908.425474 826.827138 1335.243462 825.672961 1172.492002 C 824.378344 990.072325 799.796779 571.653427 825.672961 402.705309 C 850.149601 242.885115 902.003661 112.903792 955.049026 55.978148 L 975.758043 14.346418 C 979.109194 7.609025 986.295767 3.647942 993.77613 4.463079 C 1019.050202 7.213562 1081.848774 18.087979 1178.739981 61.044912 C 1262.78188 98.305569 1318.858778 140.013163 1335.698475 153.28941 C 1338.978599 155.875252 1341.206243 159.570003 1341.921349 163.686044 Z M 1341.921349 163.686044 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1358.699704 228.048 C 1291.355448 180.576336 1224.769883 142.013074 1165.609796 116.322526 C 1097.17916 86.604715 1046.13706 73.945067 955.049026 55.978148 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1357.316305 214.671676 C 1289.970435 167.200012 1225.402662 130.896537 1166.242576 105.204375 C 1097.810326 75.486564 1048.705307 63.209465 957.617274 45.24416 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1296.976213 1016.121211 L 941.817145 1016.121211 C 930.362536 1016.121211 920.786896 1007.398434 919.716658 995.994581 C 897.84055 762.839462 895.855041 634.465816 901.629159 444.879387 C 906.948062 270.278573 998.707617 228.048 1118.459616 228.048 L 1118.46123 228.048 C 1238.213229 228.048 1325.961411 290.897514 1344.347544 453.934676 C 1362.121882 611.561263 1352.086185 820.704532 1318.800666 997.983193 C 1316.826457 1008.49443 1307.670518 1016.121211 1296.976213 1016.121211 Z M 1296.976213 1016.121211 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1324.292292 967.216196 L 917.069313 967.216196 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1325.901684 957.557221 L 916.207312 957.557221 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1141.87409 2052.951753 L 1141.87409 1016.121211 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1135.572118 228.048 L 1135.572118 104.500613 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1516.011715 2002.947514 L 802.013123 2002.947514 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1515.275624 1992.928587 L 802.016352 1992.928587 ' transform='matrix(2.419877,0,0,2.420029,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M -235.32022 568.285639 L 52.680229 568.285639 L 52.680229 1000.285855 L -235.32022 1000.285855 Z M -235.32022 568.285639 ' transform='matrix(-2.419877,-0.000000000108652,0.000000000108645,-2.420029,2490.925009,3563.662353)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                        break;
                }
                break;
            case this.enums.TYPE.HOODIE:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 491.454638 30.60394 C 686.835683 -16.098132 1016.920062 2.348183 1112.694399 30.60394 L 1107.774666 135.998416 C 1107.774666 135.998416 890.092863 250.568143 888.395669 250.143828 C 886.696955 249.719512 693.625978 236.99005 690.65589 235.715583 C 687.685801 234.442636 535.77481 96.111246 534.501915 93.989668 C 533.22902 91.868091 491.454638 30.60394 491.454638 30.60394 Z M 491.454638 30.60394 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1157.238126 97.419171 C 1165.850319 57.597397 1142.214313 30.683024 1112.694399 30.60394 C 1076.565162 30.505085 1047.207972 89.950307 991.361787 126.112931 C 935.827363 162.074804 890.225171 181.692169 802.074518 206.065212 C 727.116657 187.792273 657.02682 159.287098 605.741463 121.004417 C 551.625929 80.607764 520.85289 27.930297 491.453117 30.60394 C 462.054866 33.276063 435.424439 55.568591 446.90939 97.419171 C 397.228459 126.112931 345.132524 212.544006 345.132524 242.474212 L 626.580749 362.842917 L 1050.68296 327.928905 L 1259.016512 242.474212 C 1252.515166 196.674001 1198.753975 113.573574 1157.238126 97.419171 Z M 1157.238126 97.419171 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1157.238126 97.419171 C 1157.238126 97.419171 1074.799534 178.166853 879.427613 228.21326 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 755.81839 236.742152 C 641.83268 229.008661 491.454638 157.454481 446.90939 97.420692 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1601.548498 1640.220927 C 1599.150224 1178.997666 1548.746921 791.418224 1518.078815 573.680536 C 1487.541497 356.869042 1348.566285 277.211806 1259.408874 243.233114 L 1259.016512 242.474212 C 1203.81666 251.673797 915.55837 243.555532 835.82373 219.02128 C 758.116292 255.05007 400.332376 251.673797 345.132524 242.474212 L 344.880074 243.175321 C 255.751559 277.122076 116.613623 356.747375 86.059576 573.680536 C 55.392992 791.418224 4.988167 1178.997666 2.589893 1640.220927 C 2.480397 1661.289176 2.577727 1722.361701 6.931728 1780.889855 C 7.331694 1786.2706 11.846898 1790.407295 17.242635 1790.332774 C 63.401434 1789.686415 206.940515 1785.94666 257.057911 1784.691964 C 262.588998 1784.553567 266.996226 1780.030578 266.996226 1774.496227 L 266.996226 1724.151735 C 282.48692 1741.363124 286.924564 1746.661744 287.835513 1748.000086 C 287.835513 1748.000086 703.758954 1748.001607 802.069956 1748.000086 C 900.380958 1748.001607 1336.302693 1748.000086 1336.302693 1748.000086 C 1337.215162 1746.661744 1341.651286 1741.363124 1357.141979 1724.151735 L 1357.141979 1774.496227 C 1357.141979 1780.030578 1361.549207 1784.553567 1367.081815 1784.691964 C 1417.199211 1785.94666 1540.736958 1789.686415 1586.897277 1790.332774 C 1592.291493 1790.407295 1596.806698 1786.2706 1597.208184 1780.889855 C 1601.560664 1722.361701 1601.657995 1661.289176 1601.548498 1640.220927 Z M 1601.548498 1640.220927 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.074518 206.065212 C 802.074518 206.065212 821.458416 210.600368 835.82373 219.02128 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1357.141979 1724.151735 C 1369.820745 1696.300522 1387.308226 1678.812339 1376.37836 1501.745056 C 1365.448494 1324.677774 1357.579964 995.41813 1357.141979 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1379.822933 1927.258905 L 1575.021484 1932.89059 C 1581.534997 1933.039632 1586.897277 1927.800325 1586.897277 1921.28503 L 1586.897277 1790.332774 L 1368.480935 1785.002216 L 1368.480935 1915.653346 C 1368.480935 1921.961806 1373.517768 1927.114425 1379.822933 1927.258905 Z M 1379.822933 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1265.233472 1539.160856 C 1207.185194 1492.522659 1158.731534 1416.30253 1134.269744 1365.821161 C 1113.247963 1322.442133 1096.686639 1276.292128 1085.042005 1228.656258 C 1075.013964 1187.626933 1068.027488 1141.972723 1066.725698 1087.380514 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.069956 1748.000086 L 287.835513 1748.000086 L 287.835513 1906.665159 C 287.835513 1913.387289 293.284477 1918.834951 300.006337 1918.834951 L 1324.133389 1918.834951 C 1330.853728 1918.834951 1336.302693 1913.387289 1336.302693 1906.665159 L 1336.302693 1748.000086 Z M 802.069956 1748.000086 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 266.996226 1724.151735 C 254.318981 1696.300522 236.82998 1678.812339 247.759845 1501.745056 C 258.691232 1324.677774 266.558241 995.41813 266.996226 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 244.315272 1927.258905 L 29.116907 1932.89059 C 22.603394 1933.039632 17.242635 1927.800325 17.242635 1921.28503 L 17.242635 1790.332774 L 255.65727 1785.002216 L 255.65727 1915.653346 C 255.65727 1921.961806 250.621958 1927.114425 244.315272 1927.258905 Z M 244.315272 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1263.587985 1488.256692 C 1113.897338 1320.131972 1106.637121 1122.758382 1106.450064 1091.608459 C 1106.436377 1089.264839 1104.530837 1087.380514 1102.18731 1087.380514 L 501.952602 1087.380514 C 499.607555 1087.380514 497.702014 1089.264839 497.688327 1091.608459 C 497.50127 1122.758382 490.241054 1320.131972 340.550406 1488.256692 C 334.909823 1581.099645 341.674264 1748.000086 341.674264 1748.000086 L 1262.465648 1748.000086 C 1262.465648 1748.000086 1269.228569 1581.099645 1263.587985 1488.256692 Z M 1263.587985 1488.256692 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 338.904919 1539.160856 C 396.953197 1492.522659 445.406857 1416.30253 469.870168 1365.821161 C 490.890428 1322.442133 507.453273 1276.292128 519.096386 1228.656258 C 529.124427 1187.626933 536.110903 1141.972723 537.412693 1087.380514 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 557.490068 77.912829 C 717.541808 53.314701 927.802192 60.456583 1047.092392 77.564555 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:2.85392;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:14.26962,7.13481;stroke-miterlimit:4;' d='M 376.357236 400.508135 L 1227.791801 400.508135 L 1227.791801 1008.676846 L 376.357236 1008.676846 Z M 376.357236 400.508135 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                break;
            case this.enums.TYPE.HOODIE_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1601.667119 1640.220927 C 1599.270366 1178.997666 1548.865542 791.418224 1518.198957 573.680536 C 1487.661639 356.869042 1348.684906 277.211806 1259.529016 243.233114 L 1259.136654 242.474212 C 1203.935281 251.673797 915.678512 243.555532 835.943871 219.02128 C 758.234914 255.05007 400.452518 251.673797 345.251145 242.474212 L 345.000216 243.175321 C 255.871701 277.122076 116.733764 356.747375 86.179718 573.680536 C 55.511613 791.418224 5.108309 1178.997666 2.710035 1640.220927 C 2.600539 1661.289176 2.697869 1722.361701 7.050349 1780.889855 C 7.451836 1786.2706 11.96704 1790.407295 17.361256 1790.332774 C 63.521575 1789.686415 187.059322 1785.94666 237.176718 1784.691964 C 242.709326 1784.553567 247.116554 1780.030578 247.116554 1774.496227 L 247.116554 1724.151735 C 262.607247 1741.363124 267.043371 1746.661744 267.95584 1748.000086 C 267.95584 1748.000086 703.877575 1748.001607 802.188577 1748.000086 C 900.499579 1748.001607 1336.422834 1748.000086 1336.422834 1748.000086 C 1337.333783 1746.661744 1341.771427 1741.363124 1357.262121 1724.151735 L 1357.262121 1774.496227 C 1357.262121 1780.030578 1361.669349 1784.553567 1367.200436 1784.691964 C 1417.317832 1785.94666 1540.8571 1789.686415 1587.015898 1790.332774 C 1592.411635 1790.407295 1596.926839 1786.2706 1597.326805 1780.889855 C 1601.680806 1722.361701 1601.776616 1661.289176 1601.667119 1640.220927 Z M 1601.667119 1640.220927 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1357.262121 1724.151735 C 1369.939366 1696.300522 1387.428368 1678.812339 1376.498502 1501.745056 C 1365.567115 1324.677774 1357.700106 995.41813 1357.262121 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1379.943075 1927.258905 L 1575.141626 1932.89059 C 1581.655139 1933.039632 1587.015898 1927.800325 1587.015898 1921.28503 L 1587.015898 1790.332774 L 1368.601077 1785.002216 L 1368.601077 1915.653346 C 1368.601077 1921.961806 1373.636389 1927.114425 1379.943075 1927.258905 Z M 1379.943075 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.188577 1748.000086 L 267.95584 1748.000086 L 267.95584 1906.665159 C 267.95584 1913.387289 273.404805 1918.834951 280.125144 1918.834951 L 1324.25201 1918.834951 C 1330.97387 1918.834951 1336.422834 1913.387289 1336.422834 1906.665159 L 1336.422834 1748.000086 Z M 802.188577 1748.000086 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 247.116554 1724.151735 C 234.437788 1696.300522 216.950307 1678.812339 227.880173 1501.745056 C 238.810039 1324.677774 246.678569 995.41813 247.116554 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 224.4356 1927.258905 L 29.237049 1932.89059 C 22.723536 1933.039632 17.361256 1927.800325 17.361256 1921.28503 L 17.361256 1790.332774 L 235.777598 1785.002216 L 235.777598 1915.653346 C 235.777598 1921.961806 230.740765 1927.114425 224.4356 1927.258905 Z M 224.4356 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.37871;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:16.89356,8.44678;stroke-miterlimit:4;' d='M 376.471295 470.509534 L 1227.905859 470.509534 L 1227.905859 1443.577343 L 376.471295 1443.577343 Z M 376.471295 470.509534 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1259.136654 242.474212 C 1244.26644 196.674001 1193.242658 126.112931 1157.358268 97.419171 C 1162.703819 86.72916 1142.212792 33.276063 1112.81454 30.60394 C 1017.038683 2.348183 686.954304 -16.098132 491.573259 30.60394 C 462.175008 33.276063 441.683981 86.72916 447.029532 97.419171 C 409.029733 126.112931 350.604301 206.065212 345.251145 242.474212 C 490.126995 385.70272 637.057422 442.287235 802.193139 442.287235 C 967.328857 442.287235 1126.708412 383.940062 1259.136654 242.474212 Z M 1259.136654 242.474212 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 447.029532 97.419171 C 659.936078 75.231581 888.388065 56.198221 1157.358268 97.419171 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                break;
            case this.enums.TYPE.HOODIE_FULL:
            case this.enums.TYPE.HOODIE_FRONT_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 491.454638 30.60394 C 686.835683 -16.098132 1016.920062 2.348183 1112.694399 30.60394 L 1107.774666 135.998416 C 1107.774666 135.998416 890.092863 250.568143 888.395669 250.143828 C 886.696955 249.719512 693.625978 236.99005 690.65589 235.715583 C 687.685801 234.442636 535.77481 96.111246 534.501915 93.989668 C 533.22902 91.868091 491.454638 30.60394 491.454638 30.60394 Z M 491.454638 30.60394 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1157.238126 97.419171 C 1165.850319 57.597397 1142.214313 30.683024 1112.694399 30.60394 C 1076.565162 30.505085 1047.207972 89.950307 991.361787 126.112931 C 935.827363 162.074804 890.225171 181.692169 802.074518 206.065212 C 727.116657 187.792273 657.02682 159.287098 605.741463 121.004417 C 551.625929 80.607764 520.85289 27.930297 491.453117 30.60394 C 462.054866 33.276063 435.424439 55.568591 446.90939 97.419171 C 397.228459 126.112931 345.132524 212.544006 345.132524 242.474212 L 626.580749 362.842917 L 1050.68296 327.928905 L 1259.016512 242.474212 C 1252.515166 196.674001 1198.753975 113.573574 1157.238126 97.419171 Z M 1157.238126 97.419171 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1157.238126 97.419171 C 1157.238126 97.419171 1074.799534 178.166853 879.427613 228.21326 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 755.81839 236.742152 C 641.83268 229.008661 491.454638 157.454481 446.90939 97.420692 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1601.548498 1640.220927 C 1599.150224 1178.997666 1548.746921 791.418224 1518.078815 573.680536 C 1487.541497 356.869042 1348.566285 277.211806 1259.408874 243.233114 L 1259.016512 242.474212 C 1203.81666 251.673797 915.55837 243.555532 835.82373 219.02128 C 758.116292 255.05007 400.332376 251.673797 345.132524 242.474212 L 344.880074 243.175321 C 255.751559 277.122076 116.613623 356.747375 86.059576 573.680536 C 55.392992 791.418224 4.988167 1178.997666 2.589893 1640.220927 C 2.480397 1661.289176 2.577727 1722.361701 6.931728 1780.889855 C 7.331694 1786.2706 11.846898 1790.407295 17.242635 1790.332774 C 63.401434 1789.686415 206.940515 1785.94666 257.057911 1784.691964 C 262.588998 1784.553567 266.996226 1780.030578 266.996226 1774.496227 L 266.996226 1724.151735 C 282.48692 1741.363124 286.924564 1746.661744 287.835513 1748.000086 C 287.835513 1748.000086 703.758954 1748.001607 802.069956 1748.000086 C 900.380958 1748.001607 1336.302693 1748.000086 1336.302693 1748.000086 C 1337.215162 1746.661744 1341.651286 1741.363124 1357.141979 1724.151735 L 1357.141979 1774.496227 C 1357.141979 1780.030578 1361.549207 1784.553567 1367.081815 1784.691964 C 1417.199211 1785.94666 1540.736958 1789.686415 1586.897277 1790.332774 C 1592.291493 1790.407295 1596.806698 1786.2706 1597.208184 1780.889855 C 1601.560664 1722.361701 1601.657995 1661.289176 1601.548498 1640.220927 Z M 1601.548498 1640.220927 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.074518 206.065212 C 802.074518 206.065212 821.458416 210.600368 835.82373 219.02128 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1357.141979 1724.151735 C 1369.820745 1696.300522 1387.308226 1678.812339 1376.37836 1501.745056 C 1365.448494 1324.677774 1357.579964 995.41813 1357.141979 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1379.822933 1927.258905 L 1575.021484 1932.89059 C 1581.534997 1933.039632 1586.897277 1927.800325 1586.897277 1921.28503 L 1586.897277 1790.332774 L 1368.480935 1785.002216 L 1368.480935 1915.653346 C 1368.480935 1921.961806 1373.517768 1927.114425 1379.822933 1927.258905 Z M 1379.822933 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1265.233472 1539.160856 C 1207.185194 1492.522659 1158.731534 1416.30253 1134.269744 1365.821161 C 1113.247963 1322.442133 1096.686639 1276.292128 1085.042005 1228.656258 C 1075.013964 1187.626933 1068.027488 1141.972723 1066.725698 1087.380514 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.069956 1748.000086 L 287.835513 1748.000086 L 287.835513 1906.665159 C 287.835513 1913.387289 293.284477 1918.834951 300.006337 1918.834951 L 1324.133389 1918.834951 C 1330.853728 1918.834951 1336.302693 1913.387289 1336.302693 1906.665159 L 1336.302693 1748.000086 Z M 802.069956 1748.000086 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 266.996226 1724.151735 C 254.318981 1696.300522 236.82998 1678.812339 247.759845 1501.745056 C 258.691232 1324.677774 266.558241 995.41813 266.996226 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 244.315272 1927.258905 L 29.116907 1932.89059 C 22.603394 1933.039632 17.242635 1927.800325 17.242635 1921.28503 L 17.242635 1790.332774 L 255.65727 1785.002216 L 255.65727 1915.653346 C 255.65727 1921.961806 250.621958 1927.114425 244.315272 1927.258905 Z M 244.315272 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1263.587985 1488.256692 C 1113.897338 1320.131972 1106.637121 1122.758382 1106.450064 1091.608459 C 1106.436377 1089.264839 1104.530837 1087.380514 1102.18731 1087.380514 L 501.952602 1087.380514 C 499.607555 1087.380514 497.702014 1089.264839 497.688327 1091.608459 C 497.50127 1122.758382 490.241054 1320.131972 340.550406 1488.256692 C 334.909823 1581.099645 341.674264 1748.000086 341.674264 1748.000086 L 1262.465648 1748.000086 C 1262.465648 1748.000086 1269.228569 1581.099645 1263.587985 1488.256692 Z M 1263.587985 1488.256692 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 338.904919 1539.160856 C 396.953197 1492.522659 445.406857 1416.30253 469.870168 1365.821161 C 490.890428 1322.442133 507.453273 1276.292128 519.096386 1228.656258 C 529.124427 1187.626933 536.110903 1141.972723 537.412693 1087.380514 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 557.490068 77.912829 C 717.541808 53.314701 927.802192 60.456583 1047.092392 77.564555 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:2.85392;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:14.26962,7.13481;stroke-miterlimit:4;' d='M 376.357236 400.508135 L 1227.791801 400.508135 L 1227.791801 1008.676846 L 376.357236 1008.676846 Z M 376.357236 400.508135 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";

                switch (activeTab) {
                    case "back":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1601.667119 1640.220927 C 1599.270366 1178.997666 1548.865542 791.418224 1518.198957 573.680536 C 1487.661639 356.869042 1348.684906 277.211806 1259.529016 243.233114 L 1259.136654 242.474212 C 1203.935281 251.673797 915.678512 243.555532 835.943871 219.02128 C 758.234914 255.05007 400.452518 251.673797 345.251145 242.474212 L 345.000216 243.175321 C 255.871701 277.122076 116.733764 356.747375 86.179718 573.680536 C 55.511613 791.418224 5.108309 1178.997666 2.710035 1640.220927 C 2.600539 1661.289176 2.697869 1722.361701 7.050349 1780.889855 C 7.451836 1786.2706 11.96704 1790.407295 17.361256 1790.332774 C 63.521575 1789.686415 187.059322 1785.94666 237.176718 1784.691964 C 242.709326 1784.553567 247.116554 1780.030578 247.116554 1774.496227 L 247.116554 1724.151735 C 262.607247 1741.363124 267.043371 1746.661744 267.95584 1748.000086 C 267.95584 1748.000086 703.877575 1748.001607 802.188577 1748.000086 C 900.499579 1748.001607 1336.422834 1748.000086 1336.422834 1748.000086 C 1337.333783 1746.661744 1341.771427 1741.363124 1357.262121 1724.151735 L 1357.262121 1774.496227 C 1357.262121 1780.030578 1361.669349 1784.553567 1367.200436 1784.691964 C 1417.317832 1785.94666 1540.8571 1789.686415 1587.015898 1790.332774 C 1592.411635 1790.407295 1596.926839 1786.2706 1597.326805 1780.889855 C 1601.680806 1722.361701 1601.776616 1661.289176 1601.667119 1640.220927 Z M 1601.667119 1640.220927 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1357.262121 1724.151735 C 1369.939366 1696.300522 1387.428368 1678.812339 1376.498502 1501.745056 C 1365.567115 1324.677774 1357.700106 995.41813 1357.262121 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1379.943075 1927.258905 L 1575.141626 1932.89059 C 1581.655139 1933.039632 1587.015898 1927.800325 1587.015898 1921.28503 L 1587.015898 1790.332774 L 1368.601077 1785.002216 L 1368.601077 1915.653346 C 1368.601077 1921.961806 1373.636389 1927.114425 1379.943075 1927.258905 Z M 1379.943075 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 802.188577 1748.000086 L 267.95584 1748.000086 L 267.95584 1906.665159 C 267.95584 1913.387289 273.404805 1918.834951 280.125144 1918.834951 L 1324.25201 1918.834951 C 1330.97387 1918.834951 1336.422834 1913.387289 1336.422834 1906.665159 L 1336.422834 1748.000086 Z M 802.188577 1748.000086 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 247.116554 1724.151735 C 234.437788 1696.300522 216.950307 1678.812339 227.880173 1501.745056 C 238.810039 1324.677774 246.678569 995.41813 247.116554 824.908726 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 224.4356 1927.258905 L 29.237049 1932.89059 C 22.723536 1933.039632 17.361256 1927.800325 17.361256 1921.28503 L 17.361256 1790.332774 L 235.777598 1785.002216 L 235.777598 1915.653346 C 235.777598 1921.961806 230.740765 1927.114425 224.4356 1927.258905 Z M 224.4356 1927.258905 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.37871;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:16.89356,8.44678;stroke-miterlimit:4;' d='M 376.471295 470.509534 L 1227.905859 470.509534 L 1227.905859 1443.577343 L 376.471295 1443.577343 Z M 376.471295 470.509534 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1259.136654 242.474212 C 1244.26644 196.674001 1193.242658 126.112931 1157.358268 97.419171 C 1162.703819 86.72916 1142.212792 33.276063 1112.81454 30.60394 C 1017.038683 2.348183 686.954304 -16.098132 491.573259 30.60394 C 462.175008 33.276063 441.683981 86.72916 447.029532 97.419171 C 409.029733 126.112931 350.604301 206.065212 345.251145 242.474212 C 490.126995 385.70272 637.057422 442.287235 802.193139 442.287235 C 967.328857 442.287235 1126.708412 383.940062 1259.136654 242.474212 Z M 1259.136654 242.474212 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 447.029532 97.419171 C 659.936078 75.231581 888.388065 56.198221 1157.358268 97.419171 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                    case "left-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 882.479824 9.091604 C 1081.741907 -7.220966 1154.426198 -1.221238 1167.991581 73.23015 C 1188.858241 93.601853 1219.418371 117.941438 1240.215075 226.963126 C 1247.659307 265.984937 1269.748676 302.368084 1275.142893 341.750334 C 1285.248494 415.520384 1228.676896 489.002995 1149.41674 480.945564 C 1134.934326 410.077284 1118.706053 338.6615 1092.515132 272.664483 C 1066.324211 206.665945 1043.807502 158.578384 981.998328 151.52319 C 913.535729 143.709094 834.047455 141.017201 738.674606 162.161492 C 701.08998 170.492675 658.675349 188.648508 545.272099 244.826958 C 547.767703 203.666841 558.013217 171.247013 571.180154 145.718129 C 562.432611 88.265212 677.858503 25.84522 882.479824 9.091604 Z M 882.479824 9.091604 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1190.464188 1694.799449 C 1176.883598 1584.787691 1173.105973 1472.89617 1166.010001 1362.341471 C 1154.252829 1179.175604 1159.382429 950.350965 1160.816528 808.778656 C 1161.955594 696.289444 1169.203645 582.46493 1156.281553 470.352887 C 1135.481807 289.894123 1105.187815 211.678646 1017.431045 159.472641 C 953.600751 121.500212 735.449025 107.106946 545.272099 244.826958 C 535.625774 251.812193 408.24653 450.016163 391.44036 649.429204 C 379.243682 794.137493 380.607824 884.909056 378.145677 1032.391364 C 373.736927 1296.53608 388.531102 1562.67158 381.441213 1758.985141 C 378.614078 1837.299473 376.220366 1894.957703 375.16038 1919.793083 C 374.845578 1927.153967 380.727966 1933.28753 388.094637 1933.28753 L 1143.8598 1933.28753 C 1151.205181 1933.28753 1157.079964 1927.187425 1156.797099 1919.847833 C 1155.930253 1897.281553 1154.03992 1847.700523 1151.618833 1781.823653 C 1177.786943 1781.823653 1199.19196 1765.486749 1190.464188 1694.799449 Z M 1190.464188 1694.799449 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 786.693321 1933.28753 L 786.693321 1912.772868 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 793.888145 269.823547 L 793.888145 140.947242 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 571.181675 145.71965 C 650.593909 99.989397 776.872106 67.265401 882.479824 59.092386 C 1079.240219 43.865698 1109.623938 62.155366 1167.982456 73.233192 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 377.461324 1091.713398 C 374.453216 1113.608986 356.231197 1287.257412 349.664457 1436.768525 C 344.985008 1543.289947 339.52844 1660.314316 336.397148 1702.584649 C 333.265856 1744.854981 348.920794 1781.823653 374.576399 1781.823653 L 461.703565 1781.823653 C 461.703565 1781.823653 469.891459 1506.406443 471.255601 1488.256692 C 471.255601 1488.256692 409.08144 1354.413312 406.096143 1091.713398 Z M 377.461324 1091.713398 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 380.607824 1781.823653 L 1151.618833 1781.823653 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 969.889855 1764.698952 C 975.55325 1764.698952 980.244865 1759.563062 980.606811 1752.954996 C 1001.963164 1363.550542 1018.446928 723.483652 1013.075523 517.375857 C 1007.88205 318.035816 918.269926 269.823547 801.318689 269.823547 C 684.368974 269.823547 598.672865 341.578479 580.718503 527.714553 C 564.286446 698.056664 581.550372 1394.492109 612.849602 1753.429499 C 613.40925 1759.835293 618.026346 1764.698952 623.533101 1764.698952 Z M 969.889855 1764.698952 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 949.452056 1912.772868 L 646.396549 1912.772868 C 639.067897 1912.772868 633.127719 1906.832452 633.127719 1899.503505 L 633.127719 1764.698952 L 962.720885 1764.698952 L 962.720885 1899.503505 C 962.720885 1906.832452 956.780708 1912.772868 949.452056 1912.772868 Z M 949.452056 1912.772868 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 377.461324 1091.713398 C 377.51151 1177.771866 385.836275 1434.960242 469.158442 1542.651192 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.37871;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:16.89356,8.44678;stroke-miterlimit:4;' d='M 631.486795 440.751183 L 960.292195 440.751183 L 960.292195 1673.770742 L 631.486795 1673.770742 Z M 631.486795 440.751183 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                    case "right-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='4120' height='4970' viewBox='0 0 4120 4970'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 726.83227 9.091604 C 527.568667 -7.220966 454.885896 -1.221238 441.320514 73.23015 C 420.452332 93.601853 389.893723 117.941438 369.095498 226.963126 C 361.651267 265.984937 339.563418 302.368084 334.169201 341.750334 C 324.0636 415.520384 380.633677 489.002995 459.895354 480.945564 C 474.377769 410.077284 490.606041 338.6615 516.796962 272.664483 C 542.987883 206.665945 565.504593 158.578384 627.313767 151.52319 C 695.776365 143.709094 775.264639 141.017201 870.635968 162.161492 C 908.222114 170.492675 950.635225 188.648508 1064.039995 244.826958 C 1061.544391 203.666841 1051.297357 171.247013 1038.13194 145.718129 C 1046.879483 88.265212 931.453591 25.84522 726.83227 9.091604 Z M 726.83227 9.091604 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 418.846386 1694.799449 C 432.426976 1584.787691 436.2046 1472.89617 443.302093 1362.341471 C 455.059265 1179.175604 449.929665 950.350965 448.495567 808.778656 C 447.35498 696.289444 440.10845 582.46493 453.030541 470.352887 C 473.828766 289.894123 504.124279 211.678646 591.881049 159.472641 C 655.711343 121.500212 873.863069 107.106946 1064.039995 244.826958 C 1073.6848 251.812193 1201.064044 450.016163 1217.871735 649.429204 C 1230.068412 794.137493 1228.70275 884.909056 1231.164897 1032.391364 C 1235.575167 1296.53608 1220.780992 1562.67158 1227.869361 1758.985141 C 1230.698017 1837.299473 1233.091729 1894.957703 1234.151714 1919.793083 C 1234.464995 1927.153967 1228.584128 1933.28753 1221.215936 1933.28753 L 465.450774 1933.28753 C 458.105393 1933.28753 452.23213 1927.187425 452.513475 1919.847833 C 453.381842 1897.281553 455.270654 1847.700523 457.69174 1781.823653 C 431.525152 1781.823653 410.120134 1765.486749 418.846386 1694.799449 Z M 418.846386 1694.799449 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 822.618773 1933.28753 L 822.618773 1912.772868 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 815.423949 269.823547 L 815.423949 140.947242 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1038.130419 145.71965 C 958.718185 99.989397 832.438467 67.265401 726.83227 59.092386 C 530.070354 43.865698 499.686635 62.155366 441.329638 73.233192 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1231.849249 1091.713398 C 1234.857357 1113.608986 1253.079377 1287.257412 1259.647637 1436.768525 C 1264.327086 1543.289947 1269.783654 1660.314316 1272.914946 1702.584649 C 1276.046238 1744.854981 1260.389779 1781.823653 1234.735695 1781.823653 L 1147.607008 1781.823653 C 1147.607008 1781.823653 1139.419114 1506.406443 1138.054972 1488.256692 C 1138.054972 1488.256692 1200.229134 1354.413312 1203.21443 1091.713398 Z M 1231.849249 1091.713398 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 1228.70275 1781.823653 L 457.69174 1781.823653 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 639.422239 1764.698952 C 633.757323 1764.698952 629.067229 1759.563062 628.705283 1752.954996 C 607.348931 1363.550542 590.865166 723.483652 596.23505 517.375857 C 601.430044 318.035816 691.042169 269.823547 807.991884 269.823547 L 807.993405 269.823547 C 924.94312 269.823547 1010.637709 341.578479 1028.593591 527.714553 C 1045.025649 698.056664 1027.761723 1394.492109 996.460972 1753.429499 C 995.902844 1759.835293 991.285748 1764.698952 985.777473 1764.698952 Z M 639.422239 1764.698952 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:3.5;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:10;' d='M 659.860039 1912.772868 L 962.915545 1912.772868 C 970.242677 1912.772868 976.182854 1906.832452 976.182854 1899.503505 L 976.182854 1764.698952 L 646.591209 1764.698952 L 646.591209 1899.503505 C 646.591209 1906.832452 652.531387 1912.772868 659.860039 1912.772868 Z M 659.860039 1912.772868 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1231.849249 1091.713398 C 1231.800584 1177.771866 1223.474298 1434.960242 1140.152131 1542.651192 ' transform='matrix(2.568579,0,0,2.568475,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.37871;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:16.89356,8.44678;stroke-miterlimit:4;' d='M 112.659263 542.750779 L 441.464663 542.750779 L 441.464663 1775.770338 L 112.659263 1775.770338 Z M 112.659263 542.750779 ' transform='matrix(-2.568579,-0.000000000115315,0.000000000115319,-2.568475,2800.983541,5693.077209)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                }
                break;
            case this.enums.TYPE.LONG_SLEEVE:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2569.946479 2027.070271 C 2581.986467 2024.794515 2589.889148 2013.177133 2587.583514 2001.143433 L 2490.077061 1492.101344 C 2456.723532 1251.320404 2297.39283 624.648206 2239.276358 508.405273 C 2181.161531 392.160695 2111.271676 301.217655 2033.642064 222.889184 C 1992.306859 181.183441 1952.888902 143.677068 1897.876232 120.644703 C 1846.655269 99.198621 1791.889454 88.119324 1738.973414 71.846762 C 1676.665328 52.684663 1614.357241 33.52421 1552.04751 14.362112 C 1552.04751 14.362112 1485.480335 4.337595 1485.480335 4.337595 C 1429.132997 29.412052 1295.934466 29.412052 1295.934466 29.412052 C 1295.934466 29.412052 1162.735936 29.412052 1106.390243 4.337595 C 1106.390243 4.337595 1039.821423 14.362112 1039.821423 14.362112 C 977.513337 33.52421 915.203605 52.684663 852.895519 71.846762 C 799.979479 88.119324 745.21531 99.198621 693.992701 120.644703 C 638.980031 143.677068 599.56372 181.183441 558.228514 222.889184 C 480.597257 301.217655 410.709047 392.160695 352.592575 508.405273 C 294.477748 624.648206 135.147047 1251.320404 101.791872 1492.101344 L 4.285419 2001.143433 C 1.98143 2013.177133 9.884112 2024.794515 21.922454 2027.070271 L 282.069123 2076.2401 C 293.52653 2078.405607 304.697584 2071.321636 307.620359 2060.033358 C 341.961312 1927.369766 537.489324 1173.88216 612.433143 925.903708 C 603.824453 1498.596217 583.129696 1963.564658 578.143206 2069.769909 C 577.560626 2082.201825 587.48259 2092.593293 599.927421 2092.593293 L 1991.941512 2092.593293 C 2004.387989 2092.593293 2014.309952 2082.201825 2013.725727 2069.769909 C 2008.740882 1963.564658 1988.04448 1498.596217 1979.437436 925.903708 C 2054.379609 1173.88216 2249.907621 1927.369766 2284.25022 2060.033358 C 2287.171348 2071.321636 2298.344049 2078.405607 2309.79981 2076.2401 Z M 2569.946479 2027.070271 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.29378;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1473.623021 59.177891 C 1421.080556 82.557461 1296.849479 82.557461 1296.849479 82.557461 L 1296.40843 82.557461 C 1296.40843 82.557461 1172.160896 82.557461 1119.601973 59.177891 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.22112;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1469.721052 70.866031 C 1418.335518 93.722325 1296.841251 93.722325 1296.841251 93.722325 L 1296.415013 93.722325 C 1296.415013 93.722325 1174.905934 93.722325 1123.505589 70.866031 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.280979 2013.015871 L 584.275108 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0027,1.60054;stroke-miterlimit:4;' d='M 585.874735 2013.015871 L 2006.354608 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.154421 2013.015871 L 2011.148551 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.280979 2022.948239 L 584.275108 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.00518,1.60104;stroke-miterlimit:4;' d='M 585.874735 2022.948239 L 2006.794012 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.595471 2022.948239 L 2011.587954 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1296.391973 228.260167 C 1077.333653 228.260167 1058.689446 11.493968 1058.689446 11.493968 L 1106.390243 4.337595 C 1106.390243 4.337595 1117.115311 179.559311 1296.391973 179.559311 C 1475.650532 179.559311 1486.378891 4.337595 1486.378891 4.337595 L 1534.079688 11.493968 C 1534.079688 11.493968 1515.433836 228.260167 1296.391973 228.260167 Z M 1296.391973 228.260167 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 612.433143 925.903708 C 650.317302 816.512727 691.127527 768.764628 667.916485 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 317.231284 2022.948239 L 11.146369 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 319.80846 2013.015871 L 13.048805 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1980.350803 925.903708 C 1942.466644 816.512727 1901.656419 768.764628 1924.867461 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2275.552662 2022.948239 L 2581.637577 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2272.977132 2013.015871 L 2579.73514 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 791.714741 340.22968 L 1799.714788 340.22968 L 1799.714788 1492.229694 L 791.714741 1492.229694 Z M 791.714741 340.22968 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                break;
            case this.enums.TYPE.LONG_SLEEVE_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2568.794485 2027.294062 C 2581.487818 2024.894891 2589.820029 2012.645629 2587.390966 1999.958658 L 2490.109975 1492.101344 C 2456.756446 1251.320404 2297.425744 624.648206 2239.309272 508.405273 C 2181.194446 392.160695 2111.30459 301.217655 2033.674978 222.889184 C 1992.339773 181.183441 1952.921816 143.677068 1897.909146 120.644703 C 1846.688183 99.198621 1791.922369 88.119324 1739.007974 71.846762 C 1676.698242 52.684663 1614.390156 33.52421 1552.082069 14.362112 C 1552.080424 14.362112 1485.513249 4.337595 1485.513249 4.337595 C 1485.505021 4.340886 1485.495147 4.345822 1485.486918 4.349113 L 1485.402987 4.337595 C 1389.547178 50.152206 1222.656102 50.454982 1108.228497 5.265669 C 1107.619586 4.920109 1107.015612 4.600878 1106.423157 4.337595 C 1106.423157 4.337595 1106.283272 4.358987 1106.024896 4.396834 C 1105.97388 4.377087 1105.922863 4.357341 1105.871846 4.337595 L 1039.304672 14.362112 L 1039.240489 14.551347 C 977.13647 33.64927 915.032452 52.748839 852.928433 71.846762 C 800.012393 88.119324 745.248224 99.198621 694.025615 120.644703 C 639.012945 143.677068 599.596634 181.183441 558.261428 222.889184 C 480.631817 301.217655 410.741961 392.160695 352.625489 508.405273 C 294.510662 624.648206 135.179961 1251.320404 101.824786 1492.101344 L 4.20478 2001.742403 C 1.961682 2013.445353 9.648776 2024.743503 21.356331 2026.95673 L 282.661577 2076.345414 C 293.803009 2078.451681 304.667962 2071.566819 307.508451 2060.589545 C 341.44456 1929.489198 537.416912 1174.23101 612.466057 925.903708 C 603.859013 1498.487613 583.169193 1963.388587 578.179412 2069.709025 C 577.595186 2082.173851 587.541835 2092.593293 600.021226 2092.593293 L 1991.915181 2092.593293 C 2004.392926 2092.593293 2014.341221 2082.173851 2013.755349 2069.709025 C 2008.765568 1963.388587 1988.075748 1498.487613 1979.47035 925.903708 C 2054.519494 1174.23101 2250.491846 1929.489198 2284.42631 2060.589545 C 2287.268445 2071.566819 2298.131752 2078.451681 2309.27483 2076.345414 Z M 2568.794485 2027.294062 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.313893 2013.015871 L 584.308022 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0027,1.60054;stroke-miterlimit:4;' d='M 585.907649 2013.015871 L 2006.387522 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.188981 2013.015871 L 2011.181465 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.313893 2022.948239 L 584.308022 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.00518,1.60104;stroke-miterlimit:4;' d='M 585.909294 2022.948239 L 2006.828572 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.628385 2022.948239 L 2011.620868 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 612.466057 925.903708 C 650.350216 816.512727 691.160441 768.764628 667.949399 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 317.264198 2022.948239 L 11.179283 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 319.841374 2013.015871 L 13.083365 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1980.383717 925.903708 C 1942.499558 816.512727 1901.689333 768.764628 1924.900375 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2275.587222 2022.948239 L 2581.670491 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2273.010046 2013.015871 L 2579.768054 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1039.171369 14.52831 C 1094.017823 58.383104 1146.619534 86.677847 1295.379863 86.677847 C 1444.451232 86.677847 1496.960783 58.264627 1551.930664 14.253508 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1023.765913 18.890587 C 1082.515982 67.157025 1134.902105 100.605542 1295.379863 100.605542 C 1455.857622 100.605542 1508.243745 67.157025 1566.992168 18.890587 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 791.96818 272.312424 L 1799.968227 272.312424 L 1799.968227 1424.312438 L 791.96818 1424.312438 Z M 791.96818 272.312424 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                break;
            case this.enums.TYPE.LONG_SLEEVE_FULL:
            case this.enums.TYPE.LONG_SLEEVE_FRONT_BACK:
                backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2569.946479 2027.070271 C 2581.986467 2024.794515 2589.889148 2013.177133 2587.583514 2001.143433 L 2490.077061 1492.101344 C 2456.723532 1251.320404 2297.39283 624.648206 2239.276358 508.405273 C 2181.161531 392.160695 2111.271676 301.217655 2033.642064 222.889184 C 1992.306859 181.183441 1952.888902 143.677068 1897.876232 120.644703 C 1846.655269 99.198621 1791.889454 88.119324 1738.973414 71.846762 C 1676.665328 52.684663 1614.357241 33.52421 1552.04751 14.362112 C 1552.04751 14.362112 1485.480335 4.337595 1485.480335 4.337595 C 1429.132997 29.412052 1295.934466 29.412052 1295.934466 29.412052 C 1295.934466 29.412052 1162.735936 29.412052 1106.390243 4.337595 C 1106.390243 4.337595 1039.821423 14.362112 1039.821423 14.362112 C 977.513337 33.52421 915.203605 52.684663 852.895519 71.846762 C 799.979479 88.119324 745.21531 99.198621 693.992701 120.644703 C 638.980031 143.677068 599.56372 181.183441 558.228514 222.889184 C 480.597257 301.217655 410.709047 392.160695 352.592575 508.405273 C 294.477748 624.648206 135.147047 1251.320404 101.791872 1492.101344 L 4.285419 2001.143433 C 1.98143 2013.177133 9.884112 2024.794515 21.922454 2027.070271 L 282.069123 2076.2401 C 293.52653 2078.405607 304.697584 2071.321636 307.620359 2060.033358 C 341.961312 1927.369766 537.489324 1173.88216 612.433143 925.903708 C 603.824453 1498.596217 583.129696 1963.564658 578.143206 2069.769909 C 577.560626 2082.201825 587.48259 2092.593293 599.927421 2092.593293 L 1991.941512 2092.593293 C 2004.387989 2092.593293 2014.309952 2082.201825 2013.725727 2069.769909 C 2008.740882 1963.564658 1988.04448 1498.596217 1979.437436 925.903708 C 2054.379609 1173.88216 2249.907621 1927.369766 2284.25022 2060.033358 C 2287.171348 2071.321636 2298.344049 2078.405607 2309.79981 2076.2401 Z M 2569.946479 2027.070271 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.29378;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1473.623021 59.177891 C 1421.080556 82.557461 1296.849479 82.557461 1296.849479 82.557461 L 1296.40843 82.557461 C 1296.40843 82.557461 1172.160896 82.557461 1119.601973 59.177891 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.22112;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1469.721052 70.866031 C 1418.335518 93.722325 1296.841251 93.722325 1296.841251 93.722325 L 1296.415013 93.722325 C 1296.415013 93.722325 1174.905934 93.722325 1123.505589 70.866031 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.280979 2013.015871 L 584.275108 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0027,1.60054;stroke-miterlimit:4;' d='M 585.874735 2013.015871 L 2006.354608 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.154421 2013.015871 L 2011.148551 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.280979 2022.948239 L 584.275108 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.00518,1.60104;stroke-miterlimit:4;' d='M 585.874735 2022.948239 L 2006.794012 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.595471 2022.948239 L 2011.587954 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:3.54921;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1296.391973 228.260167 C 1077.333653 228.260167 1058.689446 11.493968 1058.689446 11.493968 L 1106.390243 4.337595 C 1106.390243 4.337595 1117.115311 179.559311 1296.391973 179.559311 C 1475.650532 179.559311 1486.378891 4.337595 1486.378891 4.337595 L 1534.079688 11.493968 C 1534.079688 11.493968 1515.433836 228.260167 1296.391973 228.260167 Z M 1296.391973 228.260167 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 612.433143 925.903708 C 650.317302 816.512727 691.127527 768.764628 667.916485 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 317.231284 2022.948239 L 11.146369 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 319.80846 2013.015871 L 13.048805 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1980.350803 925.903708 C 1942.466644 816.512727 1901.656419 768.764628 1924.867461 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2275.552662 2022.948239 L 2581.637577 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2272.977132 2013.015871 L 2579.73514 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 791.714741 340.22968 L 1799.714788 340.22968 L 1799.714788 1492.229694 L 791.714741 1492.229694 Z M 791.714741 340.22968 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";

                switch (activeTab) {
                    case "back":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2568.794485 2027.294062 C 2581.487818 2024.894891 2589.820029 2012.645629 2587.390966 1999.958658 L 2490.109975 1492.101344 C 2456.756446 1251.320404 2297.425744 624.648206 2239.309272 508.405273 C 2181.194446 392.160695 2111.30459 301.217655 2033.674978 222.889184 C 1992.339773 181.183441 1952.921816 143.677068 1897.909146 120.644703 C 1846.688183 99.198621 1791.922369 88.119324 1739.007974 71.846762 C 1676.698242 52.684663 1614.390156 33.52421 1552.082069 14.362112 C 1552.080424 14.362112 1485.513249 4.337595 1485.513249 4.337595 C 1485.505021 4.340886 1485.495147 4.345822 1485.486918 4.349113 L 1485.402987 4.337595 C 1389.547178 50.152206 1222.656102 50.454982 1108.228497 5.265669 C 1107.619586 4.920109 1107.015612 4.600878 1106.423157 4.337595 C 1106.423157 4.337595 1106.283272 4.358987 1106.024896 4.396834 C 1105.97388 4.377087 1105.922863 4.357341 1105.871846 4.337595 L 1039.304672 14.362112 L 1039.240489 14.551347 C 977.13647 33.64927 915.032452 52.748839 852.928433 71.846762 C 800.012393 88.119324 745.248224 99.198621 694.025615 120.644703 C 639.012945 143.677068 599.596634 181.183441 558.261428 222.889184 C 480.631817 301.217655 410.741961 392.160695 352.625489 508.405273 C 294.510662 624.648206 135.179961 1251.320404 101.824786 1492.101344 L 4.20478 2001.742403 C 1.961682 2013.445353 9.648776 2024.743503 21.356331 2026.95673 L 282.661577 2076.345414 C 293.803009 2078.451681 304.667962 2071.566819 307.508451 2060.589545 C 341.44456 1929.489198 537.416912 1174.23101 612.466057 925.903708 C 603.859013 1498.487613 583.169193 1963.388587 578.179412 2069.709025 C 577.595186 2082.173851 587.541835 2092.593293 600.021226 2092.593293 L 1991.915181 2092.593293 C 2004.392926 2092.593293 2014.341221 2082.173851 2013.755349 2069.709025 C 2008.765568 1963.388587 1988.075748 1498.487613 1979.47035 925.903708 C 2054.519494 1174.23101 2250.491846 1929.489198 2284.42631 2060.589545 C 2287.268445 2071.566819 2298.131752 2078.451681 2309.27483 2076.345414 Z M 2568.794485 2027.294062 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.313893 2013.015871 L 584.308022 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.0027,1.60054;stroke-miterlimit:4;' d='M 585.907649 2013.015871 L 2006.387522 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.188981 2013.015871 L 2011.181465 2013.015871 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 580.313893 2022.948239 L 584.308022 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.00518,1.60104;stroke-miterlimit:4;' d='M 585.909294 2022.948239 L 2006.828572 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 2007.628385 2022.948239 L 2011.620868 2022.948239 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 612.466057 925.903708 C 650.350216 816.512727 691.160441 768.764628 667.949399 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 317.264198 2022.948239 L 11.179283 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 319.841374 2013.015871 L 13.083365 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1980.383717 925.903708 C 1942.499558 816.512727 1901.689333 768.764628 1924.900375 133.214842 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2275.587222 2022.948239 L 2581.670491 1965.325366 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 2273.010046 2013.015871 L 2579.768054 1955.391352 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1039.171369 14.52831 C 1094.017823 58.383104 1146.619534 86.677847 1295.379863 86.677847 C 1444.451232 86.677847 1496.960783 58.264627 1551.930664 14.253508 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1023.765913 18.890587 C 1082.515982 67.157025 1134.902105 100.605542 1295.379863 100.605542 C 1455.857622 100.605542 1508.243745 67.157025 1566.992168 18.890587 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:20,10;stroke-miterlimit:4;' d='M 791.96818 272.312424 L 1799.968227 272.312424 L 1799.968227 1424.312438 L 791.96818 1424.312438 Z M 791.96818 272.312424 ' transform='matrix(2.373601,0,0,2.373867,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                        break;
                    case "left-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1033.996075 176.615932 C 1029.510909 202.473728 1015.710023 246.77066 1015.710023 246.77066 C 1015.710023 246.77066 902.960156 420.12199 874.773504 608.97692 C 846.585223 797.83348 859.7996 944.030296 862.088615 1317.8891 C 864.159318 1655.982269 846.598256 1936.967714 842.021856 2046.266711 C 841.44838 2059.947412 852.385147 2071.342567 866.078506 2071.342567 L 1599.547294 2071.342567 C 1613.199924 2071.342567 1624.115511 2059.996284 1623.594169 2046.35305 C 1618.519236 1913.498095 1595.111004 1452.84552 1596.36874 1275.607294 C 1597.777992 1076.88688 1624.555393 621.080708 1596.36874 437.034712 C 1569.703754 262.932393 1513.216406 121.335994 1455.432222 59.324851 L 1432.431288 13.08773 C 1429.044198 6.278331 1421.786147 2.306725 1414.223438 3.100068 C 1387.35806 5.921571 1318.5752 17.481258 1211.750705 64.844048 C 1119.983203 105.529392 1058.823333 151.083944 1040.636662 165.432553 C 1037.114348 168.213329 1034.763424 172.193081 1033.996075 176.615932 Z M 1033.996075 176.615932 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1015.710023 246.77066 C 1089.072542 195.056696 1161.607431 153.046941 1226.055011 125.059986 C 1300.600324 92.687648 1356.20302 78.896171 1455.432222 59.324851 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1017.217026 232.197243 C 1090.581174 180.48328 1160.918283 140.936637 1225.365863 112.949682 C 1299.912805 80.575714 1353.405697 67.201273 1452.63327 47.629953 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1096.592893 2051.767989 L 1454.120722 2051.767989 C 1465.686357 2051.767989 1475.063986 2042.391218 1475.063986 2030.823385 L 1475.063986 1986.813165 C 1499.006593 1624.838229 1519.676153 681.651777 1513.623704 482.976977 C 1507.830297 292.773199 1407.871218 246.77066 1277.41855 246.77066 L 1277.416921 246.77066 C 1146.964253 246.77066 1051.374667 315.23607 1031.345379 492.84246 C 1012.821465 657.118393 1040.268464 1656.495417 1075.649628 1986.813165 L 1075.649628 2030.823385 C 1075.649628 2042.389589 1085.025629 2051.767989 1096.592893 2051.767989 Z M 1096.592893 2051.767989 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1075.981984 1997.335153 L 1474.123942 1997.335153 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1075.649628 1986.813165 L 1475.063986 1986.813165 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1251.911919 2071.342567 L 1251.911919 2051.767989 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.38858;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1258.777334 246.77066 L 1258.777334 112.182403 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 844.341825 2016.869005 L 1075.649628 2016.869005 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1475.063986 2016.869005 L 1622.585699 2016.869005 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 845.143388 2005.956047 L 1075.30424 2005.956047 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.59714;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:7.98568,1.59714;stroke-miterlimit:4;' d='M 1475.492464 2005.956047 L 1622.230535 2005.956047 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4.35744;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:21.78719,10.89359;stroke-miterlimit:4;' d='M 1118.130812 561.014643 L 1431.865958 561.014643 L 1431.865958 1737.522377 L 1118.130812 1737.522377 Z M 1118.130812 561.014643 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                    case "right-sleeve":
                        backImg = "url(\"data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' version='1.1' width='6150' height='4978' viewBox='0 0 6150 4978'%3E%3Cg%3E%3Cpath style='fill-rule:nonzero;fill:" + encodeURIComponent(color) + ";fill-opacity:1;stroke-width:6.95946;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1533.617149 176.615932 C 1538.102315 202.473728 1551.903201 246.77066 1551.903201 246.77066 C 1551.903201 246.77066 1664.653068 420.12199 1692.83972 608.97692 C 1721.026372 797.83348 1707.813624 944.030296 1705.524609 1317.8891 C 1703.453906 1655.982269 1721.014968 1936.967714 1725.591368 2046.266711 C 1726.164844 2059.947412 1715.228077 2071.342567 1701.534718 2071.342567 L 968.06593 2071.342567 C 954.411671 2071.342567 943.496084 2059.996284 944.017426 2046.35305 C 949.093988 1913.498095 972.500591 1452.84552 971.244484 1275.607294 C 969.835232 1076.88688 943.056202 621.080708 971.244484 437.034712 C 997.90947 262.932393 1054.396818 121.335994 1112.181002 59.324851 L 1135.180307 13.08773 C 1138.567397 6.278331 1145.827077 2.306725 1153.389787 3.100068 C 1180.255164 5.921571 1249.038024 17.481258 1355.862519 64.844048 C 1447.630021 105.529392 1508.789891 151.083944 1526.974933 165.432553 C 1530.498876 168.213329 1532.8498 172.193081 1533.617149 176.615932 Z M 1533.617149 176.615932 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.95946;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1551.903201 246.77066 C 1478.540682 195.056696 1406.005793 153.046941 1341.558213 125.059986 C 1267.011271 92.687648 1211.408575 78.896171 1112.181002 59.324851 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1550.394569 232.197243 C 1477.03205 180.48328 1406.693312 140.936637 1342.247361 112.949682 C 1267.700419 80.575714 1214.207527 67.201273 1114.978325 47.629953 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.95946;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1471.020332 2051.767989 L 1113.492502 2051.767989 C 1101.926867 2051.767989 1092.549238 2042.391218 1092.549238 2030.823385 L 1092.549238 1986.813165 C 1068.605002 1624.838229 1047.937071 681.651777 1053.987891 482.976977 C 1059.782927 292.773199 1159.742006 246.77066 1290.194674 246.77066 C 1420.648971 246.77066 1516.238558 315.23607 1536.267845 492.84246 C 1554.791759 657.118393 1527.34476 1656.495417 1491.963596 1986.813165 L 1491.963596 2030.823385 C 1491.963596 2042.389589 1482.587595 2051.767989 1471.020332 2051.767989 Z M 1471.020332 2051.767989 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1490.210585 1997.335153 L 1093.489282 1997.335153 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1491.963596 1986.813165 L 1092.549238 1986.813165 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.95946;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1315.701305 2071.342567 L 1315.701305 2051.767989 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:6.95946;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-miterlimit:4;' d='M 1308.83589 246.77066 L 1308.83589 112.182403 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1723.271399 2016.869005 L 1490.207327 2016.869005 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1095.022351 2016.869005 L 945.025896 2016.869005 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1722.469836 2005.956047 L 1490.210585 2005.956047 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:1.73986;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:8.69928,1.73986;stroke-miterlimit:4;' d='M 1093.489282 2005.956047 L 945.382689 2005.956047 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3Cpath style='fill:none;stroke-width:4.35744;stroke-linecap:butt;stroke-linejoin:miter;stroke:rgb(0%25,0%25,0%25);stroke-opacity:1;stroke-dasharray:21.78719,10.89359;stroke-miterlimit:4;' d='M 1135.745636 561.014643 L 1449.482412 561.014643 L 1449.482412 1737.522377 L 1135.745636 1737.522377 Z M 1135.745636 561.014643 ' transform='matrix(2.397661,0,0,2.397881,0,0)'/%3E%3C/g%3E%3C/svg%3E%0A\")";
                        break;
                }
                break;
        }

        return backImg;
    },

    /**
     * Skateboard clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     */
    _drawSkateboardShape (ctx, stage) {
        const width = Math.floor(stage.size.width);
        const height = Math.floor(stage.size.height);
        const cx1 = 0.75, cy1 = 1 / 4;
        const cx2 = 2.5, cy2 = 2;
        const cx3 = -4.5, cy3 = 1 / 5.9;

        // Draw board ellipse clip path
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();
        /*draw top-left arc*/
        ctx.moveTo(cx1, height * cy1);
        ctx.bezierCurveTo(cx2, height * cy3, cx3, cy2, width / 2,  0);
        /*draw top-right arc*/
        ctx.bezierCurveTo(width - cx3, cy2, width - cx2, height * cy3, width, height * cy1);
        /*right border*/
        ctx.lineTo(width - cx1, height * (1 - cy1));
        /*bottom-right arc*/
        ctx.bezierCurveTo(width - cx2, height * (1 - cy3), width - cx3, height - cy2, width / 2, height);
        /*bottom-left arc*/
        ctx.bezierCurveTo(cx3, height - cy2, cx2, height * (1 - cy3), cx1, height * (1 - cy1));
        /*left border*/
        ctx.lineTo(cx1, height * cy1);
        ctx.stroke();
    },

    /**
     * Cruiser clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawCruiserShape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw cruiser ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(630.5 * zoom.x,-0.5 * zoom.y);
        ctx.bezierCurveTo(647.5 * zoom.x,-0.5 * zoom.y,664.5 * zoom.x,-0.5 * zoom.y,681.5 * zoom.x,-0.5 * zoom.y,);
        ctx.bezierCurveTo(742.181 * zoom.x,6.50876 * zoom.y,797.181 * zoom.x,28.0088 * zoom.y,846.5 * zoom.x,64 * zoom.y,);
        ctx.bezierCurveTo(891.48 * zoom.x,97.3097 * zoom.y,931.647 * zoom.x,135.81 * zoom.y,967 * zoom.x,179.5 * zoom.y,);
        ctx.bezierCurveTo(1069.08 * zoom.x,306.635 * zoom.y,1143.75 * zoom.x,448.968 * zoom.y,1191 * zoom.x,606.5 * zoom.y,);
        ctx.bezierCurveTo(1212.79 * zoom.x,681.805 * zoom.y,1230.13 * zoom.x,758.138 * zoom.y,1243 * zoom.x,835.5 * zoom.y,);
        ctx.bezierCurveTo(1278.32 * zoom.x,1042.39 * zoom.y,1299.66 * zoom.x,1250.72 * zoom.y,1307 * zoom.x,1460.5 * zoom.y,);
        ctx.bezierCurveTo(1309.24 * zoom.x,1521.32 * zoom.y,1311.07 * zoom.x,1581.98 * zoom.y,1312.5 * zoom.x,1642.5 * zoom.y,);
        ctx.bezierCurveTo(1312.5 * zoom.x,1756.17 * zoom.y,1312.5 * zoom.x,1869.83 * zoom.y,1312.5 * zoom.x,1983.5 * zoom.y,);
        ctx.bezierCurveTo(1306.68 * zoom.x,2511.57 * zoom.y,1278.18 * zoom.x,3038.57 * zoom.y,1227 * zoom.x,3564.5 * zoom.y,);
        ctx.bezierCurveTo(1219.57 * zoom.x,3646.72 * zoom.y,1210.24 * zoom.x,3728.72 * zoom.y,1199 * zoom.x,3810.5 * zoom.y,);
        ctx.bezierCurveTo(1191.85 * zoom.x,3866.25 * zoom.y,1179.85 * zoom.x,3920.92 * zoom.y,1163 * zoom.x,3974.5 * zoom.y,);
        ctx.bezierCurveTo(1146.66 * zoom.x,4020.56 * zoom.y,1122.66 * zoom.x,4061.89 * zoom.y,1091 * zoom.x,4098.5 * zoom.y,);
        ctx.bezierCurveTo(1033.61 * zoom.x,4158.28 * zoom.y,963.442 * zoom.x,4189.94 * zoom.y,880.5 * zoom.x,4193.5 * zoom.y,);
        ctx.bezierCurveTo(730.833 * zoom.x,4193.5 * zoom.y,581.167 * zoom.x,4193.5 * zoom.y,431.5 * zoom.x,4193.5 * zoom.y,);
        ctx.bezierCurveTo(330.01 * zoom.x,4188.18 * zoom.y,250.177 * zoom.x,4144.18 * zoom.y,192 * zoom.x,4061.5 * zoom.y,);
        ctx.bezierCurveTo(156.511 * zoom.x,4004.71 * zoom.y,133.844 * zoom.x,3943.05 * zoom.y,124 * zoom.x,3876.5 * zoom.y,);
        ctx.bezierCurveTo(116.475 * zoom.x,3835.02 * zoom.y,110.142 * zoom.x,3793.35 * zoom.y,105 * zoom.x,3751.5 * zoom.y,);
        ctx.bezierCurveTo(58.5575 * zoom.x,3329.97 * zoom.y,27.5575 * zoom.x,2907.3 * zoom.y,12 * zoom.x,2483.5 * zoom.y,);
        ctx.bezierCurveTo(5.96374 * zoom.x,2316.72 * zoom.y,1.79708 * zoom.x,2150.05 * zoom.y,-0.5 * zoom.x,1983.5 * zoom.y,);
        ctx.bezierCurveTo(-0.5 * zoom.x,1869.83 * zoom.y,-0.5 * zoom.x,1756.17 * zoom.y,-0.5 * zoom.x,1642.5 * zoom.y,);
        ctx.bezierCurveTo(1.92382 * zoom.x,1475.29 * zoom.y,11.0905 * zoom.x,1308.29 * zoom.y,27 * zoom.x,1141.5 * zoom.y,);
        ctx.bezierCurveTo(41.2288 * zoom.x,996.231 * zoom.y,63.5621 * zoom.x,852.231 * zoom.y,94 * zoom.x,709.5 * zoom.y,);
        ctx.bezierCurveTo(119.577 * zoom.x,591.425 * zoom.y,160.577 * zoom.x,479.092 * zoom.y,217 * zoom.x,372.5 * zoom.y,);
        ctx.bezierCurveTo(254.453 * zoom.x,304.561 * zoom.y,297.12 * zoom.x,240.227 * zoom.y,345 * zoom.x,179.5 * zoom.y,);
        ctx.bezierCurveTo(380.353 * zoom.x,135.81 * zoom.y,420.52 * zoom.x,97.3097 * zoom.y,465.5 * zoom.x,64 * zoom.y,);
        ctx.bezierCurveTo(514.819 * zoom.x,28.0088 * zoom.y,569.819 * zoom.x,6.50876 * zoom.y,630.5 * zoom.x,-0.5 * zoom.y,);
        ctx.bezierCurveTo(630.5 * zoom.x,-0.5 * zoom.y,630.5 * zoom.x,-0.5 * zoom.y,630.5 * zoom.x,-0.5 * zoom.y,);

        ctx.stroke();
    },

    /**
     * 7" Mini Deck clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawMiniDeckShape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw 7" Mini Deck ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(566.078125 * zoom.x, 4244 * zoom.y);
        ctx.bezierCurveTo(456.417969 * zoom.x, 4244 * zoom.y, 360.050781 * zoom.x, 4215.421875 * zoom.y, 279.660156 * zoom.x, 4159.066406 * zoom.y);
        ctx.bezierCurveTo(199.703125 * zoom.x, 4103.007812 * zoom.y, 137.128906 * zoom.x, 4020.496094 * zoom.y, 93.683594 * zoom.x, 3913.816406 * zoom.y);
        ctx.bezierCurveTo(16.90625 * zoom.x, 3725.300781 * zoom.y, 14.03125 * zoom.x, 3474.269531 * zoom.y, 11.253906 * zoom.x, 3231.503906 * zoom.y);
        ctx.bezierCurveTo(11.253906 * zoom.x, 3231.503906 * zoom.y, 11.195312 * zoom.x, 3226.378906 * zoom.y, 11.167969 * zoom.x, 3224.171875 * zoom.y);
        ctx.bezierCurveTo(11.167969 * zoom.x, 3224.171875 * zoom.y, 10.578125 * zoom.x, 3188.851562 * zoom.y, 10.578125 * zoom.x, 3188.851562 * zoom.y);
        ctx.bezierCurveTo(6.035156 * zoom.x, 2816.703125 * zoom.y, 3.53125 * zoom.x, 2458.660156 * zoom.y, 3.132812 * zoom.x, 2124.65625 * zoom.y);
        ctx.bezierCurveTo(3.132812 * zoom.x, 2124.65625 * zoom.y, 3.128906 * zoom.x, 2122.8125 * zoom.y, 3.128906 * zoom.x, 2122.8125 * zoom.y);
        ctx.bezierCurveTo(3.460938 * zoom.x, 1841.914062 * zoom.y, 5.285156 * zoom.x, 1543.367188 * zoom.y, 8.550781 * zoom.x, 1235.375 * zoom.y);
        ctx.bezierCurveTo(8.550781 * zoom.x, 1235.375 * zoom.y, 8.550781 * zoom.x, 1217.261719 * zoom.y, 8.550781 * zoom.x, 1217.261719 * zoom.y);
        ctx.bezierCurveTo(8.5 * zoom.x, 950.691406 * zoom.y, 8.425781 * zoom.x, 547.851562 * zoom.y, 88.542969 * zoom.x, 348.414062 * zoom.y);
        ctx.bezierCurveTo(135.613281 * zoom.x, 231.230469 * zoom.y, 196.71875 * zoom.x, 146.574219 * zoom.y, 275.339844 * zoom.x, 89.609375 * zoom.y);
        ctx.bezierCurveTo(354.691406 * zoom.x, 32.117188 * zoom.y, 449.765625 * zoom.x, 4.167969 * zoom.y, 566 * zoom.x, 4.167969 * zoom.y);
        ctx.bezierCurveTo(682.234375 * zoom.x, 4.167969 * zoom.y, 777.308594 * zoom.x, 32.117188 * zoom.y, 856.660156 * zoom.x, 89.609375 * zoom.y);
        ctx.bezierCurveTo(935.285156 * zoom.x, 146.574219 * zoom.y, 996.386719 * zoom.x, 231.230469 * zoom.y, 1043.460938 * zoom.x, 348.414062 * zoom.y);
        ctx.bezierCurveTo(1123.574219 * zoom.x, 547.855469 * zoom.y, 1123.503906 * zoom.x, 950.6875 * zoom.y, 1123.453125 * zoom.x, 1217.25 * zoom.y);
        ctx.bezierCurveTo(1123.453125 * zoom.x, 1217.25 * zoom.y, 1123.453125 * zoom.x, 1235.375 * zoom.y, 1123.453125 * zoom.x, 1235.375 * zoom.y);
        ctx.bezierCurveTo(1126.714844 * zoom.x, 1543.847656 * zoom.y, 1128.539062 * zoom.x, 1842.375 * zoom.y, 1128.871094 * zoom.x, 2122.644531 * zoom.y);
        ctx.bezierCurveTo(1128.871094 * zoom.x, 2122.644531 * zoom.y, 1128.871094 * zoom.x, 2123.625 * zoom.y, 1128.871094 * zoom.x, 2123.625 * zoom.y);
        ctx.bezierCurveTo(1128.480469 * zoom.x, 2454.050781 * zoom.y, 1126.027344 * zoom.x, 2807.980469 * zoom.y, 1121.582031 * zoom.x, 3175.632812 * zoom.y);
        ctx.bezierCurveTo(1121.335938 * zoom.x, 3194.039062 * zoom.y, 1121.121094 * zoom.x, 3212.507812 * zoom.y, 1120.910156 * zoom.x, 3231.097656 * zoom.y);
        ctx.bezierCurveTo(1120.910156 * zoom.x, 3231.097656 * zoom.y, 1120.90625 * zoom.x, 3231.476562 * zoom.y, 1120.90625 * zoom.x, 3231.476562 * zoom.y);
        ctx.bezierCurveTo(1118.128906 * zoom.x, 3474.25 * zoom.y, 1115.253906 * zoom.x, 3725.289062 * zoom.y, 1038.476562 * zoom.x, 3913.816406 * zoom.y);
        ctx.bezierCurveTo(995.027344 * zoom.x, 4020.496094 * zoom.y, 932.457031 * zoom.x, 4103.007812 * zoom.y, 852.496094 * zoom.x, 4159.066406 * zoom.y);
        ctx.bezierCurveTo(772.105469 * zoom.x, 4215.421875 * zoom.y, 675.742188 * zoom.x, 4244 * zoom.y, 566.078125 * zoom.x, 4244 * zoom.y);
        ctx.bezierCurveTo(566.078125 * zoom.x, 4244 * zoom.y, 566.078125 * zoom.x, 4244 * zoom.y, 566.078125 * zoom.x, 4244 * zoom.y);
        ctx.moveTo(566.078125 * zoom.x, 4244 * zoom.y);

        ctx.stroke();
    },

    /**
     * Pintail clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawPintailShape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw Pintail ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(215.640625 * zoom.x, 778.992188 * zoom.y);
        ctx.bezierCurveTo(215.640625 * zoom.x, 778.992188 * zoom.y, 138.558594 * zoom.x, 778.992188 * zoom.y, 138.558594 * zoom.x, 778.992188 * zoom.y);
        ctx.bezierCurveTo(132.671875 * zoom.x, 803.902344 * zoom.y, 126.980469 * zoom.x, 829.269531 * zoom.y, 121.515625 * zoom.x, 855.167969 * zoom.y);
        ctx.bezierCurveTo(60.886719 * zoom.x, 1142.617188 * zoom.y, 25.894531 * zoom.x, 1421.058594 * zoom.y, 11.390625 * zoom.x, 1731.4375 * zoom.y);
        ctx.bezierCurveTo(-4.960938 * zoom.x, 2081.414062 * zoom.y, 4.328125 * zoom.x, 2492.375 * zoom.y, 39.789062 * zoom.x, 2987.800781 * zoom.y);
        ctx.bezierCurveTo(76.015625 * zoom.x, 3493.925781 * zoom.y, 118.257812 * zoom.x, 3890.996094 * zoom.y, 176.757812 * zoom.x, 4275.265625 * zoom.y);
        ctx.bezierCurveTo(188.875 * zoom.x, 4354.863281 * zoom.y, 201.734375 * zoom.x, 4434.0625 * zoom.y, 215.34375 * zoom.x, 4513.570312 * zoom.y);
        ctx.bezierCurveTo(215.34375 * zoom.x, 4513.570312 * zoom.y, 1302.238281 * zoom.x, 4513.570312 * zoom.y, 1302.238281 * zoom.x, 4513.570312 * zoom.y);
        ctx.bezierCurveTo(1315.847656 * zoom.x, 4434.0625 * zoom.y, 1328.710938 * zoom.x, 4354.863281 * zoom.y, 1340.828125 * zoom.x, 4275.265625 * zoom.y);
        ctx.bezierCurveTo(1399.324219 * zoom.x, 3890.996094 * zoom.y, 1441.566406 * zoom.x, 3493.925781 * zoom.y, 1477.792969 * zoom.x, 2987.800781 * zoom.y);
        ctx.bezierCurveTo(1513.257812 * zoom.x, 2492.375 * zoom.y, 1522.546875 * zoom.x, 2081.414062 * zoom.y, 1506.191406 * zoom.x, 1731.4375 * zoom.y);
        ctx.bezierCurveTo(1491.691406 * zoom.x, 1421.058594 * zoom.y, 1456.699219 * zoom.x, 1142.617188 * zoom.y, 1396.066406 * zoom.x, 855.167969 * zoom.y);
        ctx.bezierCurveTo(1390.605469 * zoom.x, 829.269531 * zoom.y, 1384.910156 * zoom.x, 803.902344 * zoom.y, 1379.023438 * zoom.x, 778.992188 * zoom.y);
        ctx.bezierCurveTo(1379.023438 * zoom.x, 778.992188 * zoom.y, 215.640625 * zoom.x, 778.992188 * zoom.y, 215.640625 * zoom.x, 778.992188 * zoom.y);
        ctx.moveTo(215.640625 * zoom.x, 778.992188 * zoom.y);

        ctx.stroke();
    },

    /**
     * Drop Through clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawDropThroughShape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw Drop Through ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(437.53125 * zoom.x, 929.953125 * zoom.y);
        ctx.bezierCurveTo(437.53125 * zoom.x, 929.953125 * zoom.y, 359.359375 * zoom.x, 929.953125 * zoom.y, 359.359375 * zoom.x, 929.953125 * zoom.y);
        ctx.bezierCurveTo(333.429688 * zoom.x, 1007.542969 * zoom.y, 285.699219 * zoom.x, 1055.371094 * zoom.y, 229.296875 * zoom.x, 1111.875 * zoom.y);
        ctx.bezierCurveTo(186.675781 * zoom.x, 1154.574219 * zoom.y, 138.371094 * zoom.x, 1202.96875 * zoom.y, 98.707031 * zoom.x, 1267.925781 * zoom.y);
        ctx.bezierCurveTo(53.355469 * zoom.x, 1342.203125 * zoom.y, 25.933594 * zoom.x, 1427.324219 * zoom.y, 14.871094 * zoom.x, 1528.148438 * zoom.y);
        ctx.bezierCurveTo(0.90625 * zoom.x, 1655.484375 * zoom.y, 2.367188 * zoom.x, 2149.894531 * zoom.y, 10.011719 * zoom.x, 2583.398438 * zoom.y);
        ctx.bezierCurveTo(20 * zoom.x, 3149.792969 * zoom.y, 39.835938 * zoom.x, 3654.292969 * zoom.y, 63.070312 * zoom.x, 3932.941406 * zoom.y);
        ctx.bezierCurveTo(69.933594 * zoom.x, 4015.261719 * zoom.y, 77.65625 * zoom.x, 4123.554688 * zoom.y, 85.828125 * zoom.x, 4238.207031 * zoom.y);
        ctx.bezierCurveTo(101.128906 * zoom.x, 4452.765625 * zoom.y, 116.949219 * zoom.x, 4674.632812 * zoom.y, 131.34375 * zoom.x, 4789.519531 * zoom.y);
        ctx.bezierCurveTo(151.082031 * zoom.x, 4947.042969 * zoom.y, 200.703125 * zoom.x, 5030.21875 * zoom.y, 263.523438 * zoom.x, 5122.59375 * zoom.y);
        ctx.bezierCurveTo(278.316406 * zoom.x, 5144.339844 * zoom.y, 293.894531 * zoom.x, 5164.003906 * zoom.y, 308.964844 * zoom.x, 5183.015625 * zoom.y);
        ctx.bezierCurveTo(330.085938 * zoom.x, 5209.667969 * zoom.y, 349.910156 * zoom.x, 5234.710938 * zoom.y, 366.273438 * zoom.x, 5263.71875 * zoom.y);
        ctx.bezierCurveTo(366.273438 * zoom.x, 5263.71875 * zoom.y, 1208.726562 * zoom.x, 5263.71875 * zoom.y, 1208.726562 * zoom.x, 5263.71875 * zoom.y);
        ctx.bezierCurveTo(1225.089844 * zoom.x, 5234.710938 * zoom.y, 1244.917969 * zoom.x, 5209.667969 * zoom.y, 1266.039062 * zoom.x, 5183.015625 * zoom.y);
        ctx.bezierCurveTo(1281.105469 * zoom.x, 5164.003906 * zoom.y, 1296.6875 * zoom.x, 5144.339844 * zoom.y, 1311.476562 * zoom.x, 5122.59375 * zoom.y);
        ctx.bezierCurveTo(1374.296875 * zoom.x, 5030.214844 * zoom.y, 1423.917969 * zoom.x, 4947.035156 * zoom.y, 1443.65625 * zoom.x, 4789.519531 * zoom.y);
        ctx.bezierCurveTo(1458.050781 * zoom.x, 4674.628906 * zoom.y, 1473.875 * zoom.x, 4452.742188 * zoom.y, 1489.171875 * zoom.x, 4238.167969 * zoom.y);
        ctx.bezierCurveTo(1497.347656 * zoom.x, 4123.53125 * zoom.y, 1505.066406 * zoom.x, 4015.25 * zoom.y, 1511.929688 * zoom.x, 3932.941406 * zoom.y);
        ctx.bezierCurveTo(1535.164062 * zoom.x, 3654.292969 * zoom.y, 1555 * zoom.x, 3149.792969 * zoom.y, 1564.988281 * zoom.x, 2583.398438 * zoom.y);
        ctx.bezierCurveTo(1572.632812 * zoom.x, 2149.894531 * zoom.y, 1574.09375 * zoom.x, 1655.484375 * zoom.y, 1560.128906 * zoom.x, 1528.148438 * zoom.y);
        ctx.bezierCurveTo(1549.066406 * zoom.x, 1427.324219 * zoom.y, 1521.644531 * zoom.x, 1342.203125 * zoom.y, 1476.292969 * zoom.x, 1267.925781 * zoom.y);
        ctx.bezierCurveTo(1436.628906 * zoom.x, 1202.96875 * zoom.y, 1388.324219 * zoom.x, 1154.574219 * zoom.y, 1345.703125 * zoom.x, 1111.875 * zoom.y);
        ctx.bezierCurveTo(1289.300781 * zoom.x, 1055.371094 * zoom.y, 1241.570312 * zoom.x, 1007.542969 * zoom.y, 1215.640625 * zoom.x, 929.953125 * zoom.y);
        ctx.bezierCurveTo(1215.640625 * zoom.x, 929.953125 * zoom.y, 437.53125 * zoom.x, 929.953125 * zoom.y, 437.53125 * zoom.x, 929.953125 * zoom.y);
        ctx.moveTo(437.53125 * zoom.x, 929.953125 * zoom.y);

        ctx.stroke();
    },

    /**
     * SHP1 Shape clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawSHP1Shape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw SHP1 Shape ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(690.792 * zoom.x, 4.91 * zoom.y);
        ctx.bezierCurveTo(621.501 * zoom.x, 10.181000000000001 * zoom.y, 564.263 * zoom.x, 25.857 * zoom.y, 504.045 * zoom.x, 56.056 * zoom.y);
        ctx.bezierCurveTo(296.485 * zoom.x, 160.148 * zoom.y, 154.974 * zoom.x, 412.767 * zoom.y, 81.82400000000001 * zoom.x, 809.7850000000001 * zoom.y);
        ctx.bezierCurveTo(46.923 * zoom.x, 999.209 * zoom.y, 16.165 * zoom.x, 1331.53 * zoom.y, 4.423 * zoom.x, 1646.06 * zoom.y);
        ctx.bezierCurveTo(0.41 * zoom.x, 1753.549 * zoom.y, 0.398 * zoom.x, 2254.333 * zoom.y, 4.404 * zoom.x, 2419.173 * zoom.y);
        ctx.bezierCurveTo(15.344 * zoom.x, 2869.2999999999997 * zoom.y, 29.041 * zoom.x, 3316.466 * zoom.y, 42.632000000000005 * zoom.x, 3667.1099999999997 * zoom.y);
        ctx.bezierCurveTo(44.63 * zoom.x, 3718.671 * zoom.y, 47.906000000000006 * zoom.x, 3804.6879999999996 * zoom.y, 49.912000000000006 * zoom.x, 3858.258 * zoom.y);
        ctx.bezierCurveTo(51.91700000000001 * zoom.x, 3911.8269999999998 * zoom.y, 54.690000000000005 * zoom.x, 3975.381 * zoom.y, 56.07300000000001 * zoom.x, 3999.488 * zoom.y);
        ctx.bezierCurveTo(71.587 * zoom.x, 4269.851 * zoom.y, 107.89200000000001 * zoom.x, 4446.84 * zoom.y, 175.699 * zoom.x, 4582.67 * zoom.y);
        ctx.bezierCurveTo(269.867 * zoom.x, 4771.304 * zoom.y, 386.906 * zoom.x, 4845.697 * zoom.y, 624.577 * zoom.x, 4867.987 * zoom.y);
        ctx.bezierCurveTo(665.423 * zoom.x, 4871.817 * zoom.y, 795.577 * zoom.x, 4871.817 * zoom.y, 836.423 * zoom.x, 4867.987 * zoom.y);
        ctx.bezierCurveTo(910.727 * zoom.x, 4861.018 * zoom.y, 963.28 * zoom.x, 4850.874 * zoom.y, 1015.957 * zoom.x, 4833.332 * zoom.y);
        ctx.bezierCurveTo(1137.574 * zoom.x, 4792.8330000000005 * zoom.y, 1214.731 * zoom.x, 4721.827 * zoom.y, 1283.041 * zoom.x, 4587.54 * zoom.y);
        ctx.bezierCurveTo(1360.6709999999998 * zoom.x, 4434.933 * zoom.y, 1396.838 * zoom.x, 4235.942 * zoom.y, 1409.836 * zoom.x, 3889.912 * zoom.y);
        ctx.bezierCurveTo(1411.8445354691034 * zoom.x, 3836.747035210027 * zoom.y, 1413.878536169127 * zoom.x, 3783.583016323182 * zoom.y, 1415.938 * zoom.x, 3730.4199999999996 * zoom.y);
        ctx.bezierCurveTo(1431.796 * zoom.x, 3321.1519999999996 * zoom.y, 1446.951 * zoom.x, 2831.0679999999998 * zoom.y, 1456.1870000000001 * zoom.x, 2428.9119999999994 * zoom.y);
        ctx.bezierCurveTo(1462.717 * zoom.x, 2144.5579999999995 * zoom.y, 1461.5500000000002 * zoom.x, 1751.3659999999993 * zoom.y, 1453.6490000000001 * zoom.x, 1573.6219999999994 * zoom.y);
        ctx.bezierCurveTo(1441.238 * zoom.x, 1294.4339999999993 * zoom.y, 1412.0120000000002 * zoom.x, 992.6779999999994 * zoom.y, 1380.3980000000001 * zoom.x, 817.3159999999993 * zoom.y);
        ctx.bezierCurveTo(1332.382 * zoom.x, 550.9649999999993 * zoom.y, 1253.701 * zoom.x, 349.23199999999935 * zoom.y, 1144.152 * zoom.x, 211.59599999999932 * zoom.y);
        ctx.bezierCurveTo(1050.605 * zoom.x, 94.065 * zoom.y, 929.452 * zoom.x, 23.02 * zoom.y, 796.245 * zoom.x, 7.583 * zoom.y);
        ctx.bezierCurveTo(763.956 * zoom.x, 3.841 * zoom.y, 719.621 * zoom.x, 2.7170000000000005 * zoom.y, 690.792 * zoom.x, 4.91 * zoom.y);
        ctx.moveTo(690.792 * zoom.x, 4.91 * zoom.y);

        ctx.stroke();
    },

    /**
     * EGG1 Shape clip function
     * created using https://itchylabs.com/tools/path-to-bezier/
     * @param {CanvasRenderingContext2D} ctx
     * @param {BaseStageWrapper} stage
     * @param {Object} sizeOrig
     */
    _drawEgg1Shape (ctx, stage, sizeOrig) {
        const zoom = {
            x: Math.floor(stage.size.width) / sizeOrig.width,
            y: Math.floor(stage.size.height) / sizeOrig.height
        }

        // Draw EGG1 Shape ellipse clip path (using https://itchylabs.com/tools/path-to-bezier/)
        ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
        ctx.beginPath();

        ctx.moveTo(677.35 * zoom.x, 2.697 * zoom.y);
        ctx.bezierCurveTo(584.288 * zoom.x, 7.073 * zoom.y, 489.389 * zoom.x, 37.42 * zoom.y, 412.352 * zoom.x, 87.439 * zoom.y);
        ctx.bezierCurveTo(349.847 * zoom.x, 128.021 * zoom.y, 287.396 * zoom.x, 190.98 * zoom.y, 240.668 * zoom.x, 260.517 * zoom.y);
        ctx.bezierCurveTo(145.75 * zoom.x, 401.767 * zoom.y, 83.531 * zoom.x, 601.039 * zoom.y, 55.975 * zoom.x, 852.035 * zoom.y);
        ctx.bezierCurveTo(17.006 * zoom.x, 1207.003 * zoom.y, -7.885 * zoom.x, 2140.665 * zoom.y, 2.372 * zoom.x, 2862.695 * zoom.y);
        ctx.bezierCurveTo(11.564 * zoom.x, 3509.763 * zoom.y, 33.87 * zoom.x, 3998.108 * zoom.y, 64.412 * zoom.x, 4220.96 * zoom.y);
        ctx.bezierCurveTo(95.773 * zoom.x, 4449.795 * zoom.y, 152.188 * zoom.x, 4623.6 * zoom.y, 236.442 * zoom.x, 4750.957 * zoom.y);
        ctx.bezierCurveTo(262.51 * zoom.x, 4790.362 * zoom.y, 283.004 * zoom.x, 4815.581 * zoom.y, 314.772 * zoom.x, 4847.347 * zoom.y);
        ctx.bezierCurveTo(356.822 * zoom.x, 4889.395 * zoom.y, 397.369 * zoom.x, 4918.851 * zoom.y, 448.002 * zoom.x, 4944.133 * zoom.y);
        ctx.bezierCurveTo(603.401 * zoom.x, 5021.728 * zoom.y, 822.599 * zoom.x, 5021.728 * zoom.y, 977.998 * zoom.x, 4944.133 * zoom.y);
        ctx.bezierCurveTo(1007.3 * zoom.x, 4929.502 * zoom.y, 1042.724 * zoom.x, 4907.024 * zoom.y, 1068.05 * zoom.x, 4886.992 * zoom.y);
        ctx.bezierCurveTo(1089.474 * zoom.x, 4870.046 * zoom.y, 1133.091 * zoom.x, 4826.451 * zoom.y, 1151.841 * zoom.x, 4803.243 * zoom.y);
        ctx.bezierCurveTo(1255.416 * zoom.x, 4675.041 * zoom.y, 1324.518 * zoom.x, 4484.646 * zoom.y, 1360.531 * zoom.x, 4228.24 * zoom.y);
        ctx.bezierCurveTo(1389.168 * zoom.x, 4024.351 * zoom.y, 1408.239 * zoom.x, 3643.652 * zoom.y, 1421.732 * zoom.x, 3006.483 * zoom.y);
        ctx.bezierCurveTo(1425.603 * zoom.x, 2823.699 * zoom.y, 1425.604 * zoom.x, 2179.259 * zoom.y, 1421.734 * zoom.x, 1996.4 * zoom.y);
        ctx.bezierCurveTo(1407.621 * zoom.x, 1329.611 * zoom.y, 1388.212 * zoom.x, 957.393 * zoom.y, 1356.937 * zoom.x, 753.768 * zoom.y);
        ctx.bezierCurveTo(1332.982 * zoom.x, 597.798 * zoom.y, 1292.425 * zoom.x, 459.929 * zoom.y, 1239.31 * zoom.x, 353.908 * zoom.y);
        ctx.bezierCurveTo(1136.92 * zoom.x, 149.528 * zoom.y, 984.004 * zoom.x, 31.439 * zoom.y, 789.053 * zoom.x, 6.198 * zoom.y);
        ctx.bezierCurveTo(755.428 * zoom.x, 1.845 * zoom.y, 719.456 * zoom.x, 0.717 * zoom.y, 677.35 * zoom.x, 2.697 * zoom.y);
        ctx.moveTo(677.35 * zoom.x, 2.697 * zoom.y);

        ctx.stroke();
    },

    /**
     * Retrieve min and max zoom level based on product type.
     * @param {String} type
     * @return {{min: number, max: number}}
     */
    getMinMaxZoom: function (type) {
        const stageZoom = (app.enums.STAGE[type] || {}).ZOOM;
        return Object.assign(BaseData.getMinMaxZoom(), stageZoom);
    },

    /**
     * Get "Add Text" tool Font Family options.
     * @param {String} type
     * @return {Array}
     */
    getTextToolFontFamilies: function (type) {
        return BaseData.getTextToolFontFamilies.call(this, type);
    },

    /**
     * Get "Add Text" tool Font Size options.
     * @param {String} type
     * @return {Array}
     */
    getTextToolFontSizes: function (type) {
        return BaseData.getTextToolFontSizes.call(this, type);
    },
    
    /**
     * Get "Add Text" tool Color Palette.
     * @param {Object} controlsConfig
     * @return {Array|null}
     */
    getTextToolColorPalette: function (controlsConfig) {
        return BaseData.getTextToolColorPalette.call(this, controlsConfig);
    }
}
