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
      removeAllBtn: '[data-remove-all]:not(.disabled)',

      /* Selector for "Remove All Rows" button */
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
      beforeRemoveAll: null,

      /* Callback before removing all rows */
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

      if (settings.removeAllBtn) {
        $obj.on('click', settings.removeAllBtn, function (obj) {
          obj.preventDefault();
          removeAllRows(this);
        });
      }

      $obj.data('dynamicRows', {
        addRow: addRow,
        removeRow: removeRow,
        getRows: function getRows() {
          return $rows.find(settings.row);
        }
      });
    } // Add new row


    function addRow() {
      var $rowToCopy = settings.copyRow ? $rows.find(settings.copyRow).first() : $rows.find(settings.row).last();
      var $rowNew = $rowToCopy.clone(true);

      if (!$rowNew.length) {
        return false;
      }

      if (settings.beforeAdd) {
        var result = settings.beforeAdd($rowNew);
        if (result === false) return false;
      }

      cleanFormElems($rowNew, true);

      if (settings.copyWithValues) {
        copyFormElemsValues($rowToCopy, $rowNew);
      }

      if (settings.animation == 'fade') {
        $rowNew.hide().appendTo($rows).fadeIn(settings.animationSpeed);
      } else {
        $rowNew.appendTo($rows);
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

      return $rowNew;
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
    } // Delete all rows


    function removeAllRows() {
      if (settings.beforeRemoveAll) {
        var result = settings.beforeRemoveAll();
        if (result === false) return false;
      }

      var rowsCount = $rows.children(settings.row).length;

      for (var i = rowsCount - 1; i >= settings.minRows; i--) {
        removeRow($rows.find(settings.row).eq(i));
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

    return $obj.data('dynamicRows');
  };
})(jQuery);

/***/ }),

