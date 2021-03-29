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
/******/ 	return __webpack_require__(__webpack_require__.s = 1);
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

/***/ 1:
/*!***********************************************************!*\
  !*** multi ./resources/js/components/admin-data-table.js ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\_Work\DaddiesLaravel\www\resources\js\components\admin-data-table.js */"./resources/js/components/admin-data-table.js");


/***/ })

/******/ });