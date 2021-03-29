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
/******/ 	return __webpack_require__(__webpack_require__.s = 2);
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

/***/ 2:
/*!***********************************************************!*\
  !*** multi ./resources/js/components/admin-quasi-tool.js ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\_Work\DaddiesLaravel\www\resources\js\components\admin-quasi-tool.js */"./resources/js/components/admin-quasi-tool.js");


/***/ })

/******/ });