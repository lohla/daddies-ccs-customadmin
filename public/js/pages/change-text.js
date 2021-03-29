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
/******/ 	return __webpack_require__(__webpack_require__.s = 3);
/******/ })
/************************************************************************/
/******/ ({

/***/ "./resources/js/components/admin-data-table.js":
/*!*****************************************************!*\
  !*** ./resources/js/components/admin-data-table.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

/*
DynamicRows Plugin
See source: https://github.com/debrouchee/dynamicrows
*/
(function ($) {
  $.fn.dynamicRows = function (options) {
    var $obj = $(this);
    var settings = $.extend({
      rows: 'tbody',

      /* Selector of all lines */
      row: 'tr',

      /* Selector of a line */
      minRows: 1,

      /* Minimum visible lines */
      addNewBtn: '[data-add]:not(.disabled)',

      /* Selector for "Add Row" button */
      focusAfterAdd: true,

      /* Focus input element after inserting new row */
      removeBtn: '[data-remove]:not(.disabled)',

      /* Selector for "Remove Row" button */
      startIndex: 0,

      /* Start index of the table elements */
      copyRow: null,

      /* Index of the line to be copied; e.g. 2 */
      copyWithValues: false,

      /* Do not clean values when cloning */
      increment: null,

      /* Selector for auto-numbering the lines */
      formPrefix: '',

      /* Prefix for form elements that are ignored when the names are updated */
      preventRenaming: false,

      /* No renaming of the form elements */
      animation: 'fade',

      /* Animation for add and remove (fade) */
      animationSpeed: 250,

      /* Animation speed for add and remove (fade) */
      beforeAdd: null,

      /* Callback before inserting new row */
      beforeRemove: null,

      /* Callback before removing row */
      beforeFormUpdateNames: null,

      /* Callback before changing the form element names in the new row */
      afterAdd: null,

      /* Callback after inserting new row */
      afterRemove: null
      /* Callback after removing row */

    }, options); // Take data attributes into account

    var data = $obj.data();

    if (_typeof(data) == 'object') {
      $.each(data, function (key, value) {
        var optionName = decamelize(key);

        if (typeof settings[optionName] !== 'undefined') {
          if (typeof value == 'string' && value.length == 0) {
            value = true;
          }

          settings[optionName] = value;
        }
      });
    }

    var $rows = settings.rows ? $(settings.rows, $obj) : $obj;
    init(); // Initialise plugin

    function init() {
      if (settings.addNewBtn) {
        $obj.on('click', settings.addNewBtn, function (obj) {
          obj.preventDefault();
          addRow(this);
        });
      }

      if (settings.removeBtn) {
        $obj.on('click', settings.removeBtn, function (obj) {
          obj.preventDefault();
          removeRow(this);
        });
      }

      $obj.data('dynamicRows', {
        addRow: addRow,
        removeRow: removeRow
      });
    } // Add new row


    function addRow(handle) {
      var $row = $rows.find(settings.row).last();

      if (settings.beforeAdd) {
        var result = settings.beforeAdd($row);
        if (result === false) return false;
      }

      var $rowNew = settings.copyRow ? $(handle).closest(settings.rows).children(settings.row + ':nth-child(' + settings.copyRow + ')').clone(true) : $row.clone(true);

      if (!$rowNew.length) {
        return false;
      }

      cleanFormElems($rowNew, true);

      if (settings.copyWithValues) {
        copyFormElemsValues($row, $rowNew);
      }

      if (settings.animation == 'fade') {
        $rowNew.hide().insertAfter($row).fadeIn(settings.animationSpeed);
      } else {
        $rowNew.insertAfter($row);
      }

      if (!settings.preventRenaming) {
        updateFormNames();
      }

      if (settings.focusAfterAdd) {
        $(':input', $rowNew).first().focus();
      }

      if (settings.afterAdd) {
        settings.afterAdd($rowNew);
      }
    } // Delete row


    function removeRow(handle) {
      var $row = $(handle).closest(settings.row);

      if (settings.beforeRemove) {
        var result = settings.beforeRemove($row);
        if (result === false) return false;
      }

      var rowsCount = $rows.children(settings.row).length;

      if (rowsCount > settings.minRows) {
        var _removeRow = function _removeRow($row) {
          $row.remove();
          $row = null;

          if (!settings.preventRenaming) {
            updateFormNames();
          }
        };

        if (settings.animation == 'fade') {
          $row.fadeOut(settings.animationSpeed, function () {
            _removeRow($row);
          });
        } else {
          _removeRow($row);
        }
      } else {
        cleanFormElems($row);
      }

      if (settings.afterRemove) {
        settings.afterRemove($row);
      }
    } // Adjust the array indexes of the form elements


    function updateFormNames() {
      var current_index = settings.startIndex - 1;
      var name_regex = /(.*?)(\[\d+?\])(?!\[\d+?\])(.*)/g;
      $rows.find(settings.row).each(function () {
        var $row = $(this);

        if (settings.beforeFormUpdateNames) {
          settings.beforeFormUpdateNames($row);
        }

        current_index++;
        $row.find(':input').each(function () {
          $(this).attr('name', function (i, name) {
            if (!name || name === 'undefined') return true;

            if (settings.formPrefix) {
              name = name.substr(settings.formPrefix.length);
              name = 'TMP' + name;
            }

            return name.replace(name_regex, function replacer(match, p1, p2, p3, offset, string) {
              var name_replaced = p1 + '[' + current_index + ']' + p3;

              if (settings.formPrefix) {
                name_replaced = settings.formPrefix + name_replaced.substr(3);
              }

              return name_replaced;
            });
          }).removeAttr('id');
        });

        if (settings.increment) {
          $row.find(settings.increment).html(current_index + 1);
        }
      });
    } // Apply form values from the copied line


    function copyFormElemsValues($row, $row_new) {
      $row.find(':text, textarea, select:not(multiple)').each(function () {
        var $el = $(this);
        var name = $el.attr('name');
        $row_new.find('[name="' + name + '"]').val($el.val());
      });
      $row.find(':checkbox, :radio').each(function () {
        var $el = $(this);
        var name = $el.attr('name');
        $row_new.find('[name="' + name + '"]').prop('checked', $el.prop('checked'));
      });
    } // Reset form values after cloning a row


    function cleanFormElems($row, copy) {
      $('.disabled', $row).removeClass('disabled');
      var $inputs = $row.find(':input');
      if (!$inputs.length) return;
      $inputs.filter('input[type="hidden"]').val('');

      if (!copy || settings.copyWithValues === false) {
        $inputs.each(function () {
          var $input = $(this);
          var type = $input.prop('type');

          switch (type) {
            case 'color':
            case 'date':
            case 'datetime-local':
            case 'email':
            case 'month':
            case 'number':
            case 'password':
            case 'range':
            case 'search':
            case 'tel':
            case 'text':
            case 'time':
            case 'url':
            case 'week':
              $input.val('');
              break;

            case 'select-one':
            case 'select-multiple':
              $input.find('option').prop('selected', false);
              break;

            case 'checkbox':
            case 'radio':
              $input.prop('checked', false);
              break;
          }
        });
      }
    } // Transform 'data-*' attribute name into option name


    function decamelize(str, separator) {
      separator = typeof separator === 'undefined' ? '_' : separator;
      return str.replace(/([a-z\d])([A-Z])/g, '$1' + separator + '$2').replace(/([A-Z]+)([A-Z][a-z\d]+)/g, '$1' + separator + '$2').toLowerCase();
    }
  };
})(jQuery);

/***/ }),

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
    this.initPrepopulating();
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
    /*----- Basic Custom Fields -----*/

  }, {
    key: "initPrepopulating",
    value: function initPrepopulating() {
      var typeField = $('#quasi_canvas_type');
      if (!typeField.length) return;
      var map = {};
      map[this.quasiTool.BaseEnums.TYPE.SKATEBOARD] = {
        'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
        'quasi_init_back_color': '',
        'quasi_show_layers_list': '1',
        'quasi_enable_background': '1',
        'quasi_enable_add_image': '1',
        'quasi_enable_add_text': '1'
      };
      map[this.quasiTool.BaseEnums.TYPE.GRIPTAPE] = {
        'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
        'quasi_init_back_color': '#000000',
        'quasi_show_layers_list': '1',
        'quasi_enable_background': '1',
        'quasi_enable_add_image': '1',
        'quasi_enable_add_text': '1'
      };
      map[this.quasiTool.BaseEnums.TYPE.TSHIRT] = {
        'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
        'quasi_init_back_color': '',
        'quasi_show_layers_list': '0',
        'quasi_enable_background': '1',
        'quasi_enable_add_image': '0',
        'quasi_enable_add_text': '0'
      };
      map[this.quasiTool.BaseEnums.TYPE.PANTS] = {
        'quasi_init_direct': window.CustomizationTool.BaseEnums.DIRECTION.VERTICAL,
        'quasi_init_back_color': '',
        'quasi_show_layers_list': '1',
        'quasi_enable_background': '1',
        'quasi_enable_add_image': '1',
        'quasi_enable_add_text': '1'
      };
      typeField.on('change', function () {
        var typeConf = map[typeField.val()] || {};

        for (var elemID in typeConf) {
          $('#' + elemID).val(typeConf[elemID]);
        }
      });
    }
  }, {
    key: "initCustomFieldEdit",
    value: function initCustomFieldEdit(obj) {
      obj.fields.row = obj.fields.editLink.closest('table.custom-options');
      obj.fields.editLink.on('click', function (e) {
        e.preventDefault();
        var type = this.validateSelectedType();
        if (!type) return;
        var val = this.validateRequiredField(obj.fields.select.attr('id'));
        if (!val) return;
        var config = obj.configFunc(type, obj.fields, obj.data);

        if (config) {
          this.openCustomizationPopup(config, obj.exportFunc.bind(obj));
        }
      }.bind(this));
      obj.fields.select.on('change', function () {
        obj.clearFunc.bind(obj)();
        this.setCustomFieldRequiredClass(obj);
      }.bind(this));
      this.setCustomFieldRequiredClass(obj);
    }
  }, {
    key: "setCustomFieldRequiredClass",
    value: function setCustomFieldRequiredClass(obj) {
      var isRequired = !!obj.fields.select.val();

      for (var fieldsName in obj.fields) {
        if (!obj.fields[fieldsName].is('input')) continue;
        obj.fields[fieldsName].toggleClass('required-entry', isRequired);
      }

      obj.fields.row.toggleClass('no-display', !isRequired);
    }
  }, {
    key: "validateRequiredField",
    value: function validateRequiredField(fieldID) {
      var field = $('#' + fieldID),
          val = field.val();

      if (!val) {
        var label = field.closest('tr').find('td.label').text().trim();
        alert('Please select ' + label + ' first');
        return false;
      }

      return val;
    }
  }, {
    key: "validateSelectedType",
    value: function validateSelectedType() {
      return this.validateRequiredField('quasi_canvas_type');
    }
  }]);

  return AdminQuasiTool;
}();

