/**
 * Wrapper class that handles drop-down functionality.
 */
export class UiDropdown {

    static get ELEMENT_CLASS_NAME() {
        return "bct_dropdown";
    }

    static get TRIGGER_CLASS_NAME() {
        return "bct_dropdown_trigger";
    }

    static get CONTENT_CLASS_NAME() {
        return "bct_dropdown_content";
    }

    static get OPTION_CLASS_NAME() {
        return "bct_dropdown_option";
    }

    static get ACTIVE_CLASS_NAME() {
        return "bct_dropdown_opened";
    }

    static get DEFAULT_CONFIG() {
        return {
            activeClass: UiDropdown.ACTIVE_CLASS_NAME,
            trigger: '.' + UiDropdown.TRIGGER_CLASS_NAME,
            content: '.' + UiDropdown.CONTENT_CLASS_NAME,
            options: null,
            closeOnSelectOption: false,
            onOpen: () => {},
            onClose: () => {},
            onOptionSelected: () => {}
        };
    }

    /**
     * Constructor for a new UiDropdown.
     *
     * @param {HTMLElement} elem The HTMLElement object representing the drop-down
     *
     * @param {Object} config The configuration information for the new UiDropdown.
     *
     * @param {String} config.activeClass Defaults to 'active'. CSS-class added to the opened drop-down
     *
     * @param {HTMLElement|String} config.trigger The HTMLElement or CSS selector that specifies the
     *  trigger element. This element is responsible for open/close actions.
     *
     * @param {HTMLElement|String} config.content The HTMLElement or CSS selector that specifies the
     *  drop-down content element.
     *
     * @param {HTMLElement|String} config.options The HTMLElements or CSS selector that specifies the
     *  drop-down content options. Can be used for `change` event-handler
     *
     * @param {Boolean} config.closeOnSelectOption Defaults to false. If true, will
     *  drop-down will be closed when option is clicked.
     *
     * @param {Function} config.onOpen Called when the drop-down is opened.
     *
     * @param {Function} config.onClose Called when the drop-down is closed.
     *
     * @param {Function} config.onOptionSelected Called when the drop-down option is selected.
     */
    constructor(elem, config) {
        const conf = Object.assign(UiDropdown.DEFAULT_CONFIG, config);

        this.element = elem;
        this.config = Object.assign(UiDropdown.DEFAULT_CONFIG, config);
        this.activeClass = conf.activeClass;
        this.triggerElem = typeof (conf.trigger) === 'string'
            ? elem.querySelectorAll(conf.trigger) : conf.trigger;
        this.contentElem = typeof (conf.content) === 'string'
            ? elem.querySelector(conf.content) : conf.content;
        this.optionsElem = typeof (conf.options) === 'string'
            ? elem.querySelectorAll(conf.options) : conf.options;
        this.closeOnSelectOption = conf.closeOnSelectOption;
        this.callbacks = {
            onOpen: conf.onOpen,
            onClose: conf.onClose,
            onOptionSelected: conf.onOptionSelected
        };

        this.opened = false;
        this.globalListener = void 0;

        this._setup();
    }

    /**
     * Setup elements that make up the UiDropdown.
     * @private
     */
    _setup() {
        this.element.classList.add(UiDropdown.ELEMENT_CLASS_NAME);
        this.contentElem.classList.add(UiDropdown.CONTENT_CLASS_NAME);
        Array.from(this.triggerElem || []).forEach(triggerElem => {
            triggerElem.classList.add(UiDropdown.TRIGGER_CLASS_NAME);
        });
        Array.from(this.optionsElem || []).forEach(triggerElem => {
            triggerElem.classList.add(UiDropdown.OPTION_CLASS_NAME);
        });

        this._bind();
    }

    /**
     * Takes care of binding all relevant events
     * @private
     */
    _bind() {
        Array.from(this.triggerElem || []).forEach(triggerElem => {
            triggerElem.addEventListener('click', this.toggle.bind(this), false);
        });
        Array.from(this.optionsElem || []).forEach(optionElem => {
            optionElem.addEventListener('click', this._handleOptionClick.bind(this), false);
        });
    }

    /**
     * Show/hide drop-down
     *
     * @param {Event} event
     */
    toggle(event) {
        if (!this.opened) {
            this.open();
        } else {
            this.close();
        }
    }

    /**
     * Open the drop-down
     */
    open() {
        this.element.classList.add(this.activeClass);
        this.opened = true;
        this._attachGlobalListeners();

        this.element.dispatchEvent(new CustomEvent('ui-dropdown-open'));
        this.callbacks.onOpen();
    }

    /**
     * Close the drop-down
     */
    close() {
        this.element.classList.remove(this.activeClass);
        this.opened = false;
        this._detachGlobalListeners();

        this.element.dispatchEvent(new CustomEvent('ui-dropdown-close'));
        this.callbacks.onClose();
    }

    /**
     * Called when drop-down option is clicked
     * @private
     *
     * @param {ClickEvent} e The click event object.
     */
    _handleOptionClick(e) {
        const optionElem = e.currentTarget;

        const event = new CustomEvent('ui-dropdown-option', { detail: { option: optionElem } });
        this.element.dispatchEvent(event);

        this.callbacks.onOptionSelected(optionElem);

        if (this.closeOnSelectOption) {
            this.close();
        }
    }

    /**
     * Attache global event to handle outer click
     * @private
     */
    _attachGlobalListeners() {
        this.globalListener = this._handleOuterClick.bind(this);
        document.body.addEventListener('mousedown', this.globalListener);
    }

    /**
     * Detach a global event when UiDropdown has been closed
     * @private
     */
    _detachGlobalListeners() {
        if (this.globalListener) {
            document.body.removeEventListener('mousedown', this.globalListener);
            this.globalListener = void 0;
        }
    }

    /**
     * Called when body is clicked - close drop-down if needed.
     * @private
     *
     * @param {MousedownEvent} e The mousedown event object.
     */
    _handleOuterClick(e) {
        const target = e.target;

        if (this.opened && target !== this.element && !this.element.contains(target)) {
            this.close();
        }
    }

    /**
     * Destructor for UiDropdown.
     */
    destroy() {
        if (this.opened) {
            this.close();
        }
    }
}
