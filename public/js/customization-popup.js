function CustomizationToolPopup (config) {
    this.initialize = function(config) {
        var defaults = {
            exportURL: '/customproduct/images/uploadImage',
            toolImagesBaseUrl: null,
            resultImagesBaseUrl: null,
            targetBtn: '#customize_bottom_deck',
            resultInp: '#customize_bottom',
            resultElem: '.action_lbl',
            resultWrap: '.product-option-customize-bottom-container',
            errorWrap: '#messages_product_view',
            additionalPrice: { first: 0, additional: 0 },
            clearBtn: null,
            completeEventName: "customizationTool:complete",
            clearEventName: "customizationTool:clear",
            errorEventName: "customizationTool:error",
            dataStr: null,
            toolOptions: {
                type: window.CustomizationTool.BaseEnums.TYPE.SKATEBOARD,
                direction: window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
                background: null,
                exportWithBackground: true,
                faqContentBaseUrl: 'https://customs.ccs.com/quasi-faq',
                tools: {
                    artboardDirection: true,
                    layersList: true,
                    backgroundSelector: {
                        type: window.CustomizationTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE
                    },
                    addImage: true,
                    addText: true,
                    colorByNumber: false,	// object with available colors, patterns, image
                    colorByArea: false,		// object with available colors, patterns, image
                    itemsLibrary: false,	// object with library images
                    collabConfig: false,	// object with Special Collab config
                    artistSeries: false,	// object with Artist Series images
                    customText: false, 		// object with bg image + text style + letters info (array { text, x, y })
                    customImageChange: false, // object with bg image + 'editable' image + it's position & size
                },
                tabs: [],	// list of tabs for switching between views
                items: []	// list of items that should be added to the canvas
            },
            productOptions: null
        };

        this.config = jQuery.extend(true, {}, defaults, config);
        this.config.toolOptions.initBackground = this.config.toolOptions.background;
        this.config.toolOptions.tabs = config.toolOptions.tabs || defaults.tabs;
        if (config.toolOptions && config.toolOptions.tools) {
            for (var toolName in config.toolOptions.tools) {
                // fix extending object with arrays
                // + converting tool images path to absoluteURLs based on `toolImagesBaseUrl` config
                this.config.toolOptions.tools[toolName] = this.prepareToolConfig(toolName, config.toolOptions.tools[toolName]);
            }
        }

        try {
            this.savedData = JSON.parse(this.config.dataStr);
            this.buildResultHtml(this.savedData, config.toolOptions.preview);
        } catch (e) {
            this.savedData = null;
        }

        this.toolInstance = null;
        this.popup = null;

        this.initPopup();

        jQuery(this.config.resultWrap).addClass(this.config.toolOptions.type.toLowerCase() + '-customize-it-box');
        jQuery(this.config.targetBtn).click(function(evt) {
            evt.preventDefault();
            this.open();
        }.bind(this));

        if (this.config.clearBtn) {
            jQuery(this.config.clearBtn).click(function(evt) {
                evt.preventDefault();
                this.clearItem();
                jQuery(document).trigger(this.config.clearEventName, [ this.savedData, this ]);

            }.bind(this));
        }
    };

    this.prepareToolConfig = function (toolName, toolConfig) {
        if (!this.config.toolImagesBaseUrl || !toolConfig)
            return toolConfig;

        var baseUrl = this.config.toolImagesBaseUrl;
        switch (toolName) {
            case 'colorByNumber':
            case 'colorByArea':
                var data = toolConfig.data || {};
                if ((data.baseImage || {}).path) {
                    data.baseImage.path = this.getImageFullPath(data.baseImage.path, baseUrl);
                }
                for (var i = 0; i < (data.areas || []).length; i++) {
                    if (data.areas[i].path) {
                        data.areas[i].path = this.getImageFullPath(data.areas[i].path, baseUrl);
                    }
                }
                break;
            case 'itemsLibrary':
            case 'artistSeries':
                for (var i = 0; i < (toolConfig.items || []).length; i++) {
                    if (toolConfig.items[i].content) {
                        toolConfig.items[i].content = this.getImageFullPath(toolConfig.items[i].content, baseUrl);
                    }
                }
                break;
            case 'collabConfig':
                if (toolConfig.artboardImage) {
                    toolConfig.artboardImage = this.getImageFullPath(toolConfig.artboardImage, baseUrl);
                }
                if ((toolConfig.skinImage || {}).main) {
                    toolConfig.skinImage.main = this.getImageFullPath(toolConfig.skinImage.main, baseUrl);
                }
                if ((toolConfig.skinImage || {}).mobile) {
                    toolConfig.skinImage.mobile = this.getImageFullPath(toolConfig.skinImage.mobile, baseUrl);
                }
                break;
            case 'customText':
                if ((toolConfig.image || {}).path) {
                    toolConfig.image.path = this.getImageFullPath(toolConfig.image.path, baseUrl);
                }
                break;
            case 'customImageChange':
                if (toolConfig.image) {
                    toolConfig.image = this.getImageFullPath(toolConfig.image, baseUrl);
                }
                if (toolConfig.framePath) {
                    toolConfig.framePath = this.getImageFullPath(toolConfig.framePath, baseUrl);
                }
                break;
        }

        return toolConfig;
    };

    this.setConfigJsonModel = function(savedData) {
        if (!savedData || !(savedData.models || []).length) {
            this.config.toolOptions.items = [];
            this.config.toolOptions.background = this.config.toolOptions.initBackground;
            return;
        }

        var data = {};
        for (var i = 0; i < savedData.models.length; i++) {
            if (!savedData.models[i].data)
                continue;

            var tabName = '0';
            if (savedData.models[i].tab) { // Find appropriate tab and use it's name as key
                var tab = (this.config.toolOptions.tabs || []).find(function (t) {
                    return t.name === savedData.models[i].tab.name
                });
                if (tab) {
                    tabName = tab.name;
                    if (savedData.models[i].filename) {
                        tab.preview = this.getImageFullPath(savedData.models[i].filename, this.config.resultImagesBaseUrl);
                    }
                }
            }

            data[tabName] = savedData.models[i].data;
            if (savedData.models[i].filename) {
                data[tabName].image = {
                    path: this.getImageFullPath(savedData.models[i].filename, this.config.resultImagesBaseUrl)
                };
            }
        }

        this.config.toolOptions.items = data;

        if (!(this.config.toolOptions.tabs || []).length && data[tabName].background) {
            this.config.toolOptions.background = data[tabName].background;
        }
    };

    this.getProductColorOption = function() {
        var colorOpt = (this.config.productOptions || []).filter(function (opt) {
            return (opt.name || '').toLowerCase() == 'color' && (opt.values || []).length > 0;
        });

        return colorOpt.length ? colorOpt[0] : null;
    };

    this.getCustomBackgroundColors = function() {
        var result = null;
        var colorOpt = this.getProductColorOption();

        if (!colorOpt || !(colorOpt.values || []).length) {
            return result;
        }

        var selected = null;
        var colors = colorOpt.values.map(function (opt, i) {
            var color = {
                id: i,
                value: opt.value,
                title: opt.label,
                img: opt.image,
                hex: opt.hex || '#ffffff'
            };

            if (opt.selected) {
                selected = color;
            }

            return color;
        });

        if (colors.length) {
            result = {
                selected: selected ? selected : colors[0],
                colors: colors
            };
        }

        return result;
    };

    this.setCustomBackgroundConfig = function(toolOpts) {
        var bgConfig = toolOpts.config.tools.backgroundSelector;

        if (bgConfig.type === window.CustomizationTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            var customBgConfig = this.getCustomBackgroundColors();

            if (!customBgConfig) {
                toolOpts.config.tools.backgroundSelector.type = window.CustomizationTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE;
                return;
            }

            bgConfig.colors = customBgConfig.colors;
            bgConfig.defaultOptionId = customBgConfig.selected.id;

            /**
             * set event listener when color is changed from Customization Tool
             * @param {Object} data {id: 1, hex: '#fff'}
             */
            toolOpts.onBackgroundChanged = function (data) {
                var selectedOpt = bgConfig.colors.find(function (c) {
                    return String(c.id) === String(data.id)
                });
                if (!selectedOpt || bgConfig.defaultOptionId === selectedOpt.id)
                    return;

                bgConfig.defaultOptionId = selectedOpt.id;

                var colorOpt = this.getProductColorOption();
                if (colorOpt && (colorOpt.values || []).length) {
                    for (var i = 0; i < colorOpt.values.length; i++) {
                        colorOpt.values[i].selected = colorOpt.values[i].hex === selectedOpt.hex;
                    }
                }
            }.bind(this);
        }
    };

    this.initPopup = function() {
        var self = this;
        var wrap = jQuery('<div class="customPopup"></div>'),
            content = jQuery('<div class="customPopup_content"></div>').appendTo(wrap);

        this.popup = {
            coreEl: wrap,
            content: content,
            open: function () {
                jQuery(document.body).append(wrap);
            },
            close : function () {
                if (self.toolInstance) {
                    self.toolInstance.destroy();
                    self.toolInstance = null;
                }
                wrap.remove();
            }
        };
    };

    this.initCustomizationTool = function() {
        this.setConfigJsonModel(this.savedData);

        var toolOpts = {
            el: this.popup.content[0],
            config: this.config.toolOptions,
            exportResult: this.exportResult.bind(this),
            closeTool: this.close.bind(this)
        };
        this.setCustomBackgroundConfig(toolOpts);

        this.toolInstance = new window.CustomizationTool.Main(toolOpts);
    };

    this.open = function() {
        document.body.style.position = 'fixed';
        document.body.style.top = -window.scrollY + 'px';

        this.popup.open();
        if (!this.toolInstance) {
            this.initCustomizationTool();
        } else {
            this.toolInstance.navigateHome();
        }

        window.setTimeout(function () { // fit to screen right after the popup is rendered
            this.toolInstance.refreshBoardView(true);
        }.bind(this), 100);
    };

    this.close = function(success) {
        this.popup.close();

        document.body.style.position = '';
        document.body.style.top = '';

        var scrollTo = success ?  this.config.resultWrap : this.config.errorWrap;
        var scrollTop = jQuery(scrollTo).offset().top - jQuery('#mobileNav').height() - 5;
        jQuery('html, body').scrollTop(scrollTop);
    };

    this.clearItem = function() {
        var resultWrap = jQuery(this.config.resultWrap);

        resultWrap.find(this.config.resultInp).val('');
        resultWrap.find(this.config.resultElem).html('');
        resultWrap.removeClass('has-custom-image');

        this.savedData = null;
    };

    this.uploadImage = function(image) {
        var blob = this.base64toBlob(image.src);
        var formData = new FormData();
        formData.append('imagefile', blob, image.name);

        return jQuery.ajax({
            url: this.config.exportURL,
            type: 'POST',
            data: formData,
            contentType: false,
            processData: false,
            headers : {
                'X-Requested-With' : 'XMLHttpRequest'
            },
            context: this
        });
    };

    this.getImageFullPath = function(filename, baseUrl) {
        // Check if filename path already contains images base URL
        if (!baseUrl || filename.indexOf(baseUrl) === 0)
            return filename;

        // Check if filename path is absolute URL
        if (new RegExp('^(?:[a-z]+:)?//', 'i').test(filename))
            return filename;

        var lastChar = baseUrl.substr(-1);
        return baseUrl + (lastChar != '/' ? '/' : '') + filename;
    };

    this.isImageToolType = function(type) {
        var namesArray = [
            window.CustomizationTool.BaseEnums.TOOL_TYPE.IMAGE,
            window.CustomizationTool.BaseEnums.TOOL_TYPE.CHANGE_IMAGE
        ];

        return namesArray.indexOf(type) !== -1;
    };

    this.processJsonModel = function(jsonModel) {
        var processItem = function (item) {
            if (this.isImageToolType(item.type) && !item.path) {
                return new Promise(function (resolve) {
                    this.uploadImage({ src: item.src, name: item.name })
                        .done(function (resp) {
                            if (resp.success === true) {
                                item.path = this.getImageFullPath(resp.uploaded_filename, this.config.resultImagesBaseUrl);
                                delete item.src;
                                resolve(item);
                            } else {
                                resolve(null);
                            }
                        })
                        .fail(function (err) {
                            resolve(null);
                        });
                }.bind(this));
            } else {
                return item;
            }
        }.bind(this);

        var uploadPromises = jsonModel.items.map(function (item) {
            return processItem(item);
        });
        return Promise.all(uploadPromises).then(function (res) {
            jsonModel.items = res.filter(function (item) {
                return item !== null;
            });
            return jsonModel;
        });
    };

    this.exportResult = function(dataArr, toolCallback) {
        var processData = function (dataItem) {
            return new Promise(function (resolve) {
                // process model
                this.processJsonModel(dataItem.model)
                    .then(function (resultModel) {
                        // upload result image if 'src' present
                        jQuery(this.config.errorWrap).hide();
                        if (dataItem.image.path) {
                            resolve({
                                tab: dataItem.tab || null,
                                filename: dataItem.image.path,
                                data: resultModel
                            });
                        } else {
                            var success = false;

                            this.uploadImage(dataItem.image)
                                .done(function (resp) {
                                    success = resp.success;
                                    if (success === true) {
                                        resolve({
                                            tab: dataItem.tab,
                                            filename: resp.uploaded_filename,
                                            data: resultModel
                                        });
                                    } else {
                                        console.error('Request to save image was unsuccessful. Response JSON: ' + window.JSON.stringify(resp));
                                        this.showExportError();
                                        resolve({
                                            tab: dataItem.tab || null,
                                            filename: null,
                                            data: resultModel
                                        });
                                    }
                                })
                                .fail(function () {
                                    this.showExportError();
                                    resolve({
                                        tab: dataItem.tab || null,
                                        filename: null,
                                        data: resultModel
                                    });
                                })
                        }
                    }.bind(this));
            }.bind(this));
        }.bind(this);

        var processPromises = dataArr.map(function (data) {
            return processData(data);
        });

        Promise.all(processPromises).then(function (res) {
            const result = (res || []).filter(function (item) {
                return item !== null && item.filename !== null;
            });
            if (result.length) {
                this.buildExportResult(result);
                jQuery(document).trigger(this.config.completeEventName, [ this.savedData, this ]);
            } else {
                this.clearItem();
            }
            toolCallback();
            this.close(true);
        }.bind(this));
    };

    this.showExportError = function(msg) {
        var msg = 'Request to save image was unsuccessful. Please try again or contact administrator';
        var html = '<ul class="messages"><li class="error-msg"><ul><li>' + msg + '</li></ul></li></ul>';
        jQuery(this.config.errorWrap).html(html).show();
        jQuery(document).trigger(this.config.errorEventName, [ msg, this ]);
    };

    this.base64toBlob = function(b64Data, contentType) {
        contentType = contentType || '';
        var sliceSize = 1024;
        var byteCharacters = atob(b64Data.replace(/^data:image\/(png|jpeg|jpg|svg|svg\+xml);base64,/, ''));
        var bytesLength = byteCharacters.length;
        var slicesCount = Math.ceil(bytesLength / sliceSize);
        var byteArrays = new Array(slicesCount);

        for (var sliceIndex = 0; sliceIndex < slicesCount; ++sliceIndex) {
            var begin = sliceIndex * sliceSize;
            var end = Math.min(begin + sliceSize, bytesLength);

            var bytes = new Array(end - begin);
            for (var offset = begin, i = 0; offset < end; ++i, ++offset) {
                bytes[i] = byteCharacters[offset].charCodeAt(0);
            }
            byteArrays[sliceIndex] = new Uint8Array(bytes);
        }
        return new Blob(byteArrays, { type: contentType });
    };

    this.buildExportResult = function(resp) {
        this.savedData = this.getSavedCustomization(resp);
        jQuery(this.config.resultInp).val(JSON.stringify(this.savedData));

        this.buildResultHtml(this.savedData, false);
    };

    this.buildResultHtml = function(savedData, previewImg) {
        var resultWrap = jQuery(this.config.resultWrap);
        var resultElem = resultWrap.find(this.config.resultElem);
        var hasSavedData = savedData && savedData.total
            && (savedData.models || []).length
            && savedData.models.find(function (dataItem) { return dataItem.filename !== null; });

        if (!hasSavedData) {
            resultWrap.removeClass('has-custom-image');
            resultElem.html('');
            if (!previewImg)
                return;
        }
        resultWrap.addClass(hasSavedData ? 'has-custom-image' : 'has-preview-image');

        var additionalPrice = 0;
        if (hasSavedData && savedData.total) {
            additionalPrice = (this.config.additionalPrice.first || 0) + (savedData.total - 1) * (this.config.additionalPrice.additional || 0);
        }

        var savedImagesHtml = '';
        if (hasSavedData) {
            savedImagesHtml = savedData.models.map(function (dataItem) {
                if (!dataItem.filename)
                    return '';

                return '<div class="thumbnail-container">' +
                    (dataItem.tab && dataItem.tab.title ? ('<div class="thumbnail-caption">' + dataItem.tab.title + '</div>') : '') +
                    '<img src="' + this.getImageFullPath(dataItem.filename, this.config.resultImagesBaseUrl) + '" class="thumbnail" alt="' + dataItem.filename + '" />'
                    + '</div>';
            }.bind(this)).join('');
        } else if (previewImg) {
            savedImagesHtml = '<div class="thumbnail-container">' +
                '<img src="' + previewImg + '" class="thumbnail" alt="" />'
                + '</div>';
        }

        var resultClass = 'selected-images';
        var htmlString =
            '<div class="selected-images deck">' +
            (additionalPrice > 0 ? ('<div class="custom-add-price">Additional Price: +$' + additionalPrice + '</div>') : '') +
            '<div class="col option-col-left">' +
            savedImagesHtml +
            '</div>' +
            '</div>';

        resultElem.children('.' + resultClass).remove();
        resultElem.append(htmlString)
            .children('.' + resultClass).show();
    };

    this.getSavedCustomization = function(result) {
        var savedData = {
            total: 0,
            title: this.getSavedCustomizationTitle(),
            models: []
        };

        for (var i = 0; i < (result || []).length; i++) {
            if (result[i].data && ((result[i].data.items || []).length || result[i].data.background)) {
                savedData.models.push(result[i]);
            }
        }

        savedData.total = savedData.models.length;
        if ((this.config.productOptions || []).length) {
            savedData.productOptions = this.config.productOptions;
        }
        return savedData;
    };

    this.getSavedCustomizationTitle = function() {
        var title = 'Custom Graphic';
        switch (this.config.toolOptions.type) {
            case window.CustomizationTool.BaseEnums.TYPE.SKATEBOARD:
                title = 'Custom Bottom Graphic';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.TOP_GRAPHIC:
                title = 'Custom Top Graphic';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.GRIPTAPE:
                title = 'Custom Griptape';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.TSHIRT:
            case window.CustomizationTool.BaseEnums.TYPE.TSHIRT_BACK:
            case window.CustomizationTool.BaseEnums.TYPE.TSHIRT_FULL:
            case window.CustomizationTool.BaseEnums.TYPE.TSHIRT_FRONT_BACK:
                title = 'Custom T-Shirt Print';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.HOODIE:
            case window.CustomizationTool.BaseEnums.TYPE.HOODIE_BACK:
            case window.CustomizationTool.BaseEnums.TYPE.HOODIE_FULL:
            case window.CustomizationTool.BaseEnums.TYPE.HOODIE_FRONT_BACK:
                title = 'Custom Hoodie Print';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.LONG_SLEEVE:
            case window.CustomizationTool.BaseEnums.TYPE.LONG_SLEEVE_BACK:
            case window.CustomizationTool.BaseEnums.TYPE.LONG_SLEEVE_FULL:
            case window.CustomizationTool.BaseEnums.TYPE.LONG_SLEEVE_FRONT_BACK:
                title = 'Custom Long Sleeve Print';
                break;
            case window.CustomizationTool.BaseEnums.TYPE.PANTS:
                title = 'Custom Cuff Print';
                break;
        }

        return title;
    };

    this.initialize(config);
}
