/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 4);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./resources/js/components/admin-quasi-tool.js":
/*!*****************************************************!*\
  !*** ./resources/js/components/admin-quasi-tool.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var AdminQuasiTool = /*#__PURE__*/function () {
  function AdminQuasiTool() {
    _classCallCheck(this, AdminQuasiTool);

    if (typeof window.CustomizationTool === 'undefined') {
      console.error('Error - Quasi Tool is not initialised on the page');
      return;
    }

    this.quasiTool = window.CustomizationTool;
    this.toolInstance = null;
    this.popup = null;
    this.initPopup();
  }
  /*----- Popup -----*/


  _createClass(AdminQuasiTool, [{
    key: "initPopup",
    value: function initPopup() {
      var wrap = $('<div class="customPopup"></div>'),
          content = $('<div class="customPopup_content"></div>').appendTo(wrap);
      this.popup = {
        coreEl: wrap,
        content: content,
        open: function open() {
          document.body.style.position = 'fixed';
          document.body.style.top = -window.scrollY + 'px';
          jQuery(document.body).append(wrap);
        },
        close: function close() {
          wrap.remove();
          document.body.style.position = '';
          document.body.style.top = '';
        }
      };
    }
  }, {
    key: "openCustomizationPopup",
    value: function openCustomizationPopup(config, exportResultFunc) {
      if (this.toolInstance !== null) {
        this.toolInstance.destroy();
      }

      var toolOpts = {
        el: this.popup.content[0],
        config: config,
        exportResult: exportResultFunc.bind(this),
        closeTool: this.closeCustomizationPopup.bind(this)
      };
      this.popup.open();
      this.toolInstance = new window.CustomizationTool.Main(toolOpts);
    }
  }, {
    key: "closeCustomizationPopup",
    value: function closeCustomizationPopup() {
      this.toolInstance.destroy();
      this.toolInstance = null;
      this.popup.close();
    }
  }]);

  return AdminQuasiTool;
}();

module.exports = AdminQuasiTool;

/***/ }),

/***/ "./resources/js/pages/product-config.js":
/*!**********************************************!*\
  !*** ./resources/js/pages/product-config.js ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Date.prototype.toString.call(Reflect.construct(Date, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

var adminQuasiTool = __webpack_require__(/*! ../components/admin-quasi-tool.js */ "./resources/js/components/admin-quasi-tool.js");
/**
 * Init "Product Configuration" page controls
 * @param {object} form
 * @param {object} toolsConfig
 * @param {object} previewRequest
 */


