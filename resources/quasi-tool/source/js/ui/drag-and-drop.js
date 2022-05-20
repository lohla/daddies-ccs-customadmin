/**
 * Wrapper class that handles drag&drop functionality.
 */
export class DragAndDrop {

    static get ELEMENT_CLASS_NAME() {
        return "bct_draggable";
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
            classes: {
                element: DragAndDrop.ELEMENT_CLASS_NAME,
                dropzone: '',
                dragStart: DragAndDrop.DRAG_START_CLASS_NAME,
                dragProgress: DragAndDrop.DRAG_PROGRESS_CLASS_NAME,
                dragEnd: DragAndDrop.DRAG_END_CLASS_NAME,
                dropzoneActive: DragAndDrop.DROPZONE_ACTIVE_CLASS_NAME
            },
            onDrop: () => {},
            onDropOutside: () => {}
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
     * @param {Array} config.classes CSS-classes added to the element and drop zone
     *
     * @param {Function} config.onDrop Called when the element is dropped.
     *
     * @param {Function} config.onDropOutside Called when the element is dropped outside drop zone.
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
            onDropOutside: options.onDropOutside
        };

        this._ghostElem = null;
        this._lastCoords = { x: 0, y: 0 };

        this._setup();
    }

    _setup () {
        this.element.classList.add(this.classes.element);

        if (this.dropzone && this.classes.dropzone) {
            this.dropzone.classList.add(this.classes.dropzone);
        }

        this._bind();
    }

    _bind () {
        this.element.addEventListener('dragenter', this._onDragEnter.bind(this), false);
        this.element.addEventListener('dragstart', this._onDragStart.bind(this), false);
        this.element.addEventListener('drag', this._onDragProgress.bind(this), false);
        this.element.addEventListener('dragend', this._onDragEnd.bind(this), false);
    }

    _onDragEnter (event) {
        if (!window._bct_dragging) {
            window._bct_dragging = true;

            this._cleanCssClasses(true);
            this.element.classList.add(this.classes.dragStart);

            this._updateDragCoords(event);

            //this._onDragStart(event);
        }
    }

    _onDragStart (event) {
        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        if (!isSafari && event.dataTransfer && event.dataTransfer.setData) {
            const image = this.element.tagName === 'IMG' ? event.currentTarget : event.currentTarget.querySelector('img');
            if (image) {
                try {
                    event.dropEffect = 'linkMove';
                    event.dataTransfer.setData('text/uri-list', image.src);
                    event.dataTransfer.setData('text/plain', image.src);
                } catch (error) {
                    //this._createGhostElement(this._lastCoords);

                    // Mage HTML5 Drag&Drop image invisible
                    let img = new Image();
                    img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=';
                    event.dataTransfer.setDragImage(img, window.outerWidth, window.outerHeight);
                }
            }
        } else {
            this._createGhostElement(this._lastCoords);
        }
    }

    _onDragProgress (event) {
        this._cleanCssClasses(true);

        this._updateDragCoords(event);
        this._updateGhostElement(this._lastCoords)

        if (this._isInsideDropzone(this._lastCoords)) {
            this.dropzone.classList.add(this.classes.dropzoneActive);
        }
    }

    _onDragEnd (event) {
        this._cleanCssClasses(false);
        this.element.classList.add(this.classes.dragEnd);

        if (this.dropzone && this._isInsideDropzone(this._lastCoords)) {
            this.callbacks.onDrop(event, this.element, this._ghostElem);
        } else {
            this.callbacks.onDropOutside(this.element, this._ghostElem);
        }

        this.clear();
        window._bct_dragging = false;
    }

    _createGhostElement (coords) {
        if (!this._ghostElem) {
            const image = this.element.tagName === 'IMG' ? event.currentTarget : event.currentTarget.querySelector('img');

            if (image) {
                this._ghostElem = image.cloneNode(false);
                this._ghostElem.style.width = Math.min(this.element.clientWidth, 150) + "px";
            } else {
                this.ghostImage = this.element.cloneNode(false);
            }

            this._ghostElem.style.position = "fixed";
            this._ghostElem.style.top = "0";
            this._ghostElem.style.left = "0";
            this._ghostElem.style.opacity = 0.9;
            this._ghostElem.style.visibility = 'hidden';
            this._ghostElem.style.zIndex = -1;
            this.container.appendChild(this._ghostElem);
        }

        if (coords) {
            this._updateGhostElement(coords);
        }
    }

    _updateGhostElement (coords) {
        if (this._ghostElem && coords.x && coords.y) {
            this._ghostElem.style.left = (this._lastCoords.x - this._ghostElem.clientWidth / 2) + "px";
            this._ghostElem.style.top = (this._lastCoords.y - this._ghostElem.clientHeight / 2) + "px";
            this._ghostElem.style.visibility = 'visible';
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

        this.element.removeEventListener('dragstart', this._onDragStart.bind(this));
        this.element.removeEventListener('drag', this._onDragProgress.bind(this));
        this.element.removeEventListener('dragend', this._onDragEnd.bind(this));
    }
}

