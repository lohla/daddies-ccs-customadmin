/*
DynamicRows Plugin
See source: https://github.com/debrouchee/dynamicrows
*/
(function($) {

    $.fn.dynamicRows = function(options) {
        const $obj = $(this);

        const settings = $.extend({
            rows                  : 'tbody', /* Selector of all lines */
            row                   : 'tr', /* Selector of a line */
            minRows               : 1, /* Minimum visible lines */
            addNewBtn             : '[data-add]:not(.disabled)', /* Selector for "Add Row" button */
            focusAfterAdd         : true, /* Focus input element after inserting new row */
            removeBtn             : '[data-remove]:not(.disabled)', /* Selector for "Remove Row" button */
            removeAllBtn          : '[data-remove-all]:not(.disabled)', /* Selector for "Remove All Rows" button */
            startIndex            : 0, /* Start index of the table elements */
            copyRow               : null, /* Index of the line to be copied; e.g. 2 */
            copyWithValues        : false, /* Do not clean values when cloning */
            increment             : null, /* Selector for auto-numbering the lines */
            formPrefix            : '', /* Prefix for form elements that are ignored when the names are updated */
            preventRenaming       : false, /* No renaming of the form elements */
            animation             : 'fade', /* Animation for add and remove (fade) */
            animationSpeed        : 250,  /* Animation speed for add and remove (fade) */

            beforeAdd             : null, /* Callback before inserting new row */
            beforeRemove          : null, /* Callback before removing row */
            beforeRemoveAll       : null, /* Callback before removing all rows */
            beforeFormUpdateNames : null, /* Callback before changing the form element names in the new row */
            afterAdd              : null, /* Callback after inserting new row */
            afterRemove           : null, /* Callback after removing row */
        }, options);

        // Take data attributes into account
        const data = $obj.data();
        if (typeof data == 'object') {
            $.each(data, function(key, value) {
                const optionName = decamelize(key);
                if (typeof settings[optionName] !== 'undefined') {
                    if (typeof value == 'string' && value.length == 0) {
                        value = true;
                    }
                    settings[optionName] = value;
                }
            });
        }

        const $rows = settings.rows ? $(settings.rows, $obj) : $obj;
        init();


        // Initialise plugin
        function init() {
            if (settings.addNewBtn) {
                $obj.on('click', settings.addNewBtn, function(obj) {
                    obj.preventDefault();
                    addRow(this);
                });
            }

            if (settings.removeBtn) {
                $obj.on('click', settings.removeBtn, function(obj) {
                    obj.preventDefault();
                    removeRow(this);
                });
            }

            if (settings.removeAllBtn) {
                $obj.on('click', settings.removeAllBtn, function(obj) {
                    obj.preventDefault();
                    removeAllRows(this);
                });
            }

            $obj.data('dynamicRows', {
                addRow: addRow,
                removeRow: removeRow,
                getRows: () => {
                    return $rows.find(settings.row);
                }
            });
        }

        // Add new row
        function addRow() {
            const $rowToCopy = settings.copyRow ?
                $rows.find(settings.copyRow).first() :
                $rows.find(settings.row).last();

            const $rowNew = $rowToCopy.clone(true);
            if (!$rowNew.length) {
                return false;
            }

            if (settings.beforeAdd) {
                const result = settings.beforeAdd($rowNew);
                if (result === false)
                    return false;
            }

            cleanFormElems($rowNew, true);

            if (settings.copyWithValues) {
                copyFormElemsValues($rowToCopy, $rowNew);
            }

            if (settings.animation == 'fade') {
                $rowNew.hide()
                    .appendTo($rows)
                    .fadeIn(settings.animationSpeed);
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
        }

        // Delete row
        function removeRow(handle) {
            let $row = $(handle).closest(settings.row);

            if (settings.beforeRemove) {
                const result = settings.beforeRemove($row);
                if (result === false)
                    return false;
            }

            const rowsCount = $rows.children(settings.row).length;
            if (rowsCount > settings.minRows) {
                const _removeRow = (($row) => {
                    $row.remove();
                    $row = null;

                    if (!settings.preventRenaming) {
                        updateFormNames();
                    }
                });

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
        }

        // Delete all rows
        function removeAllRows() {
            if (settings.beforeRemoveAll) {
                const result = settings.beforeRemoveAll();
                if (result === false)
                    return false;
            }

            const rowsCount = $rows.children(settings.row).length;
            for (let i = rowsCount - 1; i >= settings.minRows; i--) {
                removeRow($rows.find(settings.row).eq(i));
            }
        }

        // Adjust the array indexes of the form elements
        function updateFormNames() {
            let current_index = settings.startIndex - 1;
            const name_regex = /(.*?)(\[\d+?\])(?!\[\d+?\])(.*)/g;
            $rows.find(settings.row).each(function() {
                const $row = $(this);
                if (settings.beforeFormUpdateNames) {
                    settings.beforeFormUpdateNames($row);
                }
                current_index++;
                $row.find(':input').each(function() {
                    $(this).attr('name', function(i, name) {
                        if (!name || name === 'undefined')
                            return true;

                        if (settings.formPrefix) {
                            name = name.substr(settings.formPrefix.length);
                            name = 'TMP' + name;
                        }
                        return name.replace(name_regex, function replacer(match, p1, p2, p3, offset, string) {
                            let name_replaced = p1 + '[' + current_index + ']' + p3;
                            if (settings.formPrefix) {
                                name_replaced = settings.formPrefix + name_replaced.substr( 3 );
                            }
                            return name_replaced;
                        });
                    }).removeAttr('id');
                });

                if (settings.increment) {
                    $row.find(settings.increment).html( current_index + 1 );
                }
            });
        }

        // Apply form values from the copied line
        function copyFormElemsValues($row, $row_new) {
            $row.find(':text, textarea, select:not(multiple)').each(function() {
                const $el = $(this);
                const name = $el.attr('name');
                $row_new.find('[name="' + name + '"]').val( $el.val() );
            });
            $row.find(':checkbox, :radio').each(function() {
                const $el = $(this);
                const name = $el.attr('name');
                $row_new.find('[name="' + name + '"]').prop('checked', $el.prop('checked') );
            });
        }

        // Reset form values after cloning a row
        function cleanFormElems($row, copy) {
            $('.disabled', $row).removeClass('disabled');

            const $inputs = $row.find(':input');
            if (!$inputs.length)
                return;

            $inputs.filter('input[type="hidden"]').val('');

            if (!copy || settings.copyWithValues === false) {
                $inputs.each(function() {
                    const $input = $(this);
                    const type = $input.prop('type');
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
        }

        // Transform 'data-*' attribute name into option name
        function decamelize(str, separator) {
            separator = typeof separator === 'undefined' ? '_' : separator;
            return str
                .replace(/([a-z\d])([A-Z])/g, '$1' + separator + '$2')
                .replace(/([A-Z]+)([A-Z][a-z\d]+)/g, '$1' + separator + '$2')
                .toLowerCase();
        }

        return $obj.data('dynamicRows');
    };

}(jQuery));
