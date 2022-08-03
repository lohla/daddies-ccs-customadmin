'use strict';
import { app } from "/{{%VERSION%}}/js/app";
import { BaseData } from '/{{%VERSION%}}/js/base/data';

export const PatchesData = {
    enums: BaseData.mergeDeep({
        TYPE: {
            PANTS_FRONT_BACK: 'PANTS-FRONT-BACK',
            PATCH: 'PATCH'
        },
        STAGE: {
            'PANTS-FRONT-BACK': {
                SIZE_ORIG: {
                    width: 2736,
                    height: 6150
                },
                SIZE_INIT: {
                    width: 285,
                    height: 6150 / (2736 / 285)
                },
                ZOOM: {
                    min: 0.5,
                    max: 4
                }
            },
            'PATCH': {
                SIZE_ORIG: {
                    width: 625,
                    height: 625
                },
                SIZE_INIT: {
                    width: 625,
                    height: 625
                },
                ZOOM: {
                    min: 0.6,
                    max: 4
                }
            }
        },
        STAGE_SHAPE_TYPE: {
            CIRCLE: 'circle',
            SQUARE: 'square',
            RECTANGLE: 'rectangle'
        },
        TOOL_TYPE: {
            CUSTOM_PATCH: 'customPatch',
            CUSTOM_EMBROIDERY: 'customEmbroidery',
            PATCHES_LIBRARY: 'patchesLibrary'
        }
    }, BaseData.enums),

    /**
     * Retrieve custom tool routes
     * @return {Object<string, string>}
     */
    getCustomToolRoutes () {
        let customToolRoutes = {};
        customToolRoutes[app.enums.TOOL_TYPE.CUSTOM_PATCH] = app.router.ROUTE_PATH.CUSTOM_PATCH;
        customToolRoutes[app.enums.TOOL_TYPE.PATCHES_LIBRARY] = app.router.ROUTE_PATH.PATCHES_LIBRARY;
        customToolRoutes[app.enums.TOOL_TYPE.CUSTOM_EMBROIDERY] = app.router.ROUTE_PATH.CUSTOM_EMBROIDERY;

        return customToolRoutes;
    },

    /**
     * Working area shape based on product type.
     * @param {String} type
     * @param {Object} size
     * @param {Array} ...args
     * @return {Object|Array}
     */
    getWorkingArea (type, size, ...args) {
        let obj = {
            x: 0,
            y: 0,
            width: size.width,
            height: size.height
        };
        const activeTab = args.length ? args.shift() : null;

        switch (type) {
            case this.enums.TYPE.PANTS_FRONT_BACK:
                const shapeOpts = {
                    type: 'Path',
                    strokeEnabled: true,
                    stroke: '#CCCCCC',
                    strokeWidth: 1.25,
                    dashEnabled: true,
                    dash: [5, 2]
                };
                switch (activeTab) {
                    case 'back':
                        obj.placements = [
                            {
                                name: 'back-left-1',
                                x: 0.077 * size.width - obj.x,
                                y: 0.28 * size.height - obj.y,
                                width: 0.342 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm94.1307,69.75954l-0.13281,0.02344c-2.36719,0.16016 -39.17975,1.27344 -68.88292,1.27344c-9.58595,0 -17.44534,-0.11328 -23.42582,-0.33984c0.875,-24.55862 1.79688,-47.56646 2.73829,-68.48836c5.00391,0.07422 11.40627,0.10938 19.08597,0.10938c17.11722,0 36.7149,-0.1875 46.87508,-0.29688c6.32423,-0.07031 12.50783,-0.14844 17.41409,-0.21875c4.83985,-0.07422 6.4336,-0.10547 7.04689,-0.13281l3.14454,0c-1.17969,22.55471 -2.42969,45.9649 -3.62501,68.07039l-0.23828,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-left-2',
                                x: 0.069 * size.width - obj.x,
                                y: 0.396 * size.height - obj.y,
                                width: 0.338 * size.width,
                                height: 0.112 * size.height,
                                shape: Object.assign({
                                    data: 'm92.63461,69.97439c-9.60548,0.51562 -38.15631,1.71094 -63.54307,1.71094c-11.12111,0 -20.32034,-0.22656 -27.40239,-0.67969c0.69141,-23.85159 1.42188,-46.82818 2.17579,-68.38289c6.0547,0.23047 13.98049,0.34375 23.62504,0.34375c27.3477,0 63.10557,-0.96484 68.94542,-1.27734c-1.39453,25.67581 -2.67188,48.62115 -3.80079,68.28523zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-left-3',
                                x: 0.059 * size.width - obj.x,
                                y: 0.597 * size.height - obj.y,
                                width: 0.319 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm88.51742,70.13844c-9.87892,0.8086 -30.53521,2.2461 -52.68368,2.2461c-13.00393,0 -24.4766,-0.50391 -34.14459,-1.5c0.44922,-22.99221 0.94141,-45.93364 1.46875,-68.28523c8.42579,0.70703 18.8594,1.06641 31.07427,1.06641c24.50785,0 48.58992,-1.40625 57.34384,-1.97657c-0.19531,3.89454 -0.39063,7.84376 -0.57813,11.77345c-0.86328,17.87892 -1.69922,36.93754 -2.48047,56.67584zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-left-4',
                                x: 0.055 * size.width - obj.x,
                                y: 0.7125 * size.height - obj.y,
                                width: 0.313 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm38.72437,72.61499c-13.51955,0 -25.96489,-0.64453 -37.03522,-1.92188c0.33984,-22.2969 0.73828,-45.23833 1.18359,-68.27742c9.76174,0.98438 21.26566,1.48047 34.25396,1.48047c21.84769,0 42.24616,-1.38281 52.46102,-2.20703c-0.85547,21.91409 -1.66016,44.92583 -2.39453,68.48836c-10.26174,1.00781 -28.3477,2.4375 -48.46883,2.4375zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-left-5',
                                x: 0.052 * size.width - obj.x,
                                y: 0.8285 * size.height - obj.y,
                                width: 0.308 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm2.54462,2.18522c11.14064,1.25781 23.61332,1.89453 37.12116,1.89453c19.88675,0 37.80084,-1.37891 48.29305,-2.39063c-0.69922,22.87893 -1.32813,45.89849 -1.86719,68.51961c-10.72267,1.24219 -26.55864,2.58985 -44.82429,2.58985c-13.83205,0 -27.13286,-0.77735 -39.57819,-2.31641c0.1875,-19.76565 0.48047,-43.25786 0.85547,-68.29695zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-right-1',
                                x: 0.58 * size.width - obj.x,
                                y: 0.28 * size.height - obj.y,
                                width: 0.342 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm5.55243,69.75954l0.13281,0.02344c2.3711,0.16016 39.18366,1.27344 68.88292,1.27344c9.58595,0 17.44534,-0.11328 23.42582,-0.33984c-0.875,-24.55862 -1.79688,-47.56646 -2.73829,-68.48836c-5.00391,0.07422 -11.40236,0.10938 -19.08597,0.10938c-17.11722,0 -36.7149,-0.1875 -46.87508,-0.29688c-6.32423,-0.07031 -12.50783,-0.14844 -17.41018,-0.21875c-4.83985,-0.07422 -6.43751,-0.10547 -7.05079,-0.13281l-3.14454,0c1.1836,22.55471 2.42969,45.9649 3.62891,68.07039l0.23438,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-right-2',
                                x: 0.594 * size.width - obj.x,
                                y: 0.396 * size.height - obj.y,
                                width: 0.338 * size.width,
                                height: 0.112 * size.height,
                                shape: Object.assign({
                                    data: 'm5.48994,69.97439c9.60939,0.51562 38.16022,1.71094 63.54698,1.71094c11.12111,0 20.31644,-0.22656 27.39848,-0.67969c-0.6875,-23.85159 -1.41797,-46.82818 -2.17579,-68.38289c-6.0547,0.23047 -13.98049,0.34375 -23.62504,0.34375c-27.3477,0 -63.10557,-0.96484 -68.94542,-1.27734c1.39844,25.67581 2.67188,48.62115 3.80079,68.28523zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-right-3',
                                x: 0.62 * size.width - obj.x,
                                y: 0.597 * size.height - obj.y,
                                width: 0.319 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm4.75165,70.13844c9.87892,0.8086 30.5313,2.2461 52.68368,2.2461c13.00393,0 24.4727,-0.50391 34.14068,-1.5c-0.44922,-22.99221 -0.94141,-45.93364 -1.46875,-68.28523c-8.42189,0.70703 -18.8555,1.06641 -31.07427,1.06641c-24.50785,0 -48.58602,-1.40625 -57.34384,-1.97657c0.19531,3.89454 0.39063,7.84376 0.58203,11.77345c0.85938,17.87892 1.69532,36.93754 2.48047,56.67584zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-right-4',
                                x: 0.63 * size.width - obj.x,
                                y: 0.7125 * size.height - obj.y,
                                width: 0.313 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm52.54861,72.61499c13.52346,0 25.96879,-0.64453 37.03912,-1.92188c-0.34375,-22.2969 -0.74219,-45.23833 -1.18359,-68.27742c-9.76564,0.98438 -21.26957,1.48047 -34.25396,1.48047c-21.8516,0 -42.25007,-1.38281 -52.46102,-2.20703c0.85156,21.91409 1.65625,44.92583 2.39063,68.48836c10.26174,1.00781 28.3477,2.4375 48.46883,2.4375zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'back-right-5',
                                x: 0.64 * size.width - obj.x,
                                y: 0.8285 * size.height - obj.y,
                                width: 0.308 * size.width,
                                height: 0.113 * size.height,
                                shape: Object.assign({
                                    data: 'm87.10726,2.18522c-11.14455,1.25781 -23.61332,1.89453 -37.12506,1.89453c-19.88284,0 -37.80084,-1.37891 -48.29305,-2.39063c0.70313,22.87893 1.32813,45.89849 1.86719,68.51961c10.72267,1.24219 26.55864,2.58985 44.8282,2.58985c13.82815,0 27.12895,-0.77735 39.57428,-2.31641c-0.18359,-19.76565 -0.47656,-43.25786 -0.85156,-68.29695zm0,0'
                                }, shapeOpts)
                            }
                        ];
                        break;
                    default:
                        obj.placements = [
                            {
                                name: 'front-right-1',
                                x: 0.086 * size.width - obj.x,
                                y: 0.165 * size.height - obj.y,
                                width: 0.3465 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm91.82211,69.75953l-0.24219,0l-0.07032,0.01172c-2.92969,0.10156 -41.7735,0.63672 -70.9923,0.63672c-7.56642,0 -13.88283,-0.03516 -18.82816,-0.10937c1.1875,-25.82034 2.43751,-48.87115 3.71876,-68.60945l93.32046,0c-0.4375,9.71095 -1.76953,36.09769 -3.43751,68.07039l-3.46876,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-right-2',
                                x: 0.075 * size.width - obj.x,
                                y: 0.28 * size.height - obj.y,
                                width: 0.342 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm94.1307,69.75954l-0.13281,0.02344c-2.3711,0.16016 -39.17975,1.27344 -68.88292,1.27344c-9.58595,0 -17.44534,-0.11328 -23.42582,-0.33984c0.875,-24.55862 1.79688,-47.56646 2.73829,-68.48836c5.00391,0.07422 11.40627,0.10938 19.08597,0.10938c17.11722,0 36.71491,-0.1875 46.87508,-0.29688c6.32423,-0.07031 12.50783,-0.14844 17.41409,-0.21875c4.83985,-0.07422 6.4336,-0.10547 7.04689,-0.13281l3.14454,0c-1.17969,22.55471 -2.42969,45.9649 -3.62501,68.07039l-0.23828,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-right-3',
                                x: 0.065 * size.width - obj.x,
                                y: 0.395 * size.height - obj.y,
                                width: 0.338 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm92.63461,69.97439c-9.60548,0.51562 -38.16022,1.71094 -63.54307,1.71094c-11.12111,0 -20.32035,-0.22656 -27.40239,-0.67969c0.6875,-23.85159 1.42188,-46.82818 2.17578,-68.38289c6.0547,0.23047 13.98049,0.34375 23.62504,0.34375c27.3477,0 63.10557,-0.96484 68.94542,-1.27734c-1.39453,25.67581 -2.67188,48.62115 -3.80079,68.28523zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-right-4',
                                x: 0.057 * size.width - obj.x,
                                y: 0.596 * size.height - obj.y,
                                width: 0.32 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm88.51741,70.13844c-9.88283,0.8086 -30.53521,2.2461 -52.68368,2.2461c-13.00393,0 -24.4766,-0.50391 -34.14458,-1.5c0.44922,-22.99221 0.94141,-45.93364 1.46875,-68.28523c8.42579,0.70703 18.8555,1.06641 31.07427,1.06641c24.50785,0 48.58992,-1.40625 57.34384,-1.97657c-0.19531,3.89454 -0.39063,7.84376 -0.58203,11.77345c-0.85938,17.87892 -1.69532,36.93754 -2.47657,56.67584zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-right-5',
                                x: 0.052 * size.width - obj.x,
                                y: 0.712 * size.height - obj.y,
                                width: 0.315 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm38.72437,72.61499c-13.52346,0 -25.96489,-0.64453 -37.03522,-1.92188c0.33985,-22.2969 0.73828,-45.23833 1.1836,-68.27742c9.76173,0.98438 21.26566,1.48047 34.25396,1.48047c21.84769,0 42.24616,-1.38281 52.46102,-2.20703c-0.85547,21.91409 -1.66016,44.92583 -2.39454,68.48836c-10.26173,1.00781 -28.3477,2.4375 -48.46883,2.4375zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-right-6',
                                x: 0.05 * size.width - obj.x,
                                y: 0.8275 * size.height - obj.y,
                                width: 0.311 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm2.54462,2.18522c11.14064,1.25781 23.61332,1.89453 37.12116,1.89453c19.88284,0 37.80084,-1.37891 48.29305,-2.39063c-0.70313,22.87893 -1.32813,45.89849 -1.86719,68.51961c-10.72267,1.24219 -26.55864,2.58985 -44.8282,2.58985c-13.82815,0 -27.12895,-0.77735 -39.57428,-2.31641c0.18359,-19.76565 0.47656,-43.25786 0.85547,-68.29695zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-1',
                                x: 0.565 * size.width - obj.x,
                                y: 0.165 * size.height - obj.y,
                                width: 0.3465 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm8.59541,69.75953l0.24219,0l0.07031,0.01172c2.92969,0.10156 41.77351,0.63672 70.9923,0.63672c7.56642,0 13.88283,-0.03516 18.82816,-0.10937c-1.1875,-25.82034 -2.4375,-48.87115 -3.71876,-68.60945l-93.32046,0c0.4375,9.71095 1.76953,36.09769 3.43751,68.07039l3.46876,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-2',
                                x: 0.577 * size.width - obj.x,
                                y: 0.28 * size.height - obj.y,
                                width: 0.342 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm5.55243,69.75954l0.13281,0.02344c2.3711,0.16016 39.18366,1.27344 68.88292,1.27344c9.58595,0 17.44534,-0.11328 23.42582,-0.33984c-0.875,-24.55862 -1.79688,-47.56646 -2.73829,-68.48836c-5.00392,0.07422 -11.40236,0.10938 -19.08597,0.10938c-17.11722,0 -36.7149,-0.1875 -46.87508,-0.29688c-6.32423,-0.07031 -12.50783,-0.14844 -17.41409,-0.21875c-4.83985,-0.07422 -6.4336,-0.10547 -7.04689,-0.13281l-3.14454,0c1.1836,22.55471 2.42969,45.9649 3.62891,68.07039l0.23438,0zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-3',
                                x: 0.592 * size.width - obj.x,
                                y: 0.395 * size.height - obj.y,
                                width: 0.338 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm5.48994,69.97439c9.60548,0.51562 38.16022,1.71094 63.54307,1.71094c11.12111,0 20.32035,-0.22656 27.40239,-0.67969c-0.6875,-23.85159 -1.42188,-46.82818 -2.17578,-68.38289c-6.0547,0.23047 -13.98049,0.34375 -23.62504,0.34375c-27.3477,0 -63.10557,-0.96484 -68.94542,-1.27734c1.39453,25.67581 2.67188,48.62115 3.80079,68.28523zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-4',
                                x: 0.618 * size.width - obj.x,
                                y: 0.596 * size.height - obj.y,
                                width: 0.32 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm4.74774,70.13844c9.88283,0.8086 30.53521,2.2461 52.68758,2.2461c13.00002,0 24.4727,-0.50391 34.14068,-1.5c-0.44922,-22.99221 -0.94141,-45.93364 -1.46875,-68.28523c-8.42189,0.70703 -18.8555,1.06641 -31.07427,1.06641c-24.50785,0 -48.58992,-1.40625 -57.34384,-1.97657c0.19531,3.89454 0.39063,7.84376 0.58203,11.77345c0.85937,17.87892 1.69531,36.93754 2.47657,56.67584zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-5',
                                x: 0.63 * size.width - obj.x,
                                y: 0.712 * size.height - obj.y,
                                width: 0.315 * size.width,
                                height: 0.114 * size.height,
                                shape: Object.assign({
                                    data: 'm52.55251,72.61499c13.52346,0 25.96489,-0.64453 37.03522,-1.92188c-0.33984,-22.2969 -0.73828,-45.23833 -1.1836,-68.27742c-9.76173,0.98438 -21.26566,1.48047 -34.25396,1.48047c-21.84769,0 -42.24616,-1.38281 -52.46102,-2.20703c0.85547,21.91409 1.66016,44.92583 2.39454,68.48836c10.26173,1.00781 28.3477,2.4375 48.46883,2.4375zm0,0'
                                }, shapeOpts)
                            }, {
                                name: 'front-left-6',
                                x: 0.64 * size.width - obj.x,
                                y: 0.8275 * size.height - obj.y,
                                width: 0.311 * size.width,
                                height: 0.11 * size.height,
                                shape: Object.assign({
                                    data: 'm87.10335,2.18522c-11.14064,1.25781 -23.61332,1.89453 -37.12115,1.89453c-19.88285,0 -37.80084,-1.37891 -48.29305,-2.39063c0.70313,22.87893 1.32813,45.89849 1.86719,68.51961c10.72267,1.24219 26.55864,2.58985 44.8282,2.58985c13.82815,0 27.12895,-0.77735 39.57428,-2.31641c-0.18359,-19.76565 -0.47656,-43.25786 -0.85547,-68.29695zm0,0'
                                }, shapeOpts)
                            }
                        ];
                        break;
                };
                break;

            case this.enums.TYPE.PATCH: {
                // activeTab represents stage shape for this type
                switch (activeTab) {
                    case this.enums.STAGE_SHAPE_TYPE.RECTANGLE:
                        // 600x375
                        obj = {
                            x: (1 - 0.96) / 2 * size.width,
                            y: (1 - 0.6) / 2 * size.height,
                            width: 0.96 * size.width,
                            height: 0.6 * size.height
                        }
                        break;
                    case this.enums.STAGE_SHAPE_TYPE.SQUARE:
                    case this.enums.STAGE_SHAPE_TYPE.CIRCLE:
                    default:
                        // 450x450
                        obj = {
                            x: (1 - 0.72) / 2 * size.width,
                            y: (1 - 0.72) / 2 * size.height,
                            width: 0.72 * size.width,
                            height: 0.72 * size.height
                        }
                        break;
                }
                obj.clipFunc = (ctx, stage) => {
                    // activeTab represents stage shape for this type
                    const shape = app.main.getActiveTabName();
                    const workingArea = stage.getWorkingArea();
                    const size = workingArea && workingArea.width && workingArea.height ?
                        { width: workingArea.width, height: workingArea.height } :
                        stage.size;

                    ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
                    ctx.beginPath();

                    switch (shape) {
                        case this.enums.STAGE_SHAPE_TYPE.SQUARE:
                        case this.enums.STAGE_SHAPE_TYPE.RECTANGLE:
                            ctx.rect(0, 0, size.width, size.height);
                            break;
                        case this.enums.STAGE_SHAPE_TYPE.CIRCLE:
                        default:
                            const radius = Math.min(size.width, size.height) / 2;
                            const cx = size.width / 2;
                            const cy = size.height / 2;
                            ctx.arc(cx, cy, radius, 0, 2 * Math.PI, false);
                            break;
                    }

                    ctx.stroke();
                };

                break;
            }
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
            case this.enums.TYPE.PANTS_FRONT_BACK:
                backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='2736' height='6150' viewBox='0 0 2736 6150'%3E%3Cg fill='" + encodeURIComponent(color) + "' stroke='%23000' stroke-linecap='butt' stroke-linejoin='miter' stroke-opacity='1'%3E%3Cpath d='M2.166 2204.132C4.256 1836.999 26.249 496.69 73.849 90.903L80.077 2l425.625 90L931.328 2l6.226 88.903C985.156 496.69 1007.15 1837 1009.239 2204.132h-.002c.112 19.409.167 36.104.167 49.791-199.262 44.879-401.919 0-401.919 0s-.323-17.858-1.007-49.826c-5.356-250.289-56.709-1405.775-100.776-1597.38-44.066 191.605-95.42 1347.091-100.775 1597.38h-.002c-.683 31.968-1.005 49.826-1.005 49.826s-202.657 44.879-401.92 0c0-13.687.056-30.382.166-49.791zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M74.076 90.903s163.298 10.001 430.931 10.001c267.634 0 432.321-10 432.321-10l-6-88.904s-135.55 10-425.626 10C215.626 12 80.077 2 80.077 2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M703.497 100.904c0 57.313-2.171 154.987 247.456 136.272' transform='scale(2.70356 2.7033)' fill='none' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M952.075 252.134c-21.295 1.597-41.235 2.398-59.819 2.398-80.152.001-135.351-14.89-167.9-45.1-35.882-33.302-35.868-77.69-35.858-107.063v-1.465' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M639.42 112.296h40.69V10.68l-40.69.714zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M577.188 56.452c0 15.143-12.275 27.42-27.419 27.42s-27.42-12.277-27.42-27.42c0-15.144 12.276-27.42 27.42-27.42 15.144 0 27.419 12.276 27.419 27.42zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill='%23000' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M371.984 112.296h-40.689V10.68l40.689.714zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M505.007 100.904l.695 505.813M1009.239 2224.132c-192.452 34.865-387.284 2.636-402.76-.035M2.166 2224.132c192.452 34.865 387.282 2.636 402.76-.035' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M505.007 100.904l.695-88.903' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M307.906 100.904c0 57.313 2.172 154.987-247.456 136.272' transform='scale(2.70356 2.7033)' fill='none' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M59.33 252.134c21.294 1.597 41.233 2.398 59.819 2.398 80.151.001 135.35-14.89 167.9-45.1 35.88-33.302 35.868-77.69 35.857-107.063v-1.465' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3C/g%3E%3C/svg%3E\")";

                switch (activeTab) {
                    case "back":
                        backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='2736' height='6150' viewBox='0 0 2736 6150'%3E%3Cg fill='" + encodeURIComponent(color) + "' stroke='%23000' stroke-linecap='butt' stroke-linejoin='miter' stroke-opacity='1'%3E%3Cpath d='M2.695 2204.132C4.782 1836.999 26.778 496.69 74.378 90.903L80.606 2 506.23 92 931.857 2l6.226 88.903c47.602 405.787 69.595 1746.096 71.685 2113.229h-.002c.112 19.409.166 36.104.166 49.791-199.263 44.879-401.918 0-401.918 0s-.324-17.858-1.007-49.826c-5.358-250.289-56.71-1405.775-100.776-1597.38-44.066 191.605-95.42 1347.091-100.776 1597.38h-.001c-.683 31.968-1.007 49.826-1.007 49.826s-202.656 44.879-401.919 0c0-13.687.057-30.382.167-49.791zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M74.605 90.903s163.298 10.001 430.931 10.001c267.634 0 432.32-10 432.32-10l-6-88.904S796.309 12 506.232 12C216.155 12 80.606 2 80.606 2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M838.643 104.727l40.689-1-3.001-98.492-40.689 1.623zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M505.536 100.904l.695 505.813' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M485.193 12.122h40.688v96.559h-40.688zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.037' stroke-miterlimit='10'/%3E%3Cpath d='M173.819 104.658l-40.689-1 3-98.492 40.689 1.623zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M579.32 250.444l8.34 260.596a20.604 20.604 0 0 0 13.95 18.843l125.91 42.871a44.606 44.606 0 0 0 31.742-1.136l120.402-50.865a20.6 20.6 0 0 0 12.582-19.286L888.341 242.2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M873.571 257.6l3.676 244.094a5.576 5.576 0 0 1-3.42 5.242l-120.403 50.865a29.45 29.45 0 0 1-11.522 2.335h-.002c-3.254 0-6.464-.531-9.545-1.58l-125.91-42.873a5.631 5.631 0 0 1-3.793-5.123l-7.857-245.523M579.8 265.437l308.766-8.238' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M432.447 250.444l-8.34 260.596a20.604 20.604 0 0 1-13.95 18.843l-125.91 42.871a44.61 44.61 0 0 1-31.743-1.136l-120.4-50.865a20.6 20.6 0 0 1-12.583-19.286l3.906-259.267zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke-miterlimit='10'/%3E%3Cpath d='M138.196 257.6l-3.676 244.094a5.576 5.576 0 0 0 3.42 5.242l120.402 50.865a29.462 29.462 0 0 0 11.524 2.335h.001c3.253 0 6.465-.531 9.545-1.58l125.91-42.873a5.628 5.628 0 0 0 3.792-5.123l7.858-245.523M431.967 265.437l-308.766-8.238M67.278 160.212s170.625 10.692 438.258 10.692c267.634 0 439.652-10.637 439.652-10.637M1009.073 2224.132c-192.452 34.865-387.282 2.636-402.761-.035M2 2224.132c192.452 34.865 387.283 2.636 402.76-.035' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3C/g%3E%3C/svg%3E\")";
                        break;
                }
                break;
            case this.enums.TYPE.PATCH:
                backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600' %3E%3Ccircle cx='300' cy='300' r='220' fill='" + encodeURIComponent(color) + "' stroke-width='8' stroke='%23000'/%3E%3C/svg%3E\")";

                switch (activeTab) {
                    case this.enums.STAGE_SHAPE_TYPE.SQUARE:
                        backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600' %3E%3Crect x='80' y='80' width='440' height='440' fill='" + encodeURIComponent(color) + "' stroke-width='8' stroke='%23000'/%3E%3C/svg%3E\")";
                        break;
                    case this.enums.STAGE_SHAPE_TYPE.RECTANGLE:
                        backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600' %3E%3Crect x='8' y='116' width='584' height='368' fill='" + encodeURIComponent(color) + "' stroke-width='8' stroke='%23000'/%3E%3C/svg%3E\")";
                        break;
                }
                break;
        }

        return backImg;
    }
}
