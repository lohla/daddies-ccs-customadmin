class AdminQuasiTool {
    constructor() {
        if (typeof (window.CustomizationTool) === 'undefined') {
            console.error('Error - Quasi Tool is not initialised on the page');
            return;
        }

        this.quasiTool = window.CustomizationTool;
        this.toolInstance = null;
        this.popup = null;

        this.initPopup();
    }

    /*----- Popup -----*/
    initPopup() {
        const wrap = $('<div class="customPopup"></div>'),
            content = $('<div class="customPopup_content"></div>').appendTo(wrap);

        this.popup = {
            coreEl: wrap,
            content: content,
            open: function () {
                document.body.style.position = 'fixed';
                document.body.style.top = -window.scrollY + 'px';
                jQuery(document.body).append(wrap);
            },
            close: function () {
                wrap.remove();

                document.body.style.position = '';
                document.body.style.top = '';
            }
        };
    }

    openCustomizationPopup(config, exportResultFunc) {
        if (this.toolInstance !== null) {
            this.toolInstance.destroy();
        }

        const toolOpts = {
            el: this.popup.content[0],
            config: config,
            exportResult: exportResultFunc.bind(this),
            closeTool: this.closeCustomizationPopup.bind(this)
        };

        this.popup.open();
        this.toolInstance = new window.CustomizationTool.Main(toolOpts);
    }

    closeCustomizationPopup() {
        this.toolInstance.destroy();
        this.toolInstance = null;
        this.popup.close();
    }
}

module.exports = AdminQuasiTool;