/***/ "./resources/js/components/files-uploader.js":
/*!***************************************************!*\
  !*** ./resources/js/components/files-uploader.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

/*
* FileUploader Plugin
*/
(function ($) {
  /**
   * @param {object|string} options
   * @returns {object}
   */
  $.fn.fileUploader = function (options) {
    var defaults = {
      queueElem: null,
      dropzoneElem: null,
      files: [],
      fieldName: 'file',
      extraFields: {},
      sizeLimit: 0,
      filesLimit: 0,
      ajaxOptions: {
        url: '',
        method: 'post',
        responseType: 'json',
        headers: {},
        timeout: null
      },
      autostart: false,
      i18n: {
        upload: 'Upload',
        abort: 'Abort',
        remove: 'Remove',
        complete: 'Complete',
        error: 'Error',
        errorFilesLimit: 'The number of selected files exceeds the limit (%filesLimit%)',
        errorSizeLimit: 'File "%fileName%" exceeds the size limit (%sizeLimit%)',
        errorFileType: 'File "%fileName%" is incorrect',
        errorOldBrowser: 'Your browser can not upload files. Update to the latest version'
      },
      templateFile: '<tr id="fileup-[INPUT_ID]-[FILE_NUM]" class="fileup-file [TYPE] bg-light border-bottom">' + '<td class="fileup-preview" width="100">' + '<img src="[PREVIEW_SRC]" class="fileup-img img-thumbnail w-100" alt="[NAME]"/>' + '</td>' + '<td class="fileup-container px-3">' + '<div class="fileup-description">' + '<span class="fileup-name h6">[NAME]</span> (<span class="fileup-size small">[SIZE_HUMAN]</span>)' + '</div>' +
      /*'<div class="fileup-controls">' +
          '<span class="fileup-upload" onclick="$.fileup(\'[INPUT_ID]\', \'upload\', \'[FILE_NUM]\');">[UPLOAD]</span>' +
          '<span class="fileup-abort" onclick="$.fileup(\'[INPUT_ID]\', \'abort\', \'[FILE_NUM]\');" style="display:none">[ABORT]</span>' +
      '</div>' +*/
      '<div class="fileup-progress progress mt-2">' + '<div class="fileup-progress-bar progress-bar bg-info"></div>' + '</div>' + '<div class="fileup-result"></div>' + '</td>' + '<td class="fileup-action">' + '<button type="button" class="fileup-remove close" data-file-num="[FILE_NUM]" title="[REMOVE]"><span aria-hidden="true">&times;</span></button>' + '</td>' + '</tr>',
      onSelect: function onSelect(file) {},
      onRemove: function onRemove(filesObj, total, index) {},
      onBeforeStart: function onBeforeStart(fileObj, xhr) {},
      onBeforeRender: function onBeforeRender() {},
      onAfterRender: function onAfterRender() {},
      onStart: function onStart(fileObj) {},
      onStartSystem: function onStartSystem(fileObj) {
        $('.fileup-result', fileObj.itemElem).html('');
        $('.fileup-progress-bar', fileObj.itemElem).css('width', 0);
      },
      onProgress: function onProgress(fileObj, ProgressEvent) {
        if (ProgressEvent.lengthComputable) {
          var percent = Math.ceil(ProgressEvent.loaded / ProgressEvent.total * 100);
          $('.fileup-progress-bar', fileObj.itemElem).css('width', percent + "%");
        }
      },
      onSuccess: function onSuccess(fileObj, response) {},
      onError: function onError(fileObj, event, response) {},
      onErrorSystem: function onErrorSystem(fileObj, event, response) {
        switch (event) {
          case 'files_limit':
            var message = settings.i18n.errorFilesLimit;
            window.messageModal('alert', {
              message: message.replace(/%filesLimit%/g, settings.filesLimit)
            });
            break;

          case 'size_limit':
            var size = formatHuman(settings.sizeLimit);
            var message = settings.i18n.errorSizeLimit;
            message = message.replace(/%sizeLimit%/g, size);
            message = message.replace(/%fileName%/g, file.name);
            window.messageModal('alert', {
              message: message
            });
            break;

          case 'file_type':
            var message = settings.i18n.errorFileType;
            window.messageModal('alert', {
              message: message.replace(/%fileName%/g, file.name)
            });
            break;

          case 'bad_status':
          case 'error_load':
            //$file.find('.fileup-controls .fileup-abort').hide();
            //$file.find('.fileup-controls .fileup-upload').show();
            $('.fileup-result', fileObj.itemElem).html('<span class="text-danger">' + settings.i18n.error + (response && response.message ? ': <small>' + response.message + '</small>' : '') + '</span>');
            break;

          case 'old_browser':
            window.messageModal('alert', {
              message: settings.i18n.errorOldBrowser
            });
            break;
        }
      },
      onAbort: function onAbort(fileObj) {},
      onAbortSystem: function onAbortSystem(fileObj) {
        //$('.fileup-abort', fileObj.itemElem).hide();
        //$('.fileup-upload', fileObj.itemElem).show();
        $('.fileup-result', fileObj.itemElem).html('');
      },
      onTimeout: function onTimeout(fileObj) {},
      onTimeoutSystem: function onTimeoutSystem(fileObj) {
        //$('.fileup-abort', fileObj.itemElem).hide();
        //$('.fileup-upload', fileObj.itemElem).show();
        $('.fileup-result', fileObj.itemElem).html('');
      },
      onFinish: function onFinish(fileObj) {},
      onSuccessSystem: function onSuccessSystem(fileObj, response) {
        //$('.fileup-abort', fileObj.itemElem).hide();
        //$('.fileup-upload', fileObj.itemElem).hide();
        $('.fileup-result', fileObj.itemElem).html('<span class="text-success">' + settings.i18n.complete + '</span>');
      },
      onDragOver: function onDragOver(event) {
        event.stopPropagation();
        event.preventDefault();
        (event.dataTransfer || event.originalEvent.dataTransfer).dropEffect = 'copy';
      },
      onDragLeave: function onDragLeave(event) {},
      onDragEnd: function onDragEnd(event) {},
      onDragEnter: function onDragEnter(event) {
        event.stopPropagation();
        event.preventDefault();
        (event.dataTransfer || event.originalEvent.dataTransfer).dropEffect = 'copy';
      }
    };
    var events = {
      addEvent: function addEvent(name, callback) {
        var stack = dataObj.events[name] || [];
        stack.push(callback);
        dataObj.events[name] = stack;
      },
      removeEvents: function removeEvents(name) {
        dataObj.events[name] = [];
      },
      callEvent: function callEvent(name, args) {
        var result = true,
            event_result;

        if (dataObj.events[name]) {
          for (var i = 0; i < dataObj.events[name].length; i++) {
            if (typeof dataObj.events[name][i] === 'function') {
              if (args) {
                event_result = dataObj.events[name][i].apply($inp, args);

                if (result && event_result === false) {
                  result = false;
                }
              } else {
                event_result = dataObj.events[name][i].apply($inp);

                if (result && event_result === false) {
                  result = false;
                }
              }
            }
          }
        }

        return result;
      }
    };
    var eventRegister = {
      select: function select(callback) {
        events.addEvent('select', callback);
        return eventRegister;
      },
      remove: function remove(callback) {
        events.addEvent('remove', callback);
        return eventRegister;
      },
      beforeStart: function beforeStart(callback) {
        events.addEvent('beforeStart', callback);
        return eventRegister;
      },
      start: function start(callback) {
        events.addEvent('start', callback);
        return eventRegister;
      },
      progress: function progress(callback) {
        events.addEvent('progress', callback);
        return eventRegister;
      },
      success: function success(callback) {
        events.addEvent('success', callback);
        return eventRegister;
      },
      error: function error(callback) {
        events.addEvent('error', callback);
        return eventRegister;
      },
      abort: function abort(callback) {
        events.addEvent('abort', callback);
        return eventRegister;
      },
      timeout: function timeout(callback) {
        events.addEvent('timeout', callback);
        return eventRegister;
      },
      dragOver: function dragOver(callback) {
        events.addEvent('dragOver', callback);
        return eventRegister;
      },
      dragLeave: function dragLeave(callback) {
        events.addEvent('dragLeave', callback);
        return eventRegister;
      },
      dragEnd: function dragEnd(callback) {
        events.addEvent('dragEnd', callback);
        return eventRegister;
      },
      dragEnter: function dragEnter(callback) {
        events.addEvent('dragEnter', callback);
        return eventRegister;
      }
    };
    var FILE_STATUS = {
      initial: 'stand_by',
      loading: 'loading',
      loaded: 'loaded'
    };
    var methods = {
      /**
       * Get total number of files
       */
      getTotalNumber: function getTotalNumber() {
        return Object.keys(dataObj.files).length;
      },

      /**
       * Add new file to the queue
       * @param file
       */
      appendFile: function appendFile(file) {
        _appendFile(file);
      },

      /**
       * Upload all queue files
       */
      uploadAll: function uploadAll() {
        $.each(dataObj.files, function (key, fileObj) {
          if (fileObj.status === FILE_STATUS.initial) {
            uploadFile(fileObj);
          }
        });
      },

      /**
       * Upload queue file by index
       * @param index
       */
      upload: function upload(index) {
        if (_typeof(dataObj.files[index]) === 'object') {
          uploadFile(dataObj.files[index]);
        }
      },

      /**
       * Remove all queue files
       */
      removeAll: function removeAll() {
        var total = methods.getTotalNumber();

        if (events.callEvent('remove', [dataObj.files, total, '*']) === false) {
          return;
        }

        if ($queue && $queue.length) {
          $queue.children().fadeOut('fast', function () {
            $(this).remove();
          });
        }

        dataObj.files = {};
      },

      /**
       * Remove queue file by index
       * @param index
       */
      remove: function remove(index) {
        var fileObj = dataObj.files[index];

        if (_typeof(fileObj) === 'object') {
          var total = methods.getTotalNumber();

          if (events.callEvent('remove', [[fileObj], total, index]) === false) {
            return;
          }

          fileObj.itemElem.fadeOut('fast', function () {
            $(this).remove();
          });
          delete dataObj.files[index];
        }
      },

      /**
       * Remove all events
       * @param name
       */
      removeEvents: function removeEvents(name) {
        events.removeEvents(name);
      },

      /**
       * Cancel uploading
       * @param index
       */
      abort: function abort(index) {
        if (index === null) {
          $.each(dataObj.files, function (key, fileObj) {
            fileObj.xhr.abort();
          });
        } else if (_typeof(dataObj.files[index]) === 'object') {
          dataObj.files[index].xhr.abort();
        }
      }
    };
    var settings = $.extend(true, defaults, options);
    var dataObj = {
      files: {},
      nextID: 0,
      events: {}
    };
    var $inp = $(this);
    var $queue = settings.queueElem && typeof settings.queueElem === 'string' ? $(settings.queueElem) : settings.queueElem;
    var $dropZone = settings.dropzoneElem && typeof settings.dropzoneElem === 'string' ? $(settings.dropzoneElem) : settings.dropzoneElem;
    init();
    /**
     * Init fileUploader
     * @param {object} param1
     */

    function init() {
      if ($inp.length && $inp.attr('type') === 'file') {
        if ($dropZone && $dropZone.length) {
          $dropZone.on('dragover', function (event) {
            events.callEvent('dragOver', [event]);
          });
          $dropZone.on('dragleave', function (event) {
            events.callEvent('dragLeave', [event]);
          });
          $dropZone.on('dragenter', function (event) {
            events.callEvent('dragEnter', [event]);
          });
          $dropZone.on('drop', dropFiles);
          $dropZone.on('click', function (event) {
            $inp.trigger('click');
          });
        }

        events.addEvent('select', settings.onSelect);
        events.addEvent('remove', settings.onRemove);
        events.addEvent('beforeStart', settings.onBeforeStart);
        events.addEvent('beforeRender', settings.onBeforeRender);
        events.addEvent('afterRender', settings.onAfterRender);
        events.addEvent('start', settings.onStartSystem);
        events.addEvent('start', settings.onStart);
        events.addEvent('progress', settings.onProgress);
        events.addEvent('success', settings.onSuccessSystem);
        events.addEvent('success', settings.onSuccess);
        events.addEvent('error', settings.onErrorSystem);
        events.addEvent('error', settings.onError);
        events.addEvent('abort', settings.onAbortSystem);
        events.addEvent('abort', settings.onAbort);
        events.addEvent('timeout', settings.onTimeoutSystem);
        events.addEvent('timeout', settings.onTimeout);
        events.addEvent('dragOver', settings.onDragOver);
        events.addEvent('dragLeave', settings.onDragLeave);
        events.addEvent('dragEnd', settings.onDragEnd);
        events.addEvent('dragEnter', settings.onDragEnter);
        $inp.on('change', function (e) {
          appendFiles(e.currentTarget.files);
        });
        $inp.data('fileUploader', methods); // if (settings.files.length > 0) {
        //     events.callEvent('beforeRender');
        //     for (var i = 0; i < settings.files.length; i++) {
        //
        //         var tpl = options.templateFile;
        //         tpl = tpl.replace(/\[INPUT_ID\]/g,   options.inputID);
        //         tpl = tpl.replace(/\[FILE_NUM\]/g,   input.fileup.nextID);
        //         tpl = tpl.replace(/\[NAME\]/g,       options.files[i].name);
        //         tpl = tpl.replace(/\[SIZE_HUMAN\]/g, formatHuman(options.files[i].size));
        //         tpl = tpl.replace(/\[UPLOAD\]/g,     options.i18n.upload);
        //         tpl = tpl.replace(/\[REMOVE\]/g,     options.i18n.remove);
        //         tpl = tpl.replace(/\[ABORT\]/g,      options.i18n.abort);
        //
        //         input.fileup.files[input.fileup.nextID] = {
        //             xhr: null,
        //             file: options.files[i],
        //             file_number: input.fileup.nextID,
        //             status: 'loaded'
        //         };
        //
        //         if (options.files[i].previewUrl) {
        //             tpl = tpl.replace(/\[PREVIEW_SRC\]/g, options.files[i].previewUrl);
        //             tpl = tpl.replace(/\[TYPE\]/g,        'fileup-image');
        //
        //         } else {
        //             tpl = tpl.replace(/\[PREVIEW_SRC\]/g, "");
        //             tpl = tpl.replace(/\[TYPE\]/g,        'fileup-doc');
        //         }
        //
        //         $('#' + options.queueID).append(tpl)
        //         .find('.fileup-progress, .fileup-result, .fileup-upload, .fileup-abort').remove();
        //
        //
        //         if (options.files[i].downloadUrl) {
        //             var $name = $('#fileup-' + options.inputID + '-' + input.fileup.nextID).find('.fileup-name');
        //             if ($name[0]) {
        //                 $name.replaceWith('<a href="' + options.files[i].downloadUrl + '" class="fileup-name" ' +
        //                     'download="' + options.files[i].name + '">' + options.files[i].name + '</a>');
        //             }
        //         }
        //
        //         input.fileup.nextID++;
        //     }
        //     events.callEvent('afterRender');
        // }
      }
    }
    /**
     * Drop files in queue
     * @param {object} event
     */


    function dropFiles(event) {
      event.preventDefault();
      event.stopPropagation();
      var files = event.target.files || (event.dataTransfer || event.originalEvent.dataTransfer).files;
      appendFiles(files);
      events.callEvent('dragEnd', [event]);
    }
    /**
     * Append files in queue
     */


    function appendFiles(files) {
      if (files.length) {
        var multiple = $inp.is("[multiple]");

        if (!multiple) {
          if (events.callEvent('remove', ['*', '1', files[0]])) {
            if ($queue && $queue.length) {
              $queue.empty();
            }

            dataObj.files = {};
          } else {
            $inp.val('');
            return;
          }
        }

        events.callEvent('beforeRender');

        for (var i = 0; i < files.length; i++) {
          var _file = files[i];

          if (settings.sizeLimit > 0 && getFileSize(_file) > settings.sizeLimit) {
            events.callEvent('error', ['size_limit', _file]);
            continue;
          }

          if (settings.filesLimit > 0 && Object.keys(files).length >= settings.filesLimit) {
            events.callEvent('error', ['files_limit', _file]);
            break;
          }

          if ($inp.attr('accept')) {
            var accept = $inp.attr('accept');

            if (accept && /[^\w]+/.test(accept)) {
              var is_accept = false;
              var types = accept.split(',');

              if (types.length > 0) {
                for (var t = 0; t < types.length; t++) {
                  types[t] = types[t].replace(/\s/g, '');

                  if (new RegExp(types[t].replace('*', '.*')).test(_file.type) || new RegExp(types[t].replace('.', '.*/')).test(_file.type)) {
                    is_accept = true;
                    break;
                  }
                }
              }

              if (!is_accept) {
                events.callEvent('error', ['file_type', _file]);
                continue;
              }
            }
          }

          if (events.callEvent('select', [_file]) === false) {
            continue;
          }

          _appendFile(_file);
        }

        $inp.val('');
        events.callEvent('afterRender');
      }
    }
    /**
     * Append file in queue
     * @param {File} file
     * @returns {bool|void}
     */


    function _appendFile(file) {
      if (window.XMLHttpRequest) {
        var xhr = "onload" in new XMLHttpRequest() ? new XMLHttpRequest() : new XDomainRequest();
      } else if (window.ActiveXObject) {
        try {
          xhr = new ActiveXObject("Msxml2.XMLHTTP");
        } catch (e) {
          try {
            xhr = new ActiveXObject("Microsoft.XMLHTTP");
          } catch (e) {
            events.callEvent('error', ['old_browser', file]);
            return false;
          }
        }
      } else {
        events.callEvent('error', ['old_browser', file]);
        return false;
      }

      var fileObj = {
        xhr: xhr,
        file: file,
        file_number: dataObj.nextID,
        status: FILE_STATUS.initial,
        queueElem: $()
      };
      dataObj.files[fileObj.file_number] = fileObj;
      dataObj.nextID++;

      if (file.type === 'image/gif' || file.type === 'image/png' || file.type === 'image/jpg' || file.type === 'image/jpeg' || file.type === 'image/svg+xml') {
        if (typeof FileReader !== 'undefined') {
          var reader = new FileReader();

          reader.onload = function (ProgressEvent) {
            var tmpl = parseFileTemplate(file, fileObj.file_number, ProgressEvent.target.result, 'fileup-image fileup-no-preview');
            appendFileElemToList(fileObj, tmpl);
          };

          reader.readAsDataURL(file);
        } else {
          var tmpl = parseFileTemplate(file, fileObj.file_number, '', 'fileup-image fileup-no-preview');
          appendFileElemToList(fileObj, tmpl);
        }
      } else {
        var _tmpl = parseFileTemplate(file, fileObj.file_number, '', 'fileup-doc');

        appendFileElemToList(fileObj, _tmpl);
      }
    }
    /**
     * Parse html-template for files list
     * @param {File} file
     * @param {int} fileNum
     * @param {string} previewSrc
     * @param {string} type
     * @returns {string}
     */


    function parseFileTemplate(file, fileNum, previewSrc, type) {
      var tpl = settings.templateFile;
      tpl = tpl.replace(/\[INPUT_ID\]/g, $inp.attr('id'));
      tpl = tpl.replace(/\[FILE_NUM\]/g, fileNum);
      tpl = tpl.replace(/\[NAME\]/g, getFileName(file));
      tpl = tpl.replace(/\[MTYPE\]/g, file.type);
      tpl = tpl.replace(/\[SIZE\]/g, getFileSize(file));
      tpl = tpl.replace(/\[SIZE_HUMAN\]/g, formatHuman(getFileSize(file)));
      tpl = tpl.replace(/\[UPLOAD\]/g, settings.i18n.upload);
      tpl = tpl.replace(/\[REMOVE\]/g, settings.i18n.remove);
      tpl = tpl.replace(/\[ABORT\]/g, settings.i18n.abort);
      tpl = tpl.replace(/\[PREVIEW_SRC\]/g, previewSrc);
      tpl = tpl.replace(/\[TYPE\]/g, type);
      return tpl;
    }
    /**
     * Append file item html to the queue list
     * @param {object} fileObj
     * @param {string} tmpl
     */


    function appendFileElemToList(fileObj, tmpl) {
      if ($queue && $queue.length) {
        fileObj.itemElem = $(tmpl);
        $queue.append(fileObj.itemElem);
        $('.fileup-remove', fileObj.itemElem).on('click', function (event) {
          methods.remove(fileObj.file_number);
        });
      }

      if (settings.autostart) {
        uploadFile(fileObj);
      }
    }
    /**
     * Getter file size
     * @param {File} file
     * @returns {string}
     */


    function getFileName(file) {
      return file.name || file.fileName;
    }
    /**
     * Getter file size
     * @param {File} file
     * @returns {integer}
     */


    function getFileSize(file) {
      return file.size || file.fileSize;
    }
    /**
     * Formatting size
     * @param {integer} bytes
     * @returns {string}
     */


    function formatHuman(bytes) {
      var result = '';

      if (bytes >= 1073741824) {
        result = (bytes / 1073741824).toFixed(2) + ' Gb';
      } else if (bytes >= 1048576) {
        result = (bytes / 1048576).toFixed(2) + ' Mb';
      } else if (bytes >= 1024) {
        result = (bytes / 1024).toFixed(2) + ' Kb';
      } else if (bytes >= 0) {
        result = bytes + ' bytes';
      }

      return result;
    }
    /**
     * Upload file
     * @param {object} input
     * @param {object} fileObj
     * @returns {boolean}
     */


    function uploadFile(fileObj) {
      var file_number = fileObj.file_number;
      var file = fileObj.file;
      var xhr = fileObj.xhr;

      if (typeof settings.timeout === 'number') {
        xhr.timeout = settings.timeout;
      }

      xhr.onloadstart = function () {
        fileObj.status = FILE_STATUS.loading;
        events.callEvent('start', [fileObj]);
      };

      xhr.upload.onprogress = function (ProgressEvent) {
        events.callEvent('progress', [fileObj, ProgressEvent]);
      };

      xhr.onload = function () {
        fileObj.status = FILE_STATUS.loaded;

        if (xhr.status === 200) {
          events.callEvent('success', [fileObj, xhr.response]);
        } else {
          events.callEvent('error', [fileObj, 'bad_status', xhr.response]);
        }
      };

      xhr.onloadend = function () {
        events.callEvent('finish', [fileObj]);
      };

      xhr.onabort = function () {
        fileObj.status = FILE_STATUS.initial;
        events.callEvent('abort', [fileObj]);
      };

      xhr.ontimeout = function () {
        fileObj.status = FILE_STATUS.initial;
        events.callEvent('timeout', [fileObj]);
      };

      xhr.onerror = function (event) {
        fileObj.status = FILE_STATUS.initial;
        events.callEvent('error', [fileObj, 'error_load', event]);
      };

      xhr.open(settings.ajaxOptions.method, settings.ajaxOptions.url, true);
      xhr.responseType = settings.ajaxOptions.responseType;
      xhr.setRequestHeader('Cache-Control', 'no-cache');
      xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
      Object.keys(settings.ajaxOptions.headers || {}).forEach(function (key) {
        xhr.setRequestHeader(key, settings.ajaxOptions.headers[key]);
      });
      events.callEvent('beforeStart', [fileObj, xhr]);

      if (typeof window.FormData !== 'undefined') {
        var formData = new FormData();
        formData.append(settings.fieldName, file);

        if (Object.keys(settings.extraFields).length) {
          $.each(settings.extraFields, function (name, value) {
            formData.append(name, value);
          });
        }

        return xhr.send(formData);
      } else {
        return xhr.send(file);
      }
    }

    return $inp.data('fileUploader');
  };
})(jQuery);

