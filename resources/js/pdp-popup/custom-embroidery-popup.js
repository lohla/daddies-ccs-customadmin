const CustomizationToolPopup = require('./customization-popup');

class EmbroideryToolPopup extends CustomizationToolPopup {

    get toolInstanceClass () {
        return window.EmbroideryTool;
    }

    get defaults() {
        return Object.assign({}, super.defaults, {
            toolOptions: {
                type: this.toolInstanceClass.BaseEnums.TYPE.UNDEFINED,
                direction: this.toolInstanceClass.BaseEnums.DIRECTION.VERTICAL,
                background: null,
                exportWithBackground: false,
                faqContentBaseUrl: 'https://customs.ccs.com/quasi-faq/embroidery',
                colorPalette: null,
                tools: {
                    artboardDirection: false,
                    layersList: false,
                    backgroundSelector: {
                        type: this.toolInstanceClass.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE
                    },
                    embroideryText: false,  // object with available colors, patterns, image
                    embroideryIcon: false,  // object with pre-made patches images
                },
                tabs: [],	// list of tabs for switching between views
                items: [],	// list of items that should be added to the canvas
            },
            completeEventName: "customEmbroideryTool:complete",
            clearEventName: "customEmbroideryTool:clear",
            errorEventName: "customEmbroideryTool:error"
        });
    }

    /**
     * Normalize specific tool config (images path)
     * @param {String} toolName
     * @param {Object} toolConfig
     */
    prepareToolConfig (toolName, toolConfig) {
        if (!this.config.toolImagesBaseUrl || !toolConfig)
            return toolConfig;

        var baseUrl = this.config.toolImagesBaseUrl;
        switch (toolName) {
            case this.toolInstanceClass.BaseEnums.TOOL_TYPE.EMBROIDERY_ICON:
                for (var i = 0; i < (toolConfig.items || []).length; i++) {
                    if (toolConfig.items[i].content) {
                        toolConfig.items[i].content = this.getImageFullPath(toolConfig.items[i].content, baseUrl);
                    }
                }
                break;
        }

        return toolConfig;
    }

    /**
     * Checks if result item has image
     * @param {String} type
     * @return {boolean}
     */
    isImageToolType (type) {
        var namesArray = [
            this.toolInstanceClass.BaseEnums.TOOL_TYPE.EMBROIDERY_ICON
        ];

        return namesArray.indexOf(type) !== -1;
    }

    /**
     * Export tool result on Complete
     * @param {Object} data
     * @param {Function} toolCallback
     */
    exportResult (data, toolCallback) {
        this._processResultData(data)
            .then((resDataArr) => {
                if (resDataArr.length) {
                    this.buildExportResult(resDataArr);
                    jQuery(document).trigger(this.config.completeEventName, [ this.savedData, this ]);
                } else {
                    this.clearItem();
                }
                toolCallback();
                this.close(true);
            });
    }

    /**
     * Returns title based on tool type
     * @return {string}
     */
    getSavedCustomizationTitle () {
        var title = 'Custom Embroidery';
        switch (this.config.toolOptions.type) {
            case this.toolInstanceClass.BaseEnums.TYPE.HAT_FULL:
            case this.toolInstanceClass.BaseEnums.TYPE.HAT_FRONT_BACK:
                title = 'Custom Hat Embroidery';
                break;
        }

        return title;
    }
}
window.EmbroideryToolPopup = EmbroideryToolPopup;

module.exports = EmbroideryToolPopup;
