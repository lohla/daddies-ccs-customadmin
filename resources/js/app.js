/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

require('./bootstrap');
require('jquery');

//
// Bootstrap Message modal
//
require('./utils/bootstrap-message');

//
// Bootstrap Confirm modal
//
require('./utils/bootstrap-confirm');
(function() {
    $('a[data-confirm]').confirmModal();
})();

//
// Bootstrap Custom File input
//
'use strict';
const CustomFileInput = (function() {
    // Variables
    const $fileWrap = $('.custom-file');

    // Methods
    function init($wrap) {
        const $input = $('input[type="file"]', $wrap);
        if (!$input.length)
            return;

        const $label = $('label[for="' + $input.attr('id') + '"]', $wrap);
        const $previewElem = $input.data('preview-elem') ? $($input.data('preview-elem')) : $();

        $input.on('change', (evt) => {
            if (evt.target.files && evt.target.files.length) {
                const names = $.map(evt.target.files, (file) => { return file.name });
                $label.text(names.join(', '));

                if ($previewElem.length && $previewElem.is('img')) {
                    $.each(evt.target.files, (i, file) => {
                        if (file.type.indexOf('image/') === 0) {
                            readImage(file, (sourceFile, imageSrc) => {
                                $previewElem.attr('src', imageSrc);
                                $input.trigger('file.imageLoaded', { file: sourceFile, image: imageSrc });
                            });
                        }
                    });
                }
            }
        });
    }

    function readImage(file, callback) {
        const reader = new FileReader();
        reader.onload = (e) => {
            callback(file, e.target.result);
        };
        reader.readAsDataURL(file); // convert to base64 string
    }

    // Events
    if ($fileWrap.length) {
        $fileWrap.each(function() {
            init($(this));
        });
    }
})();

