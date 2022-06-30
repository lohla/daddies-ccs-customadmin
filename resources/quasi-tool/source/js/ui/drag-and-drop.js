import { throttle } from 'underscore';

/**
 * Wrapper class that handles drag&drop functionality.
 */
export class DragAndDrop {

    static get ELEMENT_CLASS_NAME() {
        return "bct_draggable";
    }

    static get GHOST_CLASS_NAME() {
        return "bct_draggable_ghost";
    }

    static get DRAG_START_CLASS_NAME() {
        return "bct_drag_start";
    }

    static get DRAG_PROGRESS_CLASS_NAME() {
        return "bct_dragging";
    }

    static get DRAG_END_CLASS_NAME() {
        return "bct_drag_end";
    }

    static get DROPZONE_ACTIVE_CLASS_NAME() {
        return "bct_dropzone_active";
    }

    static get DEFAULT_CONFIG() {
        return {
            dropzone: null,
            container: document.body,
            draggableElement: null,
            classes: {
                element: DragAndDrop.ELEMENT_CLASS_NAME,
                dropzone: '',
                ghostElement: DragAndDrop.GHOST_CLASS_NAME,
                dragStart: DragAndDrop.DRAG_START_CLASS_NAME,
                dragProgress: DragAndDrop.DRAG_PROGRESS_CLASS_NAME,
                dragEnd: DragAndDrop.DRAG_END_CLASS_NAME,
                dropzoneActive: DragAndDrop.DROPZONE_ACTIVE_CLASS_NAME
            },
            onDrop: () => {},
            onDropOutside: () => {},
            onClick: () => {}
        };
    }

    /**
     * Constructor for a new UiButtonsGroup.
     *
     * @param {HTMLElement} elem The HTMLElement object representing the buttons group
     *
     * @param {Object} config The configuration information for the new UiButtonsGroup.
     *
     * @param {HTMLElement|String} config.dropzone The HTMLElement or CSS selector that specifies the
     *  Drop Zone element.
     *
     * @param {HTMLElement|String} config.container The HTMLElement or CSS selector that specifies the
     *  container element.
     *
     * @param {HTMLElement|String|null} config.draggableElement The HTMLElement or CSS selector that specifies the
     *  container element.
     *
     * @param {Array} config.classes CSS-classes added to the element and drop zone
     *
     * @param {Function} config.onDrop Called when the element is dropped.
     *
     * @param {Function} config.onDropOutside Called when the element is dropped outside drop zone.
     *
     * @param {Function} config.onClick Called when the element is clicked.
     */
    constructor(elem, config) {
        const options = Object.assign(DragAndDrop.DEFAULT_CONFIG, config);

        this.element = elem;
        this.dropzone = typeof (options.dropzone) === 'string'
            ? elem.querySelector(options.dropzone) : options.dropzone;
        this.container = typeof (options.container) === 'string'
            ? elem.querySelector(options.container) : options.container;
        this.classes = options.classes;
        this.callbacks = {
            onDrop: options.onDrop,
            onDropOutside: options.onDropOutside,
            onClick: options.onClick
        };

        let draggableElem = null;
        if (options.draggableElement) {
            draggableElem = typeof (options.draggableElement) === 'string'
                ? elem.querySelector(options.draggableElement) : options.draggableElement;
        }
        this.draggableElem = draggableElem || elem;

        this._isMouseDowned = false;
        this._ghostElem = null;
        this._lastCoords = { x: 0, y: 0 };

        this._setup();
    }

    _setup () {
        this.element.classList.add(this.classes.element);

        if (this.dropzone && this.classes.dropzone) {
            this.dropzone.classList.add(this.classes.dropzone);
        }

        const isImage = this.element.tagName === 'IMG';
        this._draggableElem = isImage ? this.element : this.element.querySelector('img');
        if (!this._draggableElem) {
            this._draggableElem = this.element;
        }

        this._bind();
    }

    _bind () {
        this._mouseDownHandler = this._onMouseDown.bind(this);
        this._mouseUpHandler = this._onMouseUp.bind(this);
        this._dragProgressHandler = throttle((event) => {
            this._onDragProgress(event);
        }, 10, { leading: false });

        // Attach drag start & drag end event listeners
        this.element.addEventListener('mousedown', this._mouseDownHandler, false);
        this.element.addEventListener('mouseup', this._mouseUpHandler, false);
    }

