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
                    min: 0.6,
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
                switch (activeTab) {
                    case 'back':
                        obj.placements = [
                            {
                                name: 'left-1',
                                x: 0.092 * size.width - obj.x,
                                y: 0.284 * size.height - obj.y,
                                width: 0.3235 * size.width,
                                height: 0.1045 * size.height,
                                skew: { x: -0.05, y: 0 }
                            }, {
                                name: 'right-1',
                                x: 0.583 * size.width - obj.x,
                                y: 0.284 * size.height - obj.y,
                                width: 0.3235 * size.width,
                                height: 0.105 * size.height,
                                skew: { x: 0.05, y: 0 }
                            }
                        ];
                        break;
                    default:
                        obj.placements = [
                            {
                                name: 'right-1',
                                x: 0.105 * size.width - obj.x,
                                y: 0.168 * size.height - obj.y,
                                width: 0.3235 * size.width,
                                height: 0.1045 * size.height,
                                skew: { x: -0.05, y: 0 }
                            }, {
                                name: 'left-1',
                                x: 0.57 * size.width - obj.x,
                                y: 0.168 * size.height - obj.y,
                                width: 0.3235 * size.width,
                                height: 0.105 * size.height,
                                skew: { x: 0.05, y: 0 }
                            }
                        ];
                        break;
                };
                break;

            case this.enums.TYPE.PATCH: {
                // activeTab represents stage shape for this type
                switch (activeTab) {
                    case this.enums.STAGE_SHAPE_TYPE.RECTANGLE:
                        // 600 x 375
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
                    const stageSize = stage.size;
                    const shape = app.main.getActiveTabName();

                    ctx.strokeStyle = 'rgba(0, 0, 0, 0)';
                    ctx.beginPath();

                    switch (shape) {
                        case this.enums.STAGE_SHAPE_TYPE.SQUARE:
                        case this.enums.STAGE_SHAPE_TYPE.RECTANGLE:
                            ctx.rect(0, 0, stageSize.width, stageSize.height);
                            break;
                        case this.enums.STAGE_SHAPE_TYPE.CIRCLE:
                        default:
                            // 450x450
                            const radius = Math.min(0.72 * stageSize.width, 0.72 * stageSize.height) / 2;
                            const cx = 0.72 * stageSize.width / 2;
                            const cy = 0.72 * stageSize.height / 2;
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
                backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='2736' height='6150' viewBox='0 0 2736 6150'%3E%3Cg stroke-linecap='butt' stroke-linejoin='miter' stroke-opacity='1' fill='" + encodeURIComponent(color) + "'%3E%3Cpath d='M2.166 2204.132C4.256 1836.999 26.249 496.69 73.849 90.903L80.077 2l425.625 90L931.328 2l6.226 88.903C985.156 496.69 1007.15 1837 1009.239 2204.132h-.002c.112 19.409.167 36.104.167 49.791-199.262 44.879-401.919 0-401.919 0s-.323-17.858-1.007-49.826c-5.356-250.289-56.709-1405.775-100.776-1597.38-44.066 191.605-95.42 1347.091-100.775 1597.38h-.002c-.683 31.968-1.005 49.826-1.005 49.826s-202.657 44.879-401.92 0c0-13.687.056-30.382.166-49.791zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M74.076 90.903s163.298 10.001 430.931 10.001c267.634 0 432.321-10 432.321-10l-6-88.904s-135.55 10-425.626 10C215.626 12 80.077 2 80.077 2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M703.497 100.904c0 57.313-2.171 154.987 247.456 136.272' transform='scale(2.70356 2.7033)' fill='none' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M952.075 252.134c-21.295 1.597-41.235 2.398-59.819 2.398-80.152.001-135.351-14.89-167.9-45.1-35.882-33.302-35.868-77.69-35.858-107.063v-1.465' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M639.42 112.296h40.69V10.68l-40.69.714zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M577.188 56.452c0 15.143-12.275 27.42-27.419 27.42s-27.42-12.277-27.42-27.42c0-15.144 12.276-27.42 27.42-27.42 15.144 0 27.419 12.276 27.419 27.42zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill='%23000' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M371.984 112.296h-40.689V10.68l40.689.714zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M505.007 100.904l.695 505.813M1009.239 2224.132c-192.452 34.865-387.284 2.636-402.76-.035M2.166 2224.132c192.452 34.865 387.282 2.636 402.76-.035' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M505.007 100.904l.695-88.903' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M953.583 1889.222c-39.569 4.471-83.848 6.736-131.817 6.736-70.609 0-134.229-4.902-171.483-8.509 2.49 81.333 4.716 163.168 6.628 243.567 38.078 4.42 94.313 9.21 159.175 9.21 49.11 0 96.333-2.766 140.525-8.227-.653-70.27-1.694-153.774-3.028-242.777zm0 0M821.766 1875.957c48.013 0 92.202-2.296 131.512-6.829a62262.724 62262.724 0 0 0-4.203-242.71c-34.672 3.499-75.521 5.27-121.63 5.27-77.582 0-150.016-4.92-186.283-7.852 3.031 77.9 5.886 159.7 8.499 243.457 36.436 3.587 100.658 8.664 172.105 8.664zm0 0M599.972 622.306h.857l.253.043c10.404.361 148.328 2.262 252.09 2.262 26.87 0 49.29-.13 66.856-.386-4.226-91.786-8.662-173.726-13.205-243.885h-331.37c1.55 34.52 6.278 128.32 12.202 241.966zm0 0M602.412 884.27l.47.081c8.418.577 139.134 4.529 244.598 4.529 34.035 0 61.947-.409 83.183-1.214-3.109-87.286-6.376-169.079-9.725-243.453-17.763.263-40.494.396-67.77.396-60.782 0-130.375-.663-166.448-1.059-22.453-.245-44.41-.523-61.83-.78-17.185-.254-22.845-.366-25.024-.464H588.7c4.195 80.174 8.622 163.388 12.877 241.964zm0 0M616.164 1147.067c34.11 1.831 135.493 6.082 225.635 6.082 39.49 0 72.153-.81 97.298-2.41-2.448-84.79-5.044-166.466-7.727-243.086-21.501.814-49.647 1.226-83.89 1.226-97.103 0-224.077-3.44-244.816-4.548 4.957 91.28 9.494 172.833 13.5 242.736zm0 0M640.37 1603.706c35.081 2.877 108.422 7.982 187.074 7.982 46.175 0 86.903-1.793 121.241-5.333a61889.536 61889.536 0 0 0-5.217-242.732c-29.915 2.52-66.962 3.794-110.348 3.794-87.014 0-172.526-5-203.614-7.027a19993.27 19993.27 0 0 1 2.06 41.849c3.06 63.561 6.021 131.3 8.804 201.467zm0 0M57.822 1889.222c39.568 4.471 83.848 6.736 131.817 6.736 70.608 0 134.228-4.902 171.481-8.509a35828.147 35828.147 0 0 0-6.626 243.567c-38.078 4.42-94.313 9.21-159.176 9.21-49.11 0-96.334-2.766-140.525-8.227.653-70.27 1.695-153.774 3.029-242.777zm0 0M189.639 1875.957c-48.014 0-92.204-2.296-131.512-6.829a61978.66 61978.66 0 0 1 4.203-242.71c34.67 3.499 75.52 5.27 121.63 5.27 77.58 0 150.015-4.92 186.283-7.852-3.031 77.9-5.888 159.7-8.499 243.457-36.436 3.587-100.659 8.664-172.105 8.664zm0 0M411.431 622.306h-.856l-.252.043c-10.406.361-148.329 2.262-252.09 2.262-26.87 0-49.29-.13-66.856-.386 4.226-91.786 8.662-173.726 13.205-243.885h331.37c-1.55 34.52-6.278 128.32-12.203 241.966zm0 0M408.992 884.27l-.47.081c-8.417.577-139.134 4.529-244.597 4.529-34.037 0-61.947-.409-83.184-1.214 3.11-87.286 6.377-169.079 9.726-243.453 17.761.263 40.493.396 67.77.396 60.78 0 130.374-.663 166.448-1.059 22.453-.245 44.41-.523 61.828-.78 17.187-.254 22.846-.366 25.024-.464h11.167c-4.193 80.174-8.621 163.388-12.875 241.964zm0 0M395.24 1147.067c-34.111 1.831-135.493 6.082-225.636 6.082-39.489 0-72.151-.81-97.296-2.41 2.447-84.79 5.044-166.466 7.727-243.086 21.5.814 49.647 1.226 83.89 1.226 97.103 0 224.077-3.44 244.816-4.548-4.959 91.28-9.494 172.833-13.5 242.736zm0 0M371.033 1603.706c-35.08 2.877-108.42 7.982-187.074 7.982-46.175 0-86.902-1.793-121.24-5.333a62172.261 62172.261 0 0 1 5.217-242.732c29.914 2.52 66.962 3.794 110.348 3.794 87.015 0 172.527-5 203.614-7.027-.696 13.846-1.387 27.877-2.058 41.849-3.064 63.561-6.024 131.3-8.807 201.467zm0 0' transform='scale(2.70356 2.7033)' fill='none' stroke-width='3.378' stroke='%23ccc' stroke-dasharray='16.892 8.446' stroke-miterlimit='4'/%3E%3Cpath d='M307.906 100.904c0 57.313 2.172 154.987-247.456 136.272' transform='scale(2.70356 2.7033)' fill='none' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M59.33 252.134c21.294 1.597 41.233 2.398 59.819 2.398 80.151.001 135.35-14.89 167.9-45.1 35.88-33.302 35.868-77.69 35.857-107.063v-1.465' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3C/g%3E%3C/svg%3E%0A\")";

                switch (activeTab) {
                    case "back":
                        backImg = "url(\"data:image/svg+xml,%3Csvg version='1.0' encoding='UTF-8' xmlns='http://www.w3.org/2000/svg' width='2736' height='6150' viewBox='0 0 2736 6150'%3E%3Cg stroke-linecap='butt' stroke-linejoin='miter' stroke-opacity='1' fill='" + encodeURIComponent(color) + "'%3E%3Cpath d='M2.695 2204.132C4.782 1836.999 26.778 496.69 74.378 90.903L80.606 2 506.23 92 931.857 2l6.226 88.903c47.602 405.787 69.595 1746.096 71.685 2113.229h-.002c.112 19.409.166 36.104.166 49.791-199.263 44.879-401.918 0-401.918 0s-.324-17.858-1.007-49.826c-5.358-250.289-56.71-1405.775-100.776-1597.38-44.066 191.605-95.42 1347.091-100.776 1597.38h-.001c-.683 31.968-1.007 49.826-1.007 49.826s-202.656 44.879-401.919 0c0-13.687.057-30.382.167-49.791zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M74.605 90.903s163.298 10.001 430.931 10.001c267.634 0 432.32-10 432.32-10l-6-88.904S796.309 12 506.232 12C216.155 12 80.606 2 80.606 2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M838.643 104.727l40.689-1-3.001-98.492-40.689 1.623zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M505.536 100.904l.695 505.813' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M485.193 12.122h40.688v96.559h-40.688zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.037' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M173.819 104.658l-40.689-1 3-98.492 40.689 1.623zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M954.112 1889.222c-39.569 4.471-83.848 6.736-131.817 6.736-70.609 0-134.229-4.902-171.483-8.509a35734.76 35734.76 0 0 1 6.626 243.567c38.08 4.42 94.313 9.21 159.177 9.21 49.11 0 96.333-2.766 140.525-8.227-.653-70.27-1.695-153.774-3.028-242.777zm0 0M822.295 1875.957c48.012 0 92.202-2.296 131.512-6.829a62262.724 62262.724 0 0 0-4.203-242.71c-34.672 3.499-75.521 5.27-121.63 5.27-77.582 0-150.016-4.92-186.283-7.852 3.031 77.9 5.886 159.7 8.498 243.457 36.437 3.587 100.66 8.664 172.106 8.664zm0 0M602.941 884.27l.47.081c8.417.577 139.134 4.529 244.598 4.529 34.035 0 61.947-.409 83.183-1.214-3.11-87.286-6.377-169.079-9.725-243.453-17.763.263-40.494.396-67.77.396-60.782 0-130.375-.663-166.449-1.059-22.453-.245-44.412-.523-61.83-.78-17.184-.254-22.844-.366-25.023-.464h-11.167a133158.93 133158.93 0 0 0 12.877 241.964zm0 0M616.693 1147.067c34.11 1.831 135.492 6.082 225.635 6.082 39.49 0 72.153-.81 97.298-2.41-2.448-84.79-5.044-166.466-7.727-243.086-21.501.814-49.647 1.226-83.89 1.226-97.103 0-224.077-3.44-244.816-4.548 4.957 91.28 9.492 172.833 13.5 242.736zm0 0M640.899 1603.706c35.081 2.877 108.42 7.982 187.074 7.982 46.175 0 86.902-1.793 121.24-5.333a61889.729 61889.729 0 0 0-5.217-242.732c-29.914 2.52-66.961 3.796-110.348 3.796-87.015 0-172.525-5.001-203.613-7.029.695 13.846 1.386 27.877 2.059 41.849 3.062 63.561 6.022 131.3 8.805 201.467zm0 0M58.35 1889.222c39.57 4.471 83.847 6.736 131.818 6.736 70.608 0 134.227-4.902 171.48-8.509a35734.695 35734.695 0 0 0-6.625 243.567c-38.078 4.42-94.313 9.21-159.177 9.21-49.11 0-96.333-2.766-140.524-8.227.653-70.27 1.695-153.774 3.028-242.777zm0 0M190.168 1875.957c-48.014 0-92.204-2.296-131.514-6.829a62265.845 62265.845 0 0 1 4.204-242.71c34.671 3.499 75.52 5.27 121.63 5.27 77.581 0 150.016-4.92 186.284-7.852-3.032 77.9-5.888 159.7-8.5 243.457-36.435 3.587-100.658 8.664-172.104 8.664zm0 0M409.52 884.27l-.468.081c-8.42.577-139.136 4.529-244.599 4.529-34.036 0-61.946-.409-83.184-1.214 3.11-87.286 6.377-169.079 9.727-243.453 17.761.263 40.493.396 67.77.396 60.78 0 130.373-.663 166.446-1.059 22.455-.245 44.412-.523 61.83-.78 17.185-.254 22.846-.366 25.024-.464h11.167c-4.193 80.174-8.622 163.388-12.875 241.964zm0 0M395.77 1147.067c-34.113 1.831-135.494 6.082-225.637 6.082-39.49 0-72.152-.81-97.296-2.41 2.447-84.79 5.044-166.466 7.727-243.086 21.5.814 49.646 1.226 83.89 1.226 97.102 0 224.075-3.44 244.816-4.548-4.959 91.28-9.494 172.833-13.5 242.736zm0 0M371.562 1603.706c-35.081 2.877-108.42 7.982-187.074 7.982-46.175 0-86.902-1.793-121.24-5.333a62172.458 62172.458 0 0 1 5.216-242.732c29.915 2.52 66.962 3.796 110.348 3.796 87.015 0 172.528-5.001 203.614-7.029-.695 13.846-1.386 27.877-2.06 41.849-3.06 63.561-6.021 131.3-8.804 201.467zm0 0' transform='scale(2.70356 2.7033)' fill='none' stroke-width='3.378' stroke='%23ccc' stroke-dasharray='16.892 8.446' stroke-miterlimit='4'/%3E%3Cpath d='M579.32 250.444l8.34 260.596a20.604 20.604 0 0 0 13.95 18.843l125.91 42.871a44.606 44.606 0 0 0 31.742-1.136l120.402-50.865a20.6 20.6 0 0 0 12.582-19.286L888.341 242.2zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M873.571 257.6l3.676 244.094a5.576 5.576 0 0 1-3.42 5.242l-120.403 50.865a29.45 29.45 0 0 1-11.522 2.335h-.002c-3.254 0-6.464-.531-9.545-1.58l-125.91-42.873a5.631 5.631 0 0 1-3.793-5.123l-7.857-245.523M579.8 265.437l308.766-8.238' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3Cpath d='M432.447 250.444l-8.34 260.596a20.604 20.604 0 0 1-13.95 18.843l-125.91 42.871a44.61 44.61 0 0 1-31.743-1.136l-120.4-50.865a20.6 20.6 0 0 1-12.583-19.286l3.906-259.267zm0 0' transform='scale(2.70356 2.7033)' fill-rule='nonzero' fill-opacity='1' stroke-width='4.143' stroke='%23000' stroke-miterlimit='10'/%3E%3Cpath d='M138.196 257.6l-3.676 244.094a5.576 5.576 0 0 0 3.42 5.242l120.402 50.865a29.462 29.462 0 0 0 11.524 2.335h.001c3.253 0 6.465-.531 9.545-1.58l125.91-42.873a5.628 5.628 0 0 0 3.792-5.123l7.858-245.523M431.967 265.437l-308.766-8.238M67.278 160.212s170.625 10.692 438.258 10.692c267.634 0 439.652-10.637 439.652-10.637M1009.073 2224.132c-192.452 34.865-387.282 2.636-402.761-.035M2 2224.132c192.452 34.865 387.283 2.636 402.76-.035' transform='scale(2.70356 2.7033)' fill='none' stroke-width='1.891' stroke='%23000' stroke-dasharray='9.453 3' stroke-miterlimit='4'/%3E%3C/g%3E%3C/svg%3E\")";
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
