/**
 * Wrapper class that handles grouped buttons functionality.
 */
export class UiButtonsGroup {

    static get ELEMENT_CLASS_NAME() {
        return "bct_buttons_group";
    }

    static get BUTTON_CLASS_NAME() {
        return "bct_buttons_group_btn";
    }

    static get ACTIVE_CLASS_NAME() {
        return "selected";
    }

    static get DEFAULT_CONFIG() {
        return {
            activeClass: UiButtonsGroup.ACTIVE_CLASS_NAME,
            buttons: '.' + UiButtonsGroup.BUTTON_CLASS_NAME,
            multiselect: false,
            active: [],
            onChanged: () => {}
        };
    }

    /**
     * Constructor for a new UiButtonsGroup.
     *
     * @param {HTMLElement} elem The HTMLElement object representing the buttons group
     *
     * @param {Object} config The configuration information for the new UiButtonsGroup.
     *
     * @param {String} config.activeClass Defaults to 'active'. CSS-class added to the active button
     *
     * @param {HTMLElement|String} config.buttons The HTMLElements or CSS selector that specifies the
     *  button elements.
     *
     * @param {Boolean} config.multiselect Defaults to false. If true, will allow to select
     *  multiple buttons.
     *
     * @param {Array|null} config.active The array of active buttons
     *
     * @param {Function} config.onChanged Called when the buttons group selection is changed.
     */
    constructor(elem, config) {
        const conf = Object.assign(UiButtonsGroup.DEFAULT_CONFIG, config);

        this.element = elem;
        this.config = Object.assign(UiButtonsGroup.DEFAULT_CONFIG, config);
        this.activeClass = conf.activeClass;
        this.buttons = typeof (conf.buttons) === 'string'
            ? elem.querySelectorAll(conf.buttons) : conf.buttons;
        this.multiselect = conf.multiselect;
        this.active = conf.active;
        if (!this.multiselect && (conf.active || []).length > 1) {
            this.active = [conf.active[0]];
        }
        this.callbacks = {
            onChanged: conf.onChanged
        };
        this.events = {
            buttonClick: this._handleButtonClick.bind(this)
        };

        this._setup();
    }

    /**
     * Setup elements that make up the UiButtonsGroup.
     * @private
     */
    _setup() {
        this.element.classList.add(UiButtonsGroup.ELEMENT_CLASS_NAME);
        Array.from(this.buttons).forEach(btnElem => {
            btnElem.classList.add(UiButtonsGroup.BUTTON_CLASS_NAME);
            if ((this.active || []).indexOf(btnElem.dataset.value) !== -1) {
                btnElem.classList.add(UiButtonsGroup.ACTIVE_CLASS_NAME);
            } else {
                btnElem.classList.remove(UiButtonsGroup.ACTIVE_CLASS_NAME);
            }
        });

        this._bind();
    }

    /**
     * Takes care of binding all relevant events
     * @private
     */
    _bind() {
        Array.from(this.buttons).forEach(btnElem => {
            btnElem.addEventListener('click', this.events.buttonClick, false);
        });
    }

    /**
     * Called when one of the grouped buttons is clicked
     * @private
     *
     * @param {ClickEvent} e The click event object.
     */
    _handleButtonClick(e) {
        const buttonElem = e.currentTarget;
        const details = {
            button: buttonElem,
            value: buttonElem.dataset.value,
            enabled: true
        };

        if (this.multiselect) {
            buttonElem.classList.toggle(UiButtonsGroup.ACTIVE_CLASS_NAME);
            details.enabled = buttonElem.classList.contains(UiButtonsGroup.ACTIVE_CLASS_NAME);

            this.active = Array.from(this.buttons).map(btnElem => {
                return btnElem.classList.contains(UiButtonsGroup.ACTIVE_CLASS_NAME) ? btnElem.dataset.value : null;
            }).filter(a => a !== null);
        } else {
            Array.from(this.buttons).forEach(btnElem => {
                btnElem.classList.remove(UiButtonsGroup.ACTIVE_CLASS_NAME);
            });
            buttonElem.classList.add(UiButtonsGroup.ACTIVE_CLASS_NAME);
            this.active = [details.value];
        }

        const event = new CustomEvent('ui-buttons-group-changed', { detail: details });
        this.element.dispatchEvent(event);

        this.callbacks.onChanged(details);
    }

    /**
     * Destructor for UiButtonsGroup.
     */
    destroy() {
        this.element.classList.remove(UiButtonsGroup.ELEMENT_CLASS_NAME);
        Array.from(this.buttons).forEach(btnElem => {
            btnElem.classList.remove(UiButtonsGroup.BUTTON_CLASS_NAME);
            btnElem.classList.remove(UiButtonsGroup.ACTIVE_CLASS_NAME);
            btnElem.removeEventListener('click', this.events.buttonClick, false);
        });
    }
}
