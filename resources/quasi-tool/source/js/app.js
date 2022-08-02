/**
 * Ihor Shamrai @ Guidance © 2019
 * This file describes how to initialize the CustomizationTool in your project
 * and it serves as a main export point for any globals - router, global collections etc etc
 * */
'use strict';

export const app = {
    allowRotateOnTouch: false,
    allowScaleOnTouch: true,
    fontApiKey : 'AIzaSyDVr3RCi9Nuw9eStgkfBpZqtY074C5iYRM',

    config: {},
    enums: {},
    data: {},
    main : null,
    artboard: null,
    router : null,
    toolHandler: null,
    itemsCollection : null,
    tabsCollection: null,
    sidebarHeaderView: null,
    zoomView: null,
    artboardTabsView: null,

    // quasi
    toolPopup: null,

    //patches
    tmpSavedData: null,
    creationsCollection: null,
    artboardShapeView: null
};
