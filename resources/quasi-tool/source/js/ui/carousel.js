/**
 * Wrapper class that handles slider functionality.
 */
export class UiCarousel {

    static get ELEMENT_CLASS_NAME() {
        return "bct_carousel";
    }

    static get SLIDE_CLASS_NAME() {
        return "bct_slide";
    }

    static get ACTIVE_CLASS_NAME() {
        return "bct_slide_active";
    }

    static get DEFAULT_CONFIG() {
        return {
            slides: '.' + UiCarousel.SLIDE_CLASS_NAME,
            prevButton: null,
            nextButton: null,
            activeClass: UiCarousel.ACTIVE_CLASS_NAME,
            active: 0,
            onChanged: (index) => {}
        };
    }

    /**
     * Constructor for a new UiCarousel.
     *
     * @param {HTMLElement} elem The HTMLElement object representing the buttons group
     *
     * @param {Object} config The configuration information for the new UiButtonsGroup.
     *
     * @param {HTMLElement|String} config.slides The HTMLElements or CSS selector that specifies the
     *  slide elements.
     *
     * @param {HTMLElement|String} config.prevButton The HTMLElement or CSS selector that specifies the
     *  previous slide button.
     *
     * @param {HTMLElement|String} config.prevButton The HTMLElement or CSS selector that specifies the
     *  next slide button.
     *
     * @param {String} config.activeClass Defaults to 'active'. CSS-class added to the active button
     *
     * @param {Number|null} config.active Currently active slide
     *
     * @param {Function} config.onChanged Called when the selected slide is changed.
     */
    constructor(elem, config) {
        const conf = Object.assign(UiCarousel.DEFAULT_CONFIG, config);

        this.element = elem;
        this.slides = typeof (conf.slides) === 'string'
            ? elem.querySelectorAll(conf.slides) : conf.slides;
        this.prevButton = typeof (conf.prevButton) === 'string'
            ? elem.querySelector(conf.prevButton) : conf.prevButton;
        this.nextButton = typeof (conf.nextButton) === 'string'
            ? elem.querySelector(conf.nextButton) : conf.nextButton;
        this.activeClass = conf.activeClass;
        this.active = 0;
        this.callbacks = {
            onChanged: conf.onChanged
        };


        this.count = Array.from(this.slides).length;

        this._setup();
    }

    /**
     * Setup elements that make up the UiButtonsGroup.
     * @private
     */
    _setup() {
        this.element.classList.add(UiCarousel.ELEMENT_CLASS_NAME);
        Array.from(this.slides).forEach((slideElem, index) => {
            slideElem.classList.add(UiCarousel.SLIDE_CLASS_NAME);
            if (this.active === index) {
                slideElem.classList.add(this.activeClass);
            } else {
                slideElem.classList.remove(this.activeClass);
            }

            slideElem.style.transform = "translateX(" + 100 * (index) + "%)";
        });
        this.loop = 0 + 1000 * this.count;

        this._bind();
    }

    /**
     * Takes care of binding all relevant events
     * @private
     */
    _bind() {
        this.nextButton.addEventListener('click', this.goNext.bind(this), false);
        this.prevButton.addEventListener('click', this.goPrev.bind(this), false);
    }

    /**
     * Go to next slide
     * @private
     *
     * @param {ClickEvent} e The click event object.
     */
    goNext (e) {
        e.preventDefault();

        this.loop++;

        this.active++;
        if (this.active >= this.count)
            this.active = 0;

        this.goToSlide(this.loop);
    }

    /**
     * Go to prev slide
     * @private
     *
     * @param {ClickEvent} e The click event object.
     */
    goPrev (e) {
        e.preventDefault();

        this.loop--;

        this.active--;
        if (this.active < 0)
            this.active = this.count - 1;

        this.goToSlide(this.loop);
    }

    /**
     * Go to slide by index
     * @private
     *
     * @param {Number} index The slide index
     */
    goToSlide () {
        Array.from(this.slides).forEach((slideElem, index) => {
            slideElem.style.transform = "translateX(" + 100 * (index - this.loop % this.count) + "%)";
            if (index === this.active) {
                slideElem.classList.add(this.activeClass);
                this.callbacks.onChanged(slideElem);
            } else {
                slideElem.classList.remove(this.activeClass);
            }
        });
    }
}