module.exports = AdminQuasiTool;

/***/ }),

/***/ "./resources/js/pages/change-text.js":
/*!*******************************************!*\
  !*** ./resources/js/pages/change-text.js ***!
  \*******************************************/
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

__webpack_require__(/*! ../components/admin-data-table.js */ "./resources/js/components/admin-data-table.js");

var adminQuasiTool = __webpack_require__(/*! ../components/admin-quasi-tool.js */ "./resources/js/components/admin-quasi-tool.js");

var ChangeTextPage = /*#__PURE__*/function (_adminQuasiTool) {
  _inherits(ChangeTextPage, _adminQuasiTool);

  var _super = _createSuper(ChangeTextPage);

  function ChangeTextPage(form) {
    var _this;

    _classCallCheck(this, ChangeTextPage);

    _this = _super.call(this);
    _this.form = form;
    _this.formFields = {
      editLink: $('.configure-btn', form),
      imgInp: $('input[name="main_image"]', form),
      imgPosX: $('input[name="x"]', form),
      imgPosY: $('input[name="y"]', form),
      imgSizeW: $('input[name="w"]', form),
      imgSizeH: $('input[name="h"]', form),
      lettersGrid: $('#letters-table', form),
      fontFamily: $('input[name="font_family"]', form),
      fontSize: $('input[name="font_size"]', form),
      color: $('input[name="color"]', form),
      styleBold: $('input[name="bold"]', form),
      styleItalic: $('input[name="italic"]', form),
      styleUnderline: $('input[name="underline"]', form),
      previewInp: $('input[name="preview_image"]', form)
    };

    _this.initChangeTextForm();

    _this.initLettersTable();

    return _this;
  }

  _createClass(ChangeTextPage, [{
    key: "initLettersTable",
    value: function initLettersTable() {
      this.formFields.lettersGrid.dynamicRows();
    }
  }, {
    key: "initChangeTextForm",
    value: function initChangeTextForm() {
      this.formFields.imgInp.on('change', function (evt) {
        var inp = this.formFields.imgInp.data('src', null);
        this.formFields.imgPosX.val('');
        this.formFields.imgPosY.val('');
        this.formFields.imgSizeW.val('');
        this.formFields.imgSizeH.val('');

        if (evt.target.files && evt.target.files[0]) {
          var reader = new FileReader();

          reader.onload = function (e) {
            inp.data('src', e.target.result);
            inp.closest('.input-group').find('img').attr('src', e.target.result);
          };

          reader.readAsDataURL(evt.target.files[0]); // convert to base64 string
        }
      }.bind(this));
      this.formFields.editLink.on('click', function (e) {
        e.preventDefault();

        var config = this._getChangeTextToolConfig();

        if (config) {
          this.openCustomizationPopup(config, this._exportChangeTextData.bind(this));
        }
      }.bind(this));
    }
  }, {
    key: "_getChangeTextToolConfig",
    value: function _getChangeTextToolConfig() {
      var letters = [];
      this.formFields.lettersGrid.find('tbody > tr:visible').each(function () {
        var text = $('input[name*=title]', this).val().trim();

        if (text) {
          var x = $('input[name*=x]', this).val().trim(),
              y = $('input[name*=y]', this).val().trim();
          letters.push({
            text: text,
            x: x && !isNaN(parseInt(x)) ? parseInt(x) : null,
            y: y && !isNaN(parseInt(y)) ? parseInt(y) : null
          });
        }
      });

      if (!letters.length) {
        alert('Please add at least one letter');
        return null;
      }

      var style = {
        color: this.formFields.color.val() || null,
        fontFamily: this.formFields.fontFamily.val() || null,
        fontSize: this.formFields.fontSize.val() || null,
        bold: this.formFields.styleBold.val() || false,
        italic: this.formFields.styleItalic.val() || false,
        underline: this.formFields.styleUnderline.val() || false
      };
      var image = null;

      if (this.formFields.imgInp.data('src') || this.formFields.imgInp.attr('data-path')) {
        var imgX = this.formFields.imgPosX.val().trim(),
            imgY = this.formFields.imgPosY.val().trim(),
            imgW = this.formFields.imgSizeW.val().trim(),
            imgH = this.formFields.imgSizeH.val().trim();
        image = {
          path: this.formFields.imgInp.data('src') || this.formFields.imgInp.attr('data-path'),
          size: {
            width: imgW && !isNaN(parseInt(imgW)) ? parseInt(imgW) : null,
            height: imgH && !isNaN(parseInt(imgH)) ? parseInt(imgH) : null
          },
          position: {
            x: imgX && !isNaN(parseInt(imgX)) ? parseInt(imgX) : null,
            y: imgY && !isNaN(parseInt(imgY)) ? parseInt(imgY) : null
          }
        };
      }

      var config = {
        type: this.quasiTool.BaseEnums.TYPE.UNDEFINED,
        admin: {
          title: 'Change Text',
          instructions: "<h4>How to use</h4><p>Step 1. Click &quotChange Text Config&quot in the right sidebar and setup appropriate font parameters.</p><p>Step 2. Drag&amp;drop each letter individually on the main screen.</p><p>Step 3. If you have uploaded image you can click on it and use resize and drag&amp;drop functionality to setup desired image view.</p><p>Step 4. Hit &quotComplete&quot button to save your changes.</p>"
        },
        direction: this.quasiTool.BaseEnums.DIRECTION.VERTICAL,
        background: "",
        faqContent: "",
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
          adminCustomText: {
            "style": style,
            "items": letters,
            "image": image
          }
        },
        items: []
      };
      return config;
    }
  }, {
    key: "_exportChangeTextData",
    value: function _exportChangeTextData(dataArr, toolCallback) {
      var _this2 = this;

      var model = dataArr[0].model.items.find(function (i) {
        return i.type === _this2.quasiTool.BaseEnums.TOOL_TYPE.CUSTOM_TEXT;
      });

      if (model) {
        this.formFields.color.val(model.style.color);
        this.formFields.fontFamily.val(model.style.fontFamily);
        this.formFields.fontSize.val(model.style.fontSize);
        this.formFields.styleBold.val(model.style.bold ? 1 : 0);
        this.formFields.styleItalic.val(model.style.italic ? 1 : 0);
        this.formFields.styleUnderline.val(model.style.underline ? 1 : 0);
        var letterRows = this.formFields.lettersGrid.find('tbody > tr:visible');
        model.items.forEach(function (letter, i) {
          var row = letterRows.eq(i);
          $('input[name*=title]', row).val(letter.text);
          $('input[name*=x]', row).val(letter.x);
          $('input[name*=y]', row).val(letter.y);
        });
      }

      var imgModel = dataArr[0].model.items.find(function (i) {
        return i.type === _this2.quasiTool.BaseEnums.TOOL_TYPE.IMAGE;
      });

      if (imgModel) {
        this.formFields.imgPosX.val(Math.round(imgModel.position.x));
        this.formFields.imgPosY.val(Math.round(imgModel.position.y));
        this.formFields.imgSizeW.val(Math.round(imgModel.size.width * imgModel.scale.x));
        this.formFields.imgSizeH.val(Math.round(imgModel.size.height * imgModel.scale.y));
      }

      this.formFields.previewInp.val(dataArr[0].image.src);
      $('.preview_image_container', this.form).html('<img src="' + dataArr[0].image.src + '" height="250" />');
      toolCallback();
      this.closeCustomizationPopup();
    }
  }]);

  return ChangeTextPage;
}(adminQuasiTool);

(function ($) {
  $(document).ready(function () {
    new ChangeTextPage($('#change-text-form'));
  });
})(jQuery);

/***/ }),

/***/ 3:
/*!*************************************************!*\
  !*** multi ./resources/js/pages/change-text.js ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\_Work\DaddiesLaravel\www\resources\js\pages\change-text.js */"./resources/js/pages/change-text.js");


/***/ })

/******/ });