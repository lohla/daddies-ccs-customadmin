require('../components/admin-data-table.js');
require('../components/files-uploader.js');

/**
 * Init "Image Library" page controls
 * @param {object} form
 * @param {object} uploadModal
 * @param {object} uploadOptions
 */
class ImageLibraryPage {
    constructor(form, uploadModal, uploadOptions) {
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
        }

        this.initItemsTable();
        this.initFileUploader(uploadOptions);
    }

    initItemsTable() {
        if (this.formFields.itemsGrid.length) {
            this.itemsTable = this.formFields.itemsGrid.dynamicRows({
                row: 'tr:not(.new-item-row)',
                copyRow: 'tr.new-item-row',
                beforeAdd: this.beforeAddNewItem,
                beforeRemove: this.beforeRemoveItem
            });
        }
    }

    beforeAddNewItem($newRow) {
        $newRow.removeClass('new-item-row d-none')
        .find(':input[disabled]')
        .attr('disabled', null);
        return true;
    }

    beforeRemoveItem($row) {
        $row.find('.remove-item-flag').val(1);
        $row.find(':input[required]')
            .attr('required', null);

        $row.fadeOut(300, () => {
            $row.show()
                .addClass('invisible position-absolute')
                .height(0);
        });

        return false;
    }

    initFileUploader(uploadOptions) {
        if (this.uploadControls.input.length) {
            let filesNum = null;

            this.fileUploader = this.uploadControls.input.fileUploader({
                ajaxOptions: uploadOptions,
                dropzoneElem: this.uploadControls.dropzone,
                queueElem: this.uploadControls.list,
                onBeforeStart: () => {
                    if (filesNum === null) {
                        filesNum = this.fileUploader.getTotalNumber();
                    }
                },
                onSuccess: (fileObj, response) => {
                    this.onFileUploaded(response);
                    filesNum--;

                    if (filesNum === 0) {
                        this.onFileUploadComplete();
                    }
                }
            });

            this.uploadControls.uploadBtn.on('click', (e) => {
                e.preventDefault();
                filesNum = null;
                this.fileUploader.uploadAll();
            });

            this.uploadModal.on('hide.bs.modal', (event) => {
                this.fileUploader.removeAll();
            });
        }
    }

    onFileUploaded(response) {
        if (this.itemsTable) {
            const $newRow = this.itemsTable.addRow();
            if ($newRow) {
                $newRow.find('input.new-item-value').val(response.file);
                $newRow.find('img.new-item-img').attr('src', response.url);
                $newRow.find('input[name^="sort"]').val(this.itemsTable.getRows().length);
            }
        }
    }

    onFileUploadComplete() {
        this.uploadModal.data('bs.modal').hide();
    }
}

window.ImageLibraryPage = ImageLibraryPage;
