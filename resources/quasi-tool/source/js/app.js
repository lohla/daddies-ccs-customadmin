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
    dalleApiConfig: {
        organization: "org-nrcr7WoZGhh5NWQ1a5Z8VfuX",
        apiKey: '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'
    },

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
    aiCollection: null,

    //patches
    tmpSavedData: null,
    creationsCollection: null
};
