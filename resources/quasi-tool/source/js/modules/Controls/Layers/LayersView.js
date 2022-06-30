'use strict';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { app } from '/{{%VERSION%}}/js/app.js';
import template from '/{{%VERSION%}}/html/templates/Controls/Layers/LayersView.html';

export class LayersView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_layers_item';
        this.events = {
            'dblclick' : 'editElement', /*FIXME? issues when trying to do multiple clicks on up and down arrows*/
            'click .enterLayer' : 'editElement',
            'click .layerUp' : 'moveUp',
            'click .layerDown' : 'moveDown',
            'click .deleteLayer' : 'delete',
            'dragstart' : 'startDrag',
            'dragend' : 'stopDrag',
            'drag' : 'handleDrag',
            'dragenter' : 'dragEnter',
            'dragover' : 'dragOver',
            'dragleave' : 'dragLeave',
            'drop' : 'handleDrop'

        };
        this.el.setAttribute('draggable', true);
        this.render().then(() => {
            this.model.on('change', this.render, this);
            this.model.on('remove', this.remove, this);
            this.listenTo(this.model.collection, 'all', this.render); /*for the sake of updating first or last layer*/
        });
        return this;
    }


    render () {
        let data = Object.assign({}, this.model.attributes);
        data.type = this.determineType();
        data.first = this.isFirstModel();
        data.last = this.isLastModel();
        data.required = this.model.required;

        return this.template('LayersView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }
    determineType () {
        return this.model.type || app.enums.TOOL_TYPE.IMAGE;
    }
    isFirstModel () {
        const index = this.model.collection.indexOf(this.model.id);
        return index === 0;
    }
    isLastModel () {
        const index = this.model.collection.indexOf(this.model.id);
        const lastIndex = this.model.collection.models.length - 1;
        return index === lastIndex;
    }
    moveUp (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.isFirstModel()) {
            this.el.setAttribute('data-animate', 'moveUp');
            this.el.previousSibling.setAttribute('data-animate', 'moveDown');

            window.setTimeout(() => {
                this.el.setAttribute('data-animate', null);
                this.el.previousSibling.setAttribute('data-animate', null);

                this.model.moveUp();
                this.placeThisBeforeEl(this.el.previousSibling);

            }, 300);
        }
        return false;
    }
    moveDown (e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.isLastModel()) {
            this.el.setAttribute('data-animate', 'moveDown');
            this.el.nextSibling.setAttribute('data-animate', 'moveUp');

            window.setTimeout(() => {
                this.el.setAttribute('data-animate', null);
                this.el.nextSibling.setAttribute('data-animate', null);

                this.model.moveDown();
                this.placeThisAfterEl(this.el.nextSibling);

            }, 300);
        }
        return false;
    }
    delete (e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.model.required) {
            this.el.setAttribute('data-animate', 'fadeOut');

            window.setTimeout(() => {
                this.el.setAttribute('data-animate', null);

                this.model.deleteElement();
                // Do not navigate to the main screen if "Layers" tool is enabled and still have items
                //if (!this.model.collection.models.length) {
                    app.main.navigateHome();
                //}

            }, 300);
        }
    }
    editElement () {
        this.model.editElement();
    }
    startDrag (e) {
        this.visibleElement = this.el.cloneNode(true);
        let img = new Image();
        img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=';
        e.dataTransfer.setDragImage(img, 0, 0);
        this.activeDrag = true;
        this.el.classList.add('hideDrag');
        const coordinates = this.getCoordinates(e);
        this.visibleElement.classList.add('dragging');
        this.visibleElement.style.top = coordinates.y + 'px';
        this.visibleElement.style.left = coordinates.x + 'px';
        //this.el.parentNode.prepend(this.visibleElement); //fixme
        e.dataTransfer.setData('modelId', this.model.id);
    }
    stopDrag () {
        this.activeDrag = false;
        this.el.classList.remove('hideDrag');
        this.el.style.top = '';
        this.el.style.left = '';
        //this.el.parentNode.removeChild(this.visibleElement); //fixme
        this.visibleElement = void 0;
    }
    handleDrag (e) {
        if (this.activeDrag) {
            const coordinates = this.getCoordinates(e);
            this.visibleElement.style.top = coordinates.y + 'px';
            this.visibleElement.style.left = coordinates.x + 'px';
        }
    }
    dragEnter (e) {
        if (!this.activeDrag && this.checkDragType(e)) {
            e.preventDefault();
            e.stopPropagation();
            let isHigher = this.isHigher();
            if (isHigher) {
                this.el.classList.add('layerDragOverUp');
            } else {
                this.el.classList.add('layerDragOverDown');
            }
        }
    }
    dragOver (e) {
        if (this.checkDragType(e)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }
    dragLeave (e) {
        if (!this.activeDrag && this.checkDragType(e)) {
            this.removeDragClasses();
        }
    }
    handleDrop (e) {
        if (!this.activeDrag) { /*FIXME magic selector?*/
            const modelId = e.dataTransfer.getData('modelId');
            const referenceModelId = this.model.id;
            const isHigher = this.isHigher();
            const el = this.el.parentNode.querySelector('.hideDrag'); /*FIXME? magic selector*/
            this.removeDragClasses();
            if (isHigher) {
                this.placeDragElementBeforeThis(el);
                this.model.collection.placeBefore(referenceModelId, modelId);
            } else {
                this.placeElementAfterThis(el);
                this.model.collection.placeAfter(referenceModelId, modelId);
            }
        }
    }
    /*what about refactoring this?*/
    placeDragElementBeforeThis (el) {
        return this.el.parentNode.insertBefore(el, this.el);
    }
    placeThisBeforeEl (el) {
        return this.el.parentNode.insertBefore(this.el, el);
    }
    placeElementAfterThis (el) {
        const nextEl = this.el.nextSibling;
        let res;
        if (nextEl) {
            res = this.el.parentNode.insertBefore(el, nextEl);
        } else {
            res = this.el.parentNode.appendChild(el);
        }
        return res;
    }
    placeThisAfterEl (nextEl) {
        return this.el.parentNode.insertBefore(nextEl, this.el);
    }
    removeDragClasses () {
        this.el.classList.remove('layerDragOverUp', 'layerDragOverDown');
    }
    getCoordinates (e) {
        let positionY, positionX;
        if (e.type === 'touchmove') {
            positionY = e.touches[0].clientY;
            positionX = e.touches[0].clientX;
        } else {
            positionY= e.clientY;
            positionX= e.clientX;
        }
        let offset = this.el.getBoundingClientRect();
        return {
            x : positionX - offset.width / 2,
            y : positionY - offset.height / 2
        };
    }
    isHigher () {
        let res = false;
        let node = this.el;
        while(node && !res) {
            if(node.classList.contains('hideDrag')) { /*FIXME? magic selector*/
                res = true;
            } else {
                node = node.previousSibling;
            }
        }
        return !res;
    }
    checkDragType (e) { //FIXME other elements can be dragged over as well. Check for the type of LayerView
        const items = e.dataTransfer.items;
        return items.length <= 0 || items[0].kind !== 'file';
    }

    remove () {
        this.model.off('change', this.render);
        this.model.off('remove', this.remove);
        this.stopListening(this.model.collection, 'all', this.render);

        super.remove();
    }
}
