const CustomizationToolPopup = require('./customization-popup');

class PatchesToolPopup extends CustomizationToolPopup {

    get toolInstanceClass () {
        return window.PatchesTool;
    }

    get defaults() {
        return Object.assign({}, super.defaults, {
            toolOptions: {
                type: this.toolInstanceClass.BaseEnums.TYPE.UNDEFINED,
                direction: this.toolInstanceClass.BaseEnums.DIRECTION.VERTICAL,
                background: null,
                exportWithBackground: true,
                faqContentBaseUrl: 'https://customs.ccs.com/quasi-faq/patches',
                tools: {
                    artboardDirection: false,
                    layersList: true,
                    backgroundSelector: {
                        type: this.toolInstanceClass.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE
                    },
                    customPatch: false,	    // object with available colors, patterns, image
                    patchesLibrary: false,	// object with pre-made patches images
                },
                tabs: [],	// list of tabs for switching between views
                items: [],	// list of items that should be added to the canvas
                creations: []
            },
            completeEventName: "customPatchesTool:complete",
            clearEventName: "customPatchesTool:clear",
            errorEventName: "customPatchesTool:error"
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
            case this.toolInstanceClass.BaseEnums.TOOL_TYPE.PATCHES_LIBRARY:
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
     * Set previosly saved items/creations before opening
     * @param {Object|null} savedData
     */
    setConfigJsonModel (savedData) {
        super.setConfigJsonModel(savedData);
        this.config.toolOptions.creations = savedData && savedData.creations ? savedData.creations : [];
    }

    /**
     * Checks if result item has image
     * @param {String} type
     * @return {boolean}
     */
    isImageToolType (type) {
        var namesArray = [
            this.toolInstanceClass.BaseEnums.TOOL_TYPE.IMAGE
        ];

        return namesArray.indexOf(type) !== -1;
    }

    /**
     * Save creations on Complete
     * @param {Object} data
     * @return {Promise<Object>}
     * @private
     */
    _processCreations (data) {
        var processCreation = (creation) => {
            if (creation.image && creation.image.src) {
                return new Promise(function (resolve) {
                    this.uploadImage({ src: creation.image.src, name: creation.name }, false)
                    .done(function (resp) {
                        if (resp.success === true) {
                            creation.image.path = this.getImageFullPath(resp.uploaded_filename, this.config.resultImagesBaseUrl);
                            delete creation.image.src;

                            resolve(creation);
                        } else {
                            resolve(null);
                        }
                    })
                    .fail(function (err) {
                        console.error('Error while saving creation', err)
                        resolve(null);
                    });
                }.bind(this));
            } else {
                return creation;
            }
        };

        var creationPromises = (data.creations || []).map((creation) => {
            return processCreation(creation);
        });

        return Promise.all(creationPromises).then(function (res) {
            // update creations which were uploaded
            data.creations = res.filter(function (creation) {
                return creation !== null;
            });
            // update model items with appropriate creation images
            data.productData.forEach((dataItem) => {
                (dataItem.model.items || []).forEach((modelItem) => {
                    const itemCreation = data.creations.find((c) => {
                        return modelItem.name && c.name === modelItem.name;
                    });
                    if (itemCreation) {
                        modelItem.image = itemCreation.image;
                    }
                });
            });

            return data;
        });
    }

    /**
     * Export tool result on Complete
     * @param {Object} data
     * @param {Function} toolCallback
     */
    exportResult (data, toolCallback) {
        this._processCreations(data)
            .then((newData) => {
                this._processResultData(newData.productData)
                    .then((resDataArr) => {
                        if (resDataArr.length) {
                            this.buildExportResult({
                                productData: resDataArr,
                                creations: newData.creations
                            });
                            jQuery(document).trigger(this.config.completeEventName, [ this.savedData, this ]);
                        } else {
                            this.clearItem();
                        }
                        toolCallback();
                        this.close(true);
                    });
            });
    }

    /**
     * Returns object which will be stored in `this.savedData`
     * @param {Object} result
     * @return {{models: [], total: number, title: string}}
     */
    getSavedCustomization (result) {
        let savedData = super.getSavedCustomization(result.productData);
        savedData.creations = result.creations || [];

        return savedData;
    }

    /**
     * Returns title based on tool type
     * @return {string}
     */
    getSavedCustomizationTitle () {
        var title = 'Custom Patches';
        switch (this.config.toolOptions.type) {
            case this.toolInstanceClass.BaseEnums.TYPE.PANTS_FRONT_BACK:
                title = 'Custom Pants Patches';
                break;
        }

        return title;
    }
}
window.PatchesToolPopup = PatchesToolPopup;

module.exports = PatchesToolPopup;
