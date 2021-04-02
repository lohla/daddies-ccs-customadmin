/* ===================================================
 * confirmModal
 * ========================================================== */

(function($) {
    $.fn.confirmModal = function(opts) {
        const body = $('body');
        const defaultOptions    = {
            confirmTitle     : 'Please confirm',
            confirmMessage   : 'Are you sure you want to perform this action ?',
            confirmOk        : 'Yes',
            confirmCancel    : 'Cancel',
            confirmStyle     : 'primary',
            confirmCallback  : defaultCallback,
            confirmDismiss   : true,
            confirmAutoOpen  : false
        };

        const headModalTemplate =
            '<div class="modal fade" id="#modalId#" tabindex="-1" role="dialog" aria-labelledby="#AriaLabel#" aria-hidden="true">' +
                '<div class="modal-dialog">' +
                    '<div class="modal-content">' +
                        '<div class="modal-header">' +
                            '<h5 class="modal-title" id="#AriaLabel#">#Heading#</h5>' +
                            '<button type="button" class="close" data-dismiss="modal" aria-label="Close">&times;</button>' +
                        '</div>' +
                        '<div class="modal-body">' +
                            '<div class="d-flex align-items-center py-2">'+
                                '<i class="fas fa-2x fa-exclamation-triangle mr-3 text-warning"></i>' +
                                '#Body#' +
                            '</div>' +
                        '</div>' +
                        '<div class="modal-footer">' +
                            '#buttonTemplate#' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>';

        return this.each(function()
        {
            const options = $.extend({}, defaultOptions, opts);

            const confirmLink = $(this);
            const targetData  = confirmLink.data();

            $.extend(options, targetData);

            const modalId = "confirmModal" + Math.floor(Math.random()*(1e+9));
            let modalTemplate = headModalTemplate;
            let buttonTemplate =
                '<button class="btn btn-default" data-dismiss="modal">#Cancel#</button>' +
                '<button class="btn btn-#Style#" data-dismiss="ok">#Ok#</button>';

            let confirmTitle = options.confirmTitle;
            if(typeof options.confirmTitle == 'function')
            {
                confirmTitle = options.confirmTitle.call(this);
            }

            let confirmMessage = options.confirmMessage;
            if(typeof options.confirmMessage == 'function')
            {
                confirmMessage = options.confirmMessage.call(this);
            }

            modalTemplate = modalTemplate
                .replace('#buttonTemplate#', buttonTemplate)
                .replace('#modalId#', modalId)
                .replace('#AriaLabel#', confirmTitle)
                .replace('#Heading#', confirmTitle)
                .replace('#Body#', confirmMessage)
                .replace('#Ok#', options.confirmOk)
                .replace('#Cancel#', options.confirmCancel)
                .replace('#Style#', options.confirmStyle);

            body.append(modalTemplate);

            const confirmModal = $('#' + modalId);
            confirmModal.on('hide.bs.modal', () => {
                confirmModal.remove();
            });
            confirmLink.on('click', (modalEvent) => {
                modalEvent.preventDefault();
                confirmModal.modal('show');
            });

            $('button[data-dismiss="ok"]', confirmModal).on('click', (event) => {
                if (options.confirmDismiss) {
                    confirmModal.modal('hide');
                }
                options.confirmCallback(confirmLink, confirmModal);
            });

            if (options.confirmAutoOpen) {
                confirmModal.modal('show');
            }
        });

        function defaultCallback(target, modal)
        {
            window.location = $(target).attr('href');
        }
    };
})(jQuery);