    _onMouseDown (event) {
        event.preventDefault();
        this._isMouseDowned = true;

        // Start actual dragging in 200 ms in order to differentiate `click` vs `drag`
        window.setTimeout(() => {
            if (this._isMouseDowned) {
                this._onDragStart(event);
            }
        }, 200);
    }

    _onMouseUp (event) {
        this._isMouseDowned = false;

        if (window._bct_dragging) {
            this._onDragEnd(event);
        } else {
            this.callbacks.onClick(event, this.element);
        }
    }

    _onDragStart (event) {
        event.preventDefault();

        if (!window._bct_dragging) {
            window._bct_dragging = this;
            this.container.addEventListener('mousemove', this._dragProgressHandler, false);

            this._cleanCssClasses(true);
            this.element.classList.add(this.classes.dragStart);

            this._updateDragCoords(event);
            this._createGhostElement(this._lastCoords);
        }
    }

    _onDragProgress (event) {
        if (!window._bct_dragging)
            return;

        const instance = window._bct_dragging;
        instance._cleanCssClasses(true);

        instance._updateDragCoords(event);
        instance._updateGhostElementPos(instance._lastCoords);

        if (instance._isInsideDropzone(instance._lastCoords)) {
            instance.dropzone.classList.add(instance.classes.dropzoneActive);
        }
    }

    _onDragEnd (event) {
        this._cleanCssClasses(false);
        this.element.classList.add(this.classes.dragEnd);

        if (this.dropzone && this._isInsideDropzone(this._lastCoords)) {
            this.callbacks.onDrop(event, this.element, this._ghostElem);
        } else {
            this.callbacks.onDropOutside(event, this.element, this._ghostElem, this._lastCoords);
        }

        this.clear();
        window._bct_dragging = false;
        this.container.removeEventListener('mousemove', this._dragProgressHandler);
    }

    _createGhostElement (coords) {
        if (!this._ghostElem) {
            this._ghostElem = this.draggableElem.cloneNode(false);
            this._ghostElem.classList.add(this.classes.ghostElement);
            this._updateGhostElementSize();

            this.element.appendChild(this._ghostElem);
        }

        if (coords) {
            this._updateGhostElementPos(coords);
        }
    }

    _updateGhostElementSize () {
        if (this._ghostElem) {
            this._ghostElem.style.width = this.draggableElem.clientWidth + "px";
            this._ghostElem.style.height = this.draggableElem.clientHeight + "px";
        }
    }

    _updateGhostElementPos (coords) {
        if (this._ghostElem && coords.x && coords.y) {
            this._ghostElem.style.position = "fixed";
            this._ghostElem.style.left = (this._lastCoords.x - this._ghostElem.clientWidth / 2) + "px";
            this._ghostElem.style.top = (this._lastCoords.y - this._ghostElem.clientHeight / 2) + "px";
            this._ghostElem.style.zIndex = 1000;
        }
    }

    _removeGhostElement () {
        if (this._ghostElem) {
            this._ghostElem.parentElement.removeChild(this._ghostElem);
            this._ghostElem = null;
        }
    }

    _updateDragCoords (event) {
        const coords = {
            x: event.clientX || event.pageX,
            y: event.clientY || event.pageY,
        };
        if (coords.x && coords.y) {
            this._lastCoords = coords;
        }
    }

    _isInsideDropzone (coords) {
        if (!this.dropzone)
            return false;

        const dropzonePos = this.dropzone.getBoundingClientRect();

        return (coords.x >= dropzonePos.left && coords.x <= dropzonePos.right
            && coords.y >= dropzonePos.top && coords.y <= dropzonePos.bottom);
    }

    _cleanCssClasses (inProgress) {
        this.element.classList.remove(this.classes.dragStart);
        this.element.classList.remove(this.classes.dragProgress);
        this.element.classList.remove(this.classes.dragEnd);
        if (this.dropzone) {
            this.dropzone.classList.remove(this.classes.dropzoneActive);
        }

        if (inProgress) {
            this.element.classList.add(this.classes.dragProgress);
        }
    }

    clear () {
        this._cleanCssClasses(false);
        this._removeGhostElement();
        this._lastCoords = { x: 0, y: 0 };
    }

    destroy () {
        this.clear();
        this.element.classList.remove(this.classes.element);
        if (this.dropzone && this.classes.dropzone) {
            this.dropzone.classList.remove(this.classes.dropzone);
        }
        this._isMouseDowned = false;

        this.element.removeEventListener('mousedown', this._mouseDownHandler);
        this.element.removeEventListener('mouseup', this._mouseUpHandler);
        this.container.removeEventListener('mousemove', this._dragProgressHandler);
    }
}