/***/ }),

/***/ "./resources/js/pages/image-library.js":
/*!*********************************************!*\
  !*** ./resources/js/pages/image-library.js ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

__webpack_require__(/*! ../components/admin-data-table.js */ "./resources/js/components/admin-data-table.js");

__webpack_require__(/*! ../components/files-uploader.js */ "./resources/js/components/files-uploader.js");
/**
 * Init "Image Library" page controls
 * @param {object} form
 * @param {object} uploadModal
 * @param {object} uploadOptions
 */


var ImageLibraryPage = /*#__PURE__*/function () {
  function ImageLibraryPage(form, uploadModal, uploadOptions) {
    _classCallCheck(this, ImageLibraryPage);

    this.form = form;
    this.uploadModal = uploadModal;
    this.itemsTable = null;
    this.fileUploader = null;
    this.formFields = {
      itemsGrid: $('#items-table', form)
    };
    this.uploadControls = {
      input: $('.fileup-input', this.uploadModal),
      dropzone: $('.fileup-dropzone', this.uploadModal),
      list: $('.fileup-list', this.uploadModal),
      uploadBtn: $('#upload-items-btn', this.uploadModal)
    };
    this.initItemsTable();
    this.initFileUploader(uploadOptions);
  }

  _createClass(ImageLibraryPage, [{
    key: "initItemsTable",
    value: function initItemsTable() {
      if (this.formFields.itemsGrid.length) {
        this.itemsTable = this.formFields.itemsGrid.dynamicRows({
          row: 'tr:not(.new-item-row)',
          copyRow: 'tr.new-item-row',
          beforeAdd: this.beforeAddNewItem,
          beforeRemove: this.beforeRemoveItem
        });
      }
    }
  }, {
    key: "beforeAddNewItem",
    value: function beforeAddNewItem($newRow) {
      $newRow.removeClass('new-item-row d-none').find(':input[disabled]').attr('disabled', null);
      return true;
    }
  }, {
    key: "beforeRemoveItem",
    value: function beforeRemoveItem($row) {
      $row.find('.remove-item-flag').val(1);
      $row.find(':input[required]').attr('required', null);
      $row.fadeOut(300, function () {
        $row.show().addClass('invisible position-absolute').height(0);
      });
      return false;
    }
  }, {
    key: "initFileUploader",
    value: function initFileUploader(uploadOptions) {
      var _this = this;

      if (this.uploadControls.input.length) {
        var filesNum = null;
        this.fileUploader = this.uploadControls.input.fileUploader({
          ajaxOptions: uploadOptions,
          dropzoneElem: this.uploadControls.dropzone,
          queueElem: this.uploadControls.list,
          onBeforeStart: function onBeforeStart() {
            if (filesNum === null) {
              filesNum = _this.fileUploader.getTotalNumber();
            }
          },
          onSuccess: function onSuccess(fileObj, response) {
            _this.onFileUploaded(response);

            filesNum--;

            if (filesNum === 0) {
              _this.onFileUploadComplete();
            }
          }
        });
        this.uploadControls.uploadBtn.on('click', function (e) {
          e.preventDefault();
          filesNum = null;

          _this.fileUploader.uploadAll();
        });
        this.uploadModal.on('hide.bs.modal', function (event) {
          _this.fileUploader.removeAll();
        });
      }
    }
  }, {
    key: "onFileUploaded",
    value: function onFileUploaded(response) {
      if (this.itemsTable) {
        var $newRow = this.itemsTable.addRow();

        if ($newRow) {
          $newRow.find('input.new-item-value').val(response.file);
          $newRow.find('img.new-item-img').attr('src', response.url);
          $newRow.find('input[name^="sort"]').val(this.itemsTable.getRows().length);
        }
      }
    }
  }, {
    key: "onFileUploadComplete",
    value: function onFileUploadComplete() {
      this.uploadModal.data('bs.modal').hide();
    }
  }]);

  return ImageLibraryPage;
}();

window.ImageLibraryPage = ImageLibraryPage;

/***/ }),

/***/ 3:
/*!***************************************************!*\
  !*** multi ./resources/js/pages/image-library.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! c:\workspace\daddies-standalone\resources\js\pages\image-library.js */"./resources/js/pages/image-library.js");


/***/ })

/******/ });
