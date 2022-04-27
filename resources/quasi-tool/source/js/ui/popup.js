/**
 * Wrapper class that handles popup functionality.
 */
export class UiPopup {

    static get OVERLAY_CLASS_NAME() {
        return "bct_popup_overlay";
    }

    static get WRAPPER_CLASS_NAME() {
        return "bct_popup_wrap";
    }

    static get TITLE_CLASS_NAME() {
        return "bct_popup_title";
    }

    static get CONTENT_CLASS_NAME() {
        return "bct_popup_content";
    }

    static get ACTIONS_CLASS_NAME() {
        return "bct_popup_actions";
    }

    static get DEFAULT_CONFIG() {
        return {
            container: '.CustomizationTool',
            cssClass: '',
            title: null,
            content: '',
            buttons: [{
                title: 'OK',
                cssClass: 'bct_button btn_white'
            }],
            classes: {
                overlay: UiPopup.OVERLAY_CLASS_NAME,
                wrapper: UiPopup.WRAPPER_CLASS_NAME,
                title: UiPopup.TITLE_CLASS_NAME,
                content: UiPopup.CONTENT_CLASS_NAME,
                actions: UiPopup.ACTIONS_CLASS_NAME
            },
            onOpen: () => {},
            onClose: () => {}
        };
    }

    /**
     * Constructor for a new UiPopup.
     *
     * @param {Object} config The configuration information for the new UiButtonsGroup.
     *
     * @param {HTMLElement|String} config.container The HTMLElement or CSS selector that specifies the
     *  popup container.
     *
     * @param {String} config.cssClass The popup css-class
     *
     * @param {String} config.title The popup title
     *
     * @param {String} config.content The popup content
     *
     * @param {Array|null} config.buttons The configuration for the popup buttons
     *
     * @param {Array} config.classes CSS-classes added to the popup
     *
     * @param {Function} config.onOpen Called when popup is opened.
     *
     * @param {Function} config.onClose Called when popup is closed.
     */
    constructor(config) {
        const options = Object.assign(UiPopup.DEFAULT_CONFIG, config);

        this.container = typeof (options.container) === 'string'
            ? document.body.querySelector(options.container) : options.container;
        this.cssClass = options.cssClass;
        this.title = options.title;
        this.content = options.content;
        this.buttons = options.buttons;
        this.classes = options.classes;
        this.callbacks = {
            onOpen: options.onOpen,
            onClose: options.onClose
        };

        this.overlay = null;
    }

    /**
     * Setup elements that make up the UiPopup.
     * @private
     */
    _buildPopup() {
        this.overlay = document.createElement('div');
        this.overlay.setAttribute('class', this.classes.overlay);
        this.container.appendChild(this.overlay);
        this.overlay.addEventListener('click', this.close.bind(this), false);

        let popup = document.createElement('div');
        popup.setAttribute('class', this.classes.wrapper + ' ' + this.cssClass);
        this.overlay.appendChild(popup);

        if (this.title) {
            let title = document.createElement('div');
            title.setAttribute('class', this.classes.title);
            title.innerHTML = this.title;
            popup.appendChild(title);
        }

        let content = document.createElement('div');
        content.setAttribute('class', this.classes.content);
        content.innerHTML = this.content || '';
        popup.appendChild(content);

        if ((this.buttons || []).length) {
            let actions = document.createElement('div');
            actions.setAttribute('class', this.classes.actions);
            popup.appendChild(actions);

            this.buttons.forEach(btn => {
                let button = document.createElement('button');
                button.setAttribute('class', btn.cssClass);
                button.innerText = btn.title;
                actions.appendChild(button);

                if (btn.callback) {
                    button.addEventListener('click', btn.callback, false);
                } else {
                    button.addEventListener('click', () => { this.close(); }, false);
                }
            });
        }
    }

    /**
     * Popup open method
     *
     * @param {ClickEvent|null} event The click event object.
     */
    open (event) {
        if (event) {
            event.preventDefault();
        }

        this._buildPopup();
        this.overlay.setAttribute('aria-expanded', true);

        this.callbacks.onOpen(this.overlay);
    }

    /**
     * Popup close method
     *
     * @param {ClickEvent|null} event The click event object.
     */
    close (event) {
        if (event) {
            event.preventDefault();
        }

        if (!event || event.target === this.overlay) {
            this.overlay.setAttribute('aria-expanded', false);
            this.callbacks.onClose(this.overlay);

            this.overlay.parentNode.removeChild(this.overlay);
            this.overlay = null;
        }
    }
}
