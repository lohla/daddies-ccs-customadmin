/*
* FileUploader Plugin
*/
(function($) {
    /**
     * @param {object|string} options
     * @returns {object}
     */
    $.fn.fileUploader = function (options) {

        const defaults = {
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
                timeout: null,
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
            templateFile: '<tr id="fileup-[INPUT_ID]-[FILE_NUM]" class="fileup-file [TYPE] bg-light border-bottom">' +
                '<td class="fileup-preview" width="100">' +
                    '<img src="[PREVIEW_SRC]" class="fileup-img img-thumbnail w-100" alt="[NAME]"/>' +
                '</td>' +
                '<td class="fileup-container px-3">' +
                    '<div class="fileup-description">' +
                        '<span class="fileup-name h6">[NAME]</span> (<span class="fileup-size small">[SIZE_HUMAN]</span>)' +
                    '</div>' +
                    /*'<div class="fileup-controls">' +
                        '<span class="fileup-upload" onclick="$.fileup(\'[INPUT_ID]\', \'upload\', \'[FILE_NUM]\');">[UPLOAD]</span>' +
                        '<span class="fileup-abort" onclick="$.fileup(\'[INPUT_ID]\', \'abort\', \'[FILE_NUM]\');" style="display:none">[ABORT]</span>' +
                    '</div>' +*/
                    '<div class="fileup-progress progress mt-2">' +
                        '<div class="fileup-progress-bar progress-bar bg-info"></div>' +
                    '</div>' +
                    '<div class="fileup-result"></div>' +
                '</td>' +
                '<td class="fileup-action">' +
                    '<button type="button" class="fileup-remove close" data-file-num="[FILE_NUM]" title="[REMOVE]"><span aria-hidden="true">&times;</span></button>' +
                '</td>' +
                '</tr>',

            onSelect: function (file) {
            },
            onRemove: function (filesObj, total, index) {
            },
            onBeforeStart: function (fileObj, xhr) {
            },
            onBeforeRender: function () {
            },
            onAfterRender: function () {
            },
            onStart: function (fileObj) {
            },
            onStartSystem: function (fileObj) {
                $('.fileup-result', fileObj.itemElem).html('');
                $('.fileup-progress-bar', fileObj.itemElem).css('width', 0);
            },
            onProgress: function (fileObj, ProgressEvent) {
                if (ProgressEvent.lengthComputable) {
                    var percent = Math.ceil(ProgressEvent.loaded / ProgressEvent.total * 100);
                    $('.fileup-progress-bar', fileObj.itemElem).css('width', percent + "%");
                }
            },
            onSuccess: function (fileObj, response) {
            },
            onError: function (fileObj, event, response) {
            },
            onErrorSystem: function (fileObj, event, response) {
                switch (event) {
                    case 'files_limit':
                        var message = settings.i18n.errorFilesLimit;
                        window.messageModal('alert', { message: message.replace(/%filesLimit%/g, settings.filesLimit) });
                        break;
                    case 'size_limit':
                        var size = formatHuman(settings.sizeLimit);
                        var message = settings.i18n.errorSizeLimit;
                        message = message.replace(/%sizeLimit%/g, size);
                        message = message.replace(/%fileName%/g, file.name);
                        window.messageModal('alert', { message: message });
                        break;
                    case 'file_type':
                        var message = settings.i18n.errorFileType;
                        window.messageModal('alert', { message: message.replace(/%fileName%/g, file.name) });
                        break;
                    case 'bad_status':
                    case 'error_load':
                        //$file.find('.fileup-controls .fileup-abort').hide();
                        //$file.find('.fileup-controls .fileup-upload').show();
                        $('.fileup-result', fileObj.itemElem)
                            .html('<span class="text-danger">'
                                    + settings.i18n.error + (response && response.message ? ': <small>' + response.message + '</small>' : '')
                                + '</span>');
                        break;
                    case 'old_browser':
                        window.messageModal('alert', { message: settings.i18n.errorOldBrowser });
                        break;
                }
            },
            onAbort: function (fileObj) {
            },
            onAbortSystem: function (fileObj) {
                //$('.fileup-abort', fileObj.itemElem).hide();
                //$('.fileup-upload', fileObj.itemElem).show();
                $('.fileup-result', fileObj.itemElem).html('');
            },
            onTimeout: function (fileObj) {
            },
            onTimeoutSystem: function (fileObj) {
                //$('.fileup-abort', fileObj.itemElem).hide();
                //$('.fileup-upload', fileObj.itemElem).show();
                $('.fileup-result', fileObj.itemElem).html('');
            },
            onFinish: function (fileObj) {
            },
            onSuccessSystem: function (fileObj, response) {
                //$('.fileup-abort', fileObj.itemElem).hide();
                //$('.fileup-upload', fileObj.itemElem).hide();
                $('.fileup-result', fileObj.itemElem)
                    .html('<span class="text-success">' + settings.i18n.complete + '</span>');
            },
            onDragOver: function (event) {
                event.stopPropagation();
                event.preventDefault();
                (event.dataTransfer || event.originalEvent.dataTransfer).dropEffect = 'copy';
            },
            onDragLeave: function (event) {
            },
            onDragEnd: function (event) {
            },
            onDragEnter: function (event) {
                event.stopPropagation();
                event.preventDefault();
                (event.dataTransfer || event.originalEvent.dataTransfer).dropEffect = 'copy';
            }
        };

        const events = {
            addEvent : function(name, callback) {
                var stack = dataObj.events[name] || [];
                stack.push(callback);
                dataObj.events[name] = stack;
            },
            removeEvents : function(name) {
                dataObj.events[name] = [];
            },
            callEvent : function(name, args) {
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

        const eventRegister = {
            select :      function(callback) {events.addEvent('select',      callback); return eventRegister;},
            remove :      function(callback) {events.addEvent('remove',      callback); return eventRegister;},
            beforeStart : function(callback) {events.addEvent('beforeStart', callback); return eventRegister;},
            start :       function(callback) {events.addEvent('start',       callback); return eventRegister;},
            progress :    function(callback) {events.addEvent('progress',    callback); return eventRegister;},
            success :     function(callback) {events.addEvent('success',     callback); return eventRegister;},
            error :       function(callback) {events.addEvent('error',       callback); return eventRegister;},
            abort :       function(callback) {events.addEvent('abort',       callback); return eventRegister;},
            timeout :     function(callback) {events.addEvent('timeout',     callback); return eventRegister;},
            dragOver :    function(callback) {events.addEvent('dragOver',    callback); return eventRegister;},
            dragLeave :   function(callback) {events.addEvent('dragLeave',   callback); return eventRegister;},
            dragEnd :     function(callback) {events.addEvent('dragEnd',     callback); return eventRegister;},
            dragEnter :   function(callback) {events.addEvent('dragEnter',   callback); return eventRegister;}
        };

        const FILE_STATUS = {
            initial: 'stand_by',
            loading: 'loading',
            loaded: 'loaded'
        };

        const methods = {
            /**
             * Get total number of files
             */
            getTotalNumber: function () {
                return Object.keys(dataObj.files).length;
            },

            /**
             * Add new file to the queue
             * @param file
             */
            appendFile: function (file) {
                appendFile(file);
            },

            /**
             * Upload all queue files
             */
            uploadAll: function () {
                $.each(dataObj.files, function(key, fileObj) {
                    if (fileObj.status === FILE_STATUS.initial) {
                        uploadFile(fileObj);
                    }
                });
            },

            /**
             * Upload queue file by index
             * @param index
             */
            upload: function (index) {
                if (typeof dataObj.files[index] === 'object') {
                    uploadFile(dataObj.files[index]);
                }
            },


            /**
             * Remove all queue files
             */
            removeAll: function () {
                const total = methods.getTotalNumber();
                if (events.callEvent('remove', [dataObj.files, total, '*']) === false) {
                    return;
                }

                if ($queue && $queue.length) {
                    $queue.children().fadeOut('fast', function() {
                        $(this).remove();
                    });
                }
                dataObj.files = {};
            },


            /**
             * Remove queue file by index
             * @param index
             */
            remove: function (index) {
                const fileObj = dataObj.files[index];
                if (typeof fileObj === 'object') {
                    const total = methods.getTotalNumber();
                    if (events.callEvent('remove', [[ fileObj ], total, index]) === false) {
                        return;
                    }

                    fileObj.itemElem.fadeOut('fast', function() {
                        $(this).remove();
                    });
                    delete dataObj.files[index];
                }
            },

            /**
             * Remove all events
             * @param name
             */
            removeEvents: function(name) {
                events.removeEvents(name);
            },


            /**
             * Cancel uploading
             * @param index
             */
            abort: function(index) {
                if (index === null) {
                    $.each(dataObj.files, function(key, fileObj) {
                        fileObj.xhr.abort();
                    });

                } else if (typeof dataObj.files[index] === 'object') {
                    dataObj.files[index].xhr.abort();
                }
            }
        };


        const settings = $.extend(true, defaults, options);
        let dataObj = {
            files: {},
            nextID: 0,
            events: {}
        };
        const $inp = $(this);
        const $queue = settings.queueElem && typeof(settings.queueElem) === 'string' ?
                        $(settings.queueElem) :
                        settings.queueElem;
        const $dropZone = settings.dropzoneElem && typeof(settings.dropzoneElem) === 'string' ?
            $(settings.dropzoneElem) :
            settings.dropzoneElem;

        init();


        /**
         * Init fileUploader
         * @param {object} param1
         */
        function init() {
            if ($inp.length && $inp.attr('type') === 'file') {
                if ($dropZone && $dropZone.length) {
                    $dropZone.on('dragover', (event) => {
                        events.callEvent('dragOver', [event]);
                    });
                    $dropZone.on('dragleave', (event) => {
                        events.callEvent('dragLeave', [event]);
                    });
                    $dropZone.on('dragenter', (event) => {
                        events.callEvent('dragEnter', [event]);
                    });
                    $dropZone.on('drop', dropFiles);
                    $dropZone.on('click', (event) => {
                        $inp.trigger('click');
                    });
                }

                events.addEvent('select',       settings.onSelect);
                events.addEvent('remove',       settings.onRemove);
                events.addEvent('beforeStart',  settings.onBeforeStart);
                events.addEvent('beforeRender', settings.onBeforeRender);
                events.addEvent('afterRender',  settings.onAfterRender);
                events.addEvent('start',        settings.onStartSystem);
                events.addEvent('start',        settings.onStart);
                events.addEvent('progress',     settings.onProgress);
                events.addEvent('success',      settings.onSuccessSystem);
                events.addEvent('success',      settings.onSuccess);
                events.addEvent('error',        settings.onErrorSystem);
                events.addEvent('error',        settings.onError);
                events.addEvent('abort',        settings.onAbortSystem);
                events.addEvent('abort',        settings.onAbort);
                events.addEvent('timeout',      settings.onTimeoutSystem);
                events.addEvent('timeout',      settings.onTimeout);
                events.addEvent('dragOver',     settings.onDragOver);
                events.addEvent('dragLeave',    settings.onDragLeave);
                events.addEvent('dragEnd',      settings.onDragEnd);
                events.addEvent('dragEnter',    settings.onDragEnter);

                $inp.on('change', (e) => {
                    appendFiles(e.currentTarget.files);
                });

                $inp.data('fileUploader', methods);


                // if (settings.files.length > 0) {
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

            const files = event.target.files || (event.dataTransfer || event.originalEvent.dataTransfer).files;
            appendFiles(files);

            events.callEvent('dragEnd', [event]);
        }

        /**
         * Append files in queue
         */
        function appendFiles(files) {
            if (files.length) {
                const multiple = $inp.is("[multiple]");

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
                for (let i = 0; i < files.length; i++) {
                    const file = files[i];

                    if (settings.sizeLimit > 0 && getFileSize(file) > settings.sizeLimit) {
                        events.callEvent('error', ['size_limit', file]);
                        continue;
                    }
                    if (settings.filesLimit > 0 && Object.keys(files).length >= settings.filesLimit) {
                        events.callEvent('error', ['files_limit', file]);
                        break;
                    }
                    if ($inp.attr('accept')) {
                        const accept = $inp.attr('accept');
                        if (accept && /[^\w]+/.test(accept)) {
                            let is_accept = false;
                            const types = accept.split(',');
                            if (types.length > 0) {
                                for (let t = 0; t < types.length; t++) {
                                    types[t] = types[t].replace(/\s/g, '');
                                    if (new RegExp(types[t].replace('*', '.*')).test(file.type) ||
                                        new RegExp(types[t].replace('.', '.*/')).test(file.type)
                                    ) {
                                        is_accept = true;
                                        break;
                                    }
                                }
                            }
                            if (!is_accept) {
                                events.callEvent('error', ['file_type', file]);
                                continue;
                            }
                        }
                    }
                    if (events.callEvent('select', [file]) === false) {
                        continue;
                    }

                    appendFile(file);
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
        function appendFile(file) {
            if (window.XMLHttpRequest) {
                var xhr = ("onload" in new XMLHttpRequest()) ? new XMLHttpRequest : new XDomainRequest;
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

            let fileObj = {
                xhr: xhr,
                file: file,
                file_number: dataObj.nextID,
                status: FILE_STATUS.initial,
                queueElem: $()
            };
            dataObj.files[fileObj.file_number] = fileObj;
            dataObj.nextID++;

            if (file.type === 'image/gif' || file.type === 'image/png' ||
                file.type === 'image/jpg' || file.type === 'image/jpeg' ||
                file.type === 'image/svg+xml'
            ) {
                if (typeof (FileReader) !== 'undefined') {
                    const reader = new FileReader();
                    reader.onload = function (ProgressEvent) {
                        const tmpl = parseFileTemplate(file, fileObj.file_number, ProgressEvent.target.result, 'fileup-image fileup-no-preview');
                        appendFileElemToList(fileObj, tmpl);
                    };
                    reader.readAsDataURL(file);
                } else {
                    const tmpl = parseFileTemplate(file, fileObj.file_number, '', 'fileup-image fileup-no-preview');
                    appendFileElemToList(fileObj, tmpl);
                }
            } else {
                const tmpl = parseFileTemplate(file, fileObj.file_number, '', 'fileup-doc');
                appendFileElemToList(fileObj, tmpl);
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
            let tpl = settings.templateFile;
            tpl = tpl.replace(/\[INPUT_ID\]/g,              $inp.attr('id'));
            tpl = tpl.replace(/\[FILE_NUM\]/g,    fileNum);
            tpl = tpl.replace(/\[NAME\]/g,        getFileName(file));
            tpl = tpl.replace(/\[MTYPE\]/g,       file.type);
            tpl = tpl.replace(/\[SIZE\]/g,        getFileSize(file));
            tpl = tpl.replace(/\[SIZE_HUMAN\]/g,  formatHuman(getFileSize(file)));
            tpl = tpl.replace(/\[UPLOAD\]/g,      settings.i18n.upload);
            tpl = tpl.replace(/\[REMOVE\]/g,      settings.i18n.remove);
            tpl = tpl.replace(/\[ABORT\]/g,       settings.i18n.abort);
            tpl = tpl.replace(/\[PREVIEW_SRC\]/g, previewSrc);
            tpl = tpl.replace(/\[TYPE\]/g,        type);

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

                $('.fileup-remove', fileObj.itemElem).on('click', (event) => {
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
            let result = '';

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
            const file_number = fileObj.file_number;
            const file = fileObj.file;
            let xhr = fileObj.xhr;

            if (typeof settings.timeout === 'number') {
                xhr.timeout = settings.timeout;
            }

            xhr.onloadstart = function() {
                fileObj.status = FILE_STATUS.loading;
                events.callEvent('start', [fileObj]);
            };

            xhr.upload.onprogress = function(ProgressEvent) {
                events.callEvent('progress', [fileObj, ProgressEvent]);
            };

            xhr.onload = function() {
                fileObj.status = FILE_STATUS.loaded;

                if (xhr.status === 200) {
                    events.callEvent('success', [fileObj, xhr.response]);
                } else {
                    events.callEvent('error', [fileObj, 'bad_status', xhr.response]);
                }
            };

            xhr.onloadend = function() {
                events.callEvent('finish', [fileObj]);
            };

            xhr.onabort = function() {
                fileObj.status = FILE_STATUS.initial;
                events.callEvent('abort', [fileObj]);
            };

            xhr.ontimeout = function() {
                fileObj.status = FILE_STATUS.initial;
                events.callEvent('timeout', [fileObj]);
            };

            xhr.onerror = function(event) {
                fileObj.status = FILE_STATUS.initial;
                events.callEvent('error', [fileObj, 'error_load', event]);
            };

            xhr.open(settings.ajaxOptions.method, settings.ajaxOptions.url, true);
            xhr.responseType = settings.ajaxOptions.responseType;
            xhr.setRequestHeader('Cache-Control',    'no-cache');
            xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest');
            Object.keys(settings.ajaxOptions.headers || {}).forEach((key) => {
                xhr.setRequestHeader(key, settings.ajaxOptions.headers[key]);
            });

            events.callEvent('beforeStart', [fileObj, xhr]);

            if (typeof(window.FormData) !== 'undefined') {
                let formData = new FormData();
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
    }

})(jQuery);
