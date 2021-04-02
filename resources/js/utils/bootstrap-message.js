/* ===================================================
 * messageModal
 * ========================================================== */

const messageModal = function(type, opts) {
    const body = $('body');
    const isAlert = type === 'alert';

    const defaultOptions    = {
        title           : isAlert ? 'Error' : 'Info',
        message         : '',
        messageIcon     : isAlert ? '<i class="fas fa-2x fa-exclamation-circle mr-3 text-danger"></i>' : '',
        buttonOk        : 'Ok',
        buttonStyle     : 'primary',
        modalAutoOpen   : true
    };

    const options = $.extend({}, defaultOptions, opts);

    const modalId = "alertModal" + Math.floor(Math.random()*(1e+9));
    let modalTemplate =
        '<div class="modal fade" id="#modalId#" tabindex="-1" role="dialog" aria-labelledby="#AriaLabel#" aria-hidden="true">' +
            '<div class="modal-dialog">' +
                '<div class="modal-content">' +
                    '<div class="modal-header">' +
                        '<h5 class="modal-title" id="#AriaLabel#">#Heading#</h5>' +
                        '<button type="button" class="close" data-dismiss="modal" aria-label="Close">&times;</button>' +
                    '</div>' +
                    '<div class="modal-body">' +
                        '<div class="d-flex align-items-center py-2">'+
                            '#BodyIcon#' +
                            '#Body#' +
                        '</div>' +
                    '</div>' +
                    '<div class="modal-footer">' +
                        '#buttonTemplate#' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';

    let buttonTemplate = '<button class="btn btn-#Style#" data-dismiss="ok">#Ok#</button>';

    let modalTitle = options.title;
    if(typeof options.title == 'function')
    {
        modalTitle = options.title.call(this);
    }

    let modalMessage = options.message;
    if(typeof options.message == 'function')
    {
        modalMessage = options.message.call(this);
    }

    modalTemplate = modalTemplate
        .replace('#buttonTemplate#', buttonTemplate)
        .replace('#modalId#', modalId)
        .replace('#AriaLabel#', modalTitle)
        .replace('#Heading#', modalTitle)
        .replace('#Body#', modalMessage)
        .replace('#BodyIcon#', options.messageIcon)
        .replace('#Ok#', options.buttonOk)
        .replace('#Style#', options.buttonStyle);

    body.append(modalTemplate);

    const messageModal = $('#' + modalId);
    messageModal.on('hide.bs.modal', () => {
        messageModal.remove();
    });

    $('button[data-dismiss="ok"]', messageModal).on('click', (event) => {
        messageModal.modal('hide');
    });

    if (options.modalAutoOpen) {
        messageModal.modal('show');
    }
};

window.messageModal = messageModal;