// Fix for Firefox 'DragEvent' - source https://bugzilla.mozilla.org/show_bug.cgi?id=505521#c87
if(!window.__ffDragEventFixApplied
    && /Firefox\/\d+[\d\.]*/.test(navigator.userAgent)
    && typeof window.DragEvent === 'function'
    && typeof window.addEventListener === 'function') (function(){
    // patch for Firefox bug https://bugzilla.mozilla.org/show_bug.cgi?id=505521
    var cx, cy, px, py, ox, oy, sx, sy, lx, ly;
    function update(e) {
        cx = e.clientX; cy = e.clientY;
        px = e.pageX;   py = e.pageY;
        ox = e.offsetX; oy = e.offsetY;
        sx = e.screenX; sy = e.screenY;
        lx = e.layerX;  ly = e.layerY;
    }
    function assign(e) {
        e._ffix_cx = cx; e._ffix_cy = cy;
        e._ffix_px = px; e._ffix_py = py;
        e._ffix_ox = ox; e._ffix_oy = oy;
        e._ffix_sx = sx; e._ffix_sy = sy;
        e._ffix_lx = lx; e._ffix_ly = ly;
    }
    window.addEventListener('mousemove', update, true);
    window.addEventListener('dragover', update, true);
    // bug #505521 identifies these three listeners as problematic:
    // (although tests show 'dragstart' seems to work now, keep to be compatible)
    window.addEventListener('dragstart', assign, true);
    window.addEventListener('drag', assign, true);
    window.addEventListener('dragend', assign, true);

    var me = Object.getOwnPropertyDescriptors(window.MouseEvent.prototype),
        ue = Object.getOwnPropertyDescriptors(window.UIEvent.prototype);
    function getter(prop,repl) {
        return function() {return me[prop] && me[prop].get.call(this) || Number(this[repl]) || 0};
    }
    function layerGetter(prop,repl) {
        return function() {return this.type === 'dragover' && ue[prop] ? ue[prop].get.call(this) : (Number(this[repl]) || 0)};
    }
    Object.defineProperties(window.DragEvent.prototype,{
        clientX: {get: getter('clientX', '_ffix_cx')},
        clientY: {get: getter('clientY', '_ffix_cy')},
        pageX:   {get: getter('pageX', '_ffix_px')},
        pageY:   {get: getter('pageY', '_ffix_py')},
        offsetX: {get: getter('offsetX', '_ffix_ox')},
        offsetY: {get: getter('offsetY', '_ffix_oy')},
        screenX: {get: getter('screenX', '_ffix_sx')},
        screenY: {get: getter('screenY', '_ffix_sy')},
        x:       {get: getter('x', '_ffix_cx')},
        y:       {get: getter('y', '_ffix_cy')},
        layerX:  {get: layerGetter('layerX', '_ffix_lx')},
        layerY:  {get: layerGetter('layerY', '_ffix_ly')}
    });

    window.__ffDragEventFixApplied = true;
})();
// END Fix for Firefox 'DragEvent'