var ProductConfigPage = /*#__PURE__*/function (_adminQuasiTool) {
  _inherits(ProductConfigPage, _adminQuasiTool);

  var _super = _createSuper(ProductConfigPage);

  function ProductConfigPage(form, toolsConfig, previewRequest) {
    var _this;

    _classCallCheck(this, ProductConfigPage);

    _this = _super.call(this);
    _this.form = form;
    _this.formFields = {
      canvasType: $('#quasi_canvas_type', form),
      direction: $('#quasi_init_direct', form),
      bgColor: $('#quasi_init_back_color', form),
      layersList: $('#quasi_show_layers_list', form),
      bgTool: $('#quasi_enable_background', form),
      exportWithBg: $('#quasi_export_with_background', form),
      addImageTool: $('#quasi_enable_add_image', form),
      addTextTool: $('#quasi_enable_add_text', form),
      cbnTool: $('#quasi_color_by_number', form),
      imageLibTool: $('#quasi_image_library', form),
      collabTool: $('#quasi_special_collab', form),
      changeTextTool: $('#quasi_change_text', form),
      changeImageTool: $('#quasi_change_image', form),
      aiImageTool: $('#quasi_ai_image', form),
      topEnabled: $('#quasi_custom_top_enabled', form),
      topAddImageTool: $('#quasi_top_add_image', form),
      topAddTextTool: $('#quasi_top_add_text', form),
      topImageLibTool: $('#quasi_top_image_library', form),
      topAiImageTool: $('#custom_top_ai_image', form),
      patchesEnabled: $('#patches_enabled', form),
      patchesCanvasType: $('#patches_canvas_type', form),
      patchesBgTool: $('#patches_enable_background', form),
      patchesCustomTool: $('#patches_custom_tool', form),
      patchesLibTool: $('#patches_library_tool', form),
      embroideryEnabled: $('#embroidery_enabled', form),
      embroideryCanvasType: $('#embroidery_canvas_type', form),
      embroideryBgTool: $('#embroidery_enable_background', form),
      embroideryTextTool: $('#embroidery_text_tool', form),
      embroideryIconsTool: $('#embroidery_icons_tool', form)
    };
    _this.toolsConfig = toolsConfig;
    _this.previewRequest = previewRequest;

    _this.initPrepopulating();

    _this.initPreviewButtons();

    _this.initColorByNumber(_this.toolsConfig.colorByNumber);

    _this.initChangeText(_this.toolsConfig.changeText);

    _this.initChangeImage(_this.toolsConfig.changeImage);

    _this.initSimpleToolWithConfig(_this.formFields.imageLibTool);

    _this.initSimpleToolWithConfig(_this.formFields.aiImageTool);

    _this.initSimpleToolWithConfig(_this.formFields.topImageLibTool);

    _this.initSimpleToolWithConfig(_this.formFields.topAiImageTool);

    _this.initSimpleToolWithConfig(_this.formFields.patchesLibTool);

    _this.initSimpleToolWithConfig(_this.formFields.embroideryTextTool);

    _this.initSimpleToolWithConfig(_this.formFields.embroideryIconsTool);

    return _this;
  }
  /*----- Basic Custom Fields -----*/


  _createClass(ProductConfigPage, [{
    key: "initPrepopulating",
    value: function initPrepopulating() {
      var _this2 = this;

      var typeField = this.formFields.canvasType;
      var map = {};
      map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '',
        layersList: '1',
        bgTool: '1',
        addImageTool: '1',
        addTextTool: '1',
        exportWithBg: true
      };
      map[this.quasiTool.BaseEnums.TYPE.CRUISER] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
      map[this.quasiTool.BaseEnums.TYPE.MINIDECK] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
      map[this.quasiTool.BaseEnums.TYPE.DROP_THROUGH] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
      map[this.quasiTool.BaseEnums.TYPE.PINTAIL] = map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD];
      map[this.quasiTool.BaseEnums.TYPE.GRIPTAPE] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '#000000',
        layersList: '1',
        bgTool: '1',
        addImageTool: '1',
        addTextTool: '1',
        exportWithBg: true
      };
      map[this.quasiTool.BaseEnums.TYPE.TSHIRT] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '',
        layersList: '1',
        bgTool: '1',
        addImageTool: '0',
        addTextTool: '0',
        exportWithBg: false
      };
      map[this.quasiTool.BaseEnums.TYPE.TSHIRT_BACK] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
      map[this.quasiTool.BaseEnums.TYPE.TSHIRT_FULL] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
      map[this.quasiTool.BaseEnums.TYPE.TSHIRT_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.TSHIRT];
      map[this.quasiTool.BaseEnums.TYPE.HOODIE] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '',
        layersList: '1',
        bgTool: '1',
        addImageTool: '0',
        addTextTool: '0',
        exportWithBg: false
      };
      map[this.quasiTool.BaseEnums.TYPE.HOODIE_BACK] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
      map[this.quasiTool.BaseEnums.TYPE.HOODIE_FULL] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
      map[this.quasiTool.BaseEnums.TYPE.HOODIE_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.HOODIE];
      map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '',
        layersList: '1',
        bgTool: '1',
        addImageTool: '0',
        addTextTool: '0',
        exportWithBg: false
      };
      map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_BACK] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
      map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_FULL] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
      map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_FRONT_BACK] = map[this.quasiTool.BaseEnums.TYPE.LONG_SLEEVE];
      map[this.quasiTool.BaseEnums.TYPE.PANTS] = {
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        bgColor: '',
        layersList: '1',
        bgTool: '1',
        addImageTool: '1',
        addTextTool: '1',
        exportWithBg: true
      };
      typeField.on('change', function () {
        var typeConf = map[typeField.val()] || {};

        for (var fieldName in typeConf) {
          var formField = _this2.formFields[fieldName];

          if (formField.is('input[type="checkbox"]')) {
            formField.attr('checked', typeConf[fieldName]);
          } else {
            formField.val(typeConf[fieldName]);
          }
        }
      }); // Top Graphic

      this.formFields.topEnabled.on('change', function () {
        var enabled = _this2.formFields.topEnabled.val();

        _this2.formFields.topAddImageTool.val(enabled);

        _this2.formFields.topAddTextTool.val(enabled);

        if (!enabled || enabled !== '1') {
          _this2.formFields.topImageLibTool.val("").trigger('change');

          _this2.formFields.topAiImageTool.val("").trigger('change');
        }
      }); // Patches

      this.formFields.patchesEnabled.on('change', function () {
        var enabled = _this2.formFields.patchesEnabled.val();

        _this2.formFields.patchesBgTool.val(enabled);

        _this2.formFields.patchesCustomTool.val(enabled);

        if (!enabled || enabled !== '1') {
          _this2.formFields.patchesCanvasType.val("").trigger('change');

          _this2.formFields.patchesLibTool.val("").trigger('change');
        } else {
          if (!_this2.formFields.patchesCanvasType.val()) {
            var firstType = _this2.formFields.patchesCanvasType.children().eq(1);

            _this2.formFields.patchesCanvasType.val(firstType.val());
          }
        }
      }); // Embroidery

      this.formFields.embroideryEnabled.on('change', function () {
        var enabled = _this2.formFields.embroideryEnabled.val();

        _this2.formFields.embroideryBgTool.val(enabled);

        _this2.formFields.embroideryTextTool.val(enabled).trigger('change');

        if (!enabled || enabled !== '1') {
          _this2.formFields.embroideryCanvasType.val("").trigger('change');

          _this2.formFields.embroideryIconsTool.val("").trigger('change');
        } else {
          if (!_this2.formFields.embroideryCanvasType.val()) {
            var firstType = _this2.formFields.embroideryCanvasType.children().eq(1);

            _this2.formFields.embroideryCanvasType.val(firstType.val());
          }
        }
      });
    }
  }, {
    key: "initPreviewButtons",
    value: function initPreviewButtons() {
      var _this3 = this;

      $('a.show-preview-btn', this.form).on('click', function (e) {
        e.preventDefault();
        var btn = $(e.currentTarget);
        var isTopGraphic = btn.data('tool-type') === 'top-graphic';
        var fieldToCheck = isTopGraphic ? _this3.formFields.topEnabled : _this3.formFields.canvasType;

        if (_this3.validateRequiredField(fieldToCheck)) {
          _this3.openQuasiPreview(isTopGraphic, btn);
        }
      });
    }
  }, {
    key: "initCustomFieldEdit",
    value: function initCustomFieldEdit(obj) {
      var _this4 = this;

      obj.fields.row = obj.fields.select.next('.quasi-tool-config');
      obj.fields.select.on('change', function () {
        if (obj.clearFunc) {
          obj.clearFunc(obj);
        }

        _this4.setCustomFieldRequiredClass(obj);
      });

      if (obj.fields.editLink) {
        obj.fields.editLink.on('click', function (e) {
          e.preventDefault();

          var type = _this4.validateSelectedType();

          if (!type) return;

          var val = _this4.validateRequiredField(obj.fields.select);

          if (!val) return;
          var config = obj.configFunc(type, obj.fields, obj.data);

          if (config) {
            _this4.openCustomizationPopup(config, function (dataArr, toolCallback) {
              obj.exportFunc(obj, dataArr, toolCallback);
            });
          }
        });
      }

      this.setCustomFieldRequiredClass(obj);
    }
  }, {
    key: "setCustomFieldRequiredClass",
    value: function setCustomFieldRequiredClass(obj) {
      var isRequired = !!obj.fields.select.val();

      for (var fieldsName in obj.fields) {
        if (!obj.fields[fieldsName].is('input')) continue;
        isRequired ? obj.fields[fieldsName].attr('required', '') : obj.fields[fieldsName].removeAttr('required');
      }

      obj.fields.row.toggleClass('visually-hidden', !isRequired);
    }
  }, {
    key: "validateRequiredField",
    value: function validateRequiredField(field) {
      var val = field.val();

      if (!val || field.is('select') && val === '0') {
        var label = $('label[for="' + field.attr('id') + '"]', this.form).text();
        window.messageModal('alert', {
          message: 'Please select "' + label + '" first'
        });
        return false;
      }

      return val;
    }
  }, {
    key: "validateSelectedType",
    value: function validateSelectedType() {
      return this.validateRequiredField(this.formFields.canvasType);
    }
    /*----- Quasi Preview -----*/

  }, {
    key: "openQuasiPreview",
    value: function openQuasiPreview(isTopGraphic, btn) {
      var _this5 = this;

      var spinner = $('.spinner-border', btn);
      var formData = new FormData(this.form[0]);
      formData["delete"]('_method');

      if (isTopGraphic) {
        formData.append('isTopGraphic', isTopGraphic);
      }

      $.ajax({
        type: 'POST',
        url: this.previewRequest.url,
        data: formData,
        cache: false,
        processData: false,
        contentType: false,
        dataType: "json",
        headers: this.previewRequest.headers || {},
        beforeSend: function beforeSend() {
          spinner.removeClass('d-none');
        },
        success: function success(config) {
          config.items = [];

          if (config.tools.backgroundSelector && config.tools.backgroundSelector.type === _this5.quasiTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.CUSTOM) {
            config.tools.backgroundSelector.type = _this5.quasiTool.BaseEnums.BACKGROUND_SELECTOR_TYPE.SIMPLE;
          }

          if (!config.background) {
            config.background = '#ffffff';
          }

          _this5.openCustomizationPopup(config, function (dataArr, toolCallback) {
            toolCallback();

            _this5.closeCustomizationPopup();
          });
        },
        error: function error(err) {
          var errorMsg = "Can't open preview. ";

          if (err.responseJSON && err.responseJSON.message) {
            errorMsg += 'Details: ' + err.responseJSON.message;
          } else {
            errorMsg += 'Please try again later or contact administrator.';
          }

          window.messageModal('alert', {
            message: errorMsg
          });
        },
        complete: function complete() {
          spinner.addClass('d-none');
        }
      });
    }
    /*----- Image Library, Special Collab -----*/

  }, {
    key: "initSimpleToolWithConfig",
    value: function initSimpleToolWithConfig(selectElem) {
      var obj = {
        fields: {
          select: selectElem
        },
        data: {}
      };
      this.initCustomFieldEdit(obj);
    }
    /*----- Color By Number -----*/

  }, {
    key: "initColorByNumber",
    value: function initColorByNumber(data) {
      var _this6 = this;

      var container = this.formFields.cbnTool.closest('.form-group');
      var obj = {
        fields: {
          select: this.formFields.cbnTool,
          editLink: $('.configure-link', container),
          posX: $('#color_by_number_x', container),
          posY: $('#color_by_number_y', container),
          sizeW: $('#color_by_number_w', container),
          sizeH: $('#color_by_number_h', container)
        },
        preview: {
          imgInp: $('#quasi_preview_image', container),
          showCheckbox: $('#quasi_show_preview_image_check', container)
        },
        data: data,
        configFunc: this._getColorByNumberConfig.bind(this),
        clearFunc: this._clearColorByNumber.bind(this),
        exportFunc: this._exportColorByNumber.bind(this)
      };
      this.initCustomFieldEdit(obj); // show "Use as Initial Preview Image" for T-Shirt|Hoodie|Long-Sleeve only

      var changeTypeFunc = function changeTypeFunc() {
        var type = _this6.formFields.canvasType.val(),
            checkboxRow = obj.preview.showCheckbox.parent(),
            checkboxVis = type === _this6.quasiTool.BaseEnums.TYPE.TSHIRT || type === _this6.quasiTool.BaseEnums.TYPE.HOODIE || type === _this6.quasiTool.BaseEnums.TYPE.LONG_SLEEVE || type === _this6.quasiTool.BaseEnums.TYPE.TSHIRT_BACK || type === _this6.quasiTool.BaseEnums.TYPE.HOODIE_BACK || type === _this6.quasiTool.BaseEnums.TYPE.LONG_SLEEVE_BACK;

        checkboxRow.toggleClass('visually-hidden', !checkboxVis);

        if (!checkboxVis) {
          obj.preview.showCheckbox.attr('checked', null).trigger('change');
        }
      };

      this.formFields.canvasType.on('change', changeTypeFunc);
      changeTypeFunc();
    }
  }, {
    key: "_getColorByNumberConfig",
    value: function _getColorByNumberConfig(type, fields, data) {
      var inpVal = fields.select.val();
      var baseImg = null;

      if ((data || {}).hasOwnProperty(inpVal)) {
        baseImg = data[inpVal].data.baseImage.path || null;
      }

      if (!baseImg) {
        window.messageModal('alert', {
          message: 'Config for selected Color by Number Tool is invalid'
        });
        return null;
      }

      var posX = parseInt(fields.posX.val());
      var posY = parseInt(fields.posY.val());
      var sizeW = parseInt(fields.sizeW.val());
      var sizeH = parseInt(fields.sizeH.val());
      var config = {
        type: type,
        admin: {
          title: "Color By Number",
          instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup desired image view</p><p>Step 2. Hit &quotComplete&quot button to save your changes.</p>"
        },
        direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        background: this.formFields.bgColor.val() || '',
        tools: {
          artboardDirection: false,
          layersList: false,
          backgroundSelector: null,
          addImage: false,
          addText: false,
          colorByNumber: false,
          itemsLibrary: false,
          collabConfig: false,
          artistSeries: false,
          customText: false,
          customImageChange: false,
          adminImages: [{
            name: "Color By Number",
            path: baseImg,
            position: !isNaN(posX) && !isNaN(posY) ? {
              x: posX,
              y: posY
            } : null,
            size: !isNaN(sizeW) && !isNaN(sizeH) ? {
              width: sizeW,
              height: sizeH
            } : null,
            zIndex: 0
          }]
        },
        items: []
      };
      return config;
    }
  }, {
    key: "_clearColorByNumber",
    value: function _clearColorByNumber(obj) {
      obj.fields.posX.val('');
      obj.fields.posY.val('');
      obj.fields.sizeW.val('');
      obj.fields.sizeH.val('');
      obj.preview.imgInp.val('');
      obj.preview.showCheckbox.attr('checked', null).trigger('change');
    }
  }, {
    key: "_exportColorByNumber",
    value: function _exportColorByNumber(obj, data, toolCallback) {
      var dataArr = (data || {}).productData;
      var model = (dataArr || [])[0].model.items[0];
      var size = {
        width: model.size.width * model.scale.x,
        height: model.size.height * model.scale.y
      };
      obj.fields.posX.val(parseInt(model.position.x));
      obj.fields.posY.val(parseInt(model.position.y));
      obj.fields.sizeW.val(parseInt(size.width));
      obj.fields.sizeH.val(parseInt(size.height));
      obj.preview.imgInp.val(dataArr[0].images[0].src);
      toolCallback();
      this.closeCustomizationPopup();
    }
    /*----- Change Text -----*/

  }, {
    key: "initChangeText",
    value: function initChangeText(data) {
      var container = this.formFields.changeTextTool.closest('.form-group');
      var obj = {
        fields: {
          select: this.formFields.changeTextTool,
          editLink: $('.configure-link', container),
          offsetX: $('#change_text_x', container),
          offsetY: $('#change_text_y', container),
          scale: $('#change_text_scale', container)
        },
        data: data,
        configFunc: this._getChangeTextConfig.bind(this),
        clearFunc: this._clearChangeText.bind(this),
        exportFunc: this._exportChangeText.bind(this)
      };
      this.initCustomFieldEdit(obj);
    }
  }, {
    key: "_getChangeTextConfig",
    value: function _getChangeTextConfig(type, fields, data) {
      var inpVal = fields.select.val();
      var previewImg = null;

      if ((data || {}).hasOwnProperty(inpVal)) {
        previewImg = data[inpVal].params.preview || null;
      }

      if (!previewImg) {
        window.messageModal('alert', {
          message: 'Config for selected Change Text Tool is invalid'
        });
        return null;
      }

      var posX = parseInt(fields.offsetX.val());
      var posY = parseInt(fields.offsetY.val());
      var scale = parseFloat(fields.scale.val()) || 1;
      var initSize = this.quasiTool.BaseEnums.STAGE.UNDEFINED.SIZE_INIT;
      var config = {
        type: type,
        admin: {
          title: "Change Text",
          instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup desired image view</p><p>Step 2. Hit &quotComplete&quot button to save your changes.</p>"
        },
        direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        background: this.formFields.bgColor.val() || '',
        tools: {
          artboardDirection: false,
          layersList: false,
          backgroundSelector: null,
          addImage: false,
          addText: false,
          colorByNumber: false,
          itemsLibrary: false,
          collabConfig: false,
          artistSeries: false,
          customText: false,
          customImageChange: false,
          adminImages: [{
            name: "Change Text",
            path: previewImg,
            position: !isNaN(posX) && !isNaN(posY) ? {
              x: posX,
              y: posY
            } : null,
            size: initSize,
            scale: !isNaN(scale) && scale !== 0 ? {
              x: scale,
              y: scale
            } : null,
            zIndex: 0
          }]
        },
        items: []
      };
      return config;
    }
  }, {
    key: "_clearChangeText",
    value: function _clearChangeText(obj) {
      obj.fields.offsetX.val('');
      obj.fields.offsetY.val('');
      obj.fields.scale.val('');
    }
  }, {
    key: "_exportChangeText",
    value: function _exportChangeText(obj, data, toolCallback) {
      var dataArr = (data || {}).productData;
      var model = dataArr[0].model.items[0];
      obj.fields.offsetX.val(parseInt(model.position.x));
      obj.fields.offsetY.val(parseInt(model.position.y));
      obj.fields.scale.val(parseFloat(model.scale.x).toFixed(3));
      toolCallback();
      this.closeCustomizationPopup();
    }
    /*----- Change Image -----*/

  }, {
    key: "initChangeImage",
    value: function initChangeImage(data) {
      var container = this.formFields.changeImageTool.closest('.form-group');
      var obj = {
        fields: {
          select: this.formFields.changeImageTool,
          editLink: $('.configure-link', container),
          framePosX: $('#change_image_fx', container),
          framePosY: $('#change_image_fy', container),
          frameSizeW: $('#change_image_fw', container),
          frameSizeH: $('#change_image_fh', container),
          imagePosX: $('#change_image_ix', container),
          imagePosY: $('#change_image_iy', container),
          imageSizeW: $('#change_image_iw', container),
          imageSizeH: $('#change_image_ih', container)
        },
        data: data,
        configFunc: this._getChangeImageConfig.bind(this),
        clearFunc: this._clearChangeImage.bind(this),
        exportFunc: this._exportChangeImage.bind(this)
      };
      this.initCustomFieldEdit(obj);
    }
  }, {
    key: "_getChangeImageConfig",
    value: function _getChangeImageConfig(type, fields, data) {
      var inpVal = fields.select.val();
      var frameImg = null,
          image = null;

      if ((data || {}).hasOwnProperty(inpVal)) {
        frameImg = data[inpVal].framePath || null;
        image = data[inpVal].image || null;
      }

      if (!frameImg || !image) {
        window.messageModal('alert', {
          message: 'Config for selected Change Image Tool is invalid'
        });
        return null;
      }

      var framePosX = parseInt(fields.framePosX.val());
      var framePosY = parseInt(fields.framePosY.val());
      var frameSizeW = parseInt(fields.frameSizeW.val());
      var frameSizeH = parseInt(fields.frameSizeH.val());
      var imagePosX = parseInt(fields.imagePosX.val());
      var imagePosY = parseInt(fields.imagePosY.val());
      var imageSizeW = parseInt(fields.imageSizeW.val());
      var imageSizeH = parseInt(fields.imageSizeH.val());
      var config = {
        type: type,
        admin: {
          title: "Change Image",
          instructions: "<h4>How to use</h4><p>Step 1. Use resize and drag&amp;drop functionality to setup frame size and placement</p><p>Step 2. Click on image inside of a frame and resize/move it to setup desired view</p><p>Step 3. Hit &quotComplete&quot button to save your changes.</p>"
        },
        direction: this.formFields.direction.val() || this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        background: this.formFields.bgColor.val() || '',
        tools: {
          artboardDirection: false,
          layersList: true,
          backgroundSelector: null,
          addImage: false,
          addText: false,
          colorByNumber: false,
          itemsLibrary: false,
          collabConfig: false,
          artistSeries: false,
          customText: false,
          customImageChange: false,
          adminImages: [{
            name: "Frame",
            path: frameImg,
            position: !isNaN(framePosX) && !isNaN(framePosY) ? {
              x: framePosX,
              y: framePosY
            } : null,
            size: !isNaN(frameSizeW) && !isNaN(frameSizeH) ? {
              width: frameSizeW,
              height: frameSizeH
            } : null,
            zIndex: 1
          }, {
            name: "Image",
            path: image,
            position: !isNaN(imagePosX) && !isNaN(imagePosY) ? {
              x: imagePosX,
              y: imagePosY
            } : null,
            size: !isNaN(imageSizeW) && !isNaN(imageSizeH) ? {
              width: imageSizeW,
              height: imageSizeH
            } : null,
            zIndex: 0
          }]
        },
        items: []
      };
      return config;
    }
  }, {
    key: "_clearChangeImage",
    value: function _clearChangeImage(obj) {
      obj.fields.framePosX.val('');
      obj.fields.framePosY.val('');
      obj.fields.frameSizeW.val('');
      obj.fields.frameSizeH.val('');
      obj.fields.imagePosX.val('');
      obj.fields.imagePosY.val('');
      obj.fields.imageSizeW.val('');
      obj.fields.imageSizeH.val('');
    }
  }, {
    key: "_exportChangeImage",
    value: function _exportChangeImage(obj, data, toolCallback) {
      var dataArr = (data || {}).productData;
      var items = dataArr[0].model.items || [];

      for (var i = 0; i < items.length; i++) {
        var model = dataArr[0].model.items[i];
        var size = {
          width: model.size.width * model.scale.x,
          height: model.size.height * model.scale.y
        };
        var fieldPref = model.name.toLowerCase();
        obj.fields[fieldPref + 'PosX'].val(parseInt(model.position.x));
        obj.fields[fieldPref + 'PosY'].val(parseInt(model.position.y));
        obj.fields[fieldPref + 'SizeW'].val(parseInt(size.width));
        obj.fields[fieldPref + 'SizeH'].val(parseInt(size.height));
      }

      toolCallback();
      this.closeCustomizationPopup();
    }
  }]);

  return ProductConfigPage;
}(adminQuasiTool);

window.ProductConfigPage = ProductConfigPage;

/***/ }),

/***/ 4:
/*!****************************************************!*\
  !*** multi ./resources/js/pages/product-config.js ***!
  \****************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! /Users/alexandrahoncharenko/work/daddies/www/resources/js/pages/product-config.js */"./resources/js/pages/product-config.js");


/***/ })

/******/ });