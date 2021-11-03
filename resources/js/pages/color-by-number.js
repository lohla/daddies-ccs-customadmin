require('../components/admin-data-table.js');

class ColorByNumberPage {
    constructor(form) {
        this.form = form;
        this.formFields = {
            colorsGrid: $('#colors-table', form),
            areasGrid: $('#areas-table', form),
            areasPreview: $('.preview_image_container > .area_img', form)
        };

        this.initColorsTable();
        this.initAreasTable();
    }

    initColorsTable() {
        if (this.formFields.colorsGrid.length) {
            this.formFields.colorsGrid.dynamicRows({
                minRows: 0,
                row: 'tr:not(.new-color-row)',
                copyRow: 'tr.new-color-row',
                beforeAdd: this._beforeAddNewColor
            });
        }
    }
    _beforeAddNewColor($newRow) {
        $newRow.removeClass('new-color-row d-none')
            .find(':input[disabled]')
            .attr('disabled', null);
        return true;
    }

    initAreasTable() {
        if (this.formFields.areasGrid.length) {
            $('.show-area-btn', this.formFields.areasGrid).on('click', this._onPreviewArea.bind(this));
        }
    }
    _onPreviewArea(e) {
        e.preventDefault();

        const $row = $(e.currentTarget).closest('tr');
        const areaId = $row.data('area');
        const areaImg = this.formFields.areasPreview.filter('[data-area="' + areaId + '"]');

        if (areaImg.length) {
            const cssClass = 'invisible';
            this.formFields.areasPreview.addClass(cssClass);

            areaImg.removeClass(cssClass);
            window.setTimeout(function () {
                areaImg.addClass(cssClass);
            }, 3000);
        }
    }
}

(function ($) {
    $(document).ready(function () {
        new ColorByNumberPage($('#color-by-number-form'));
    });
}(jQuery));
