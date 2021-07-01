'use strict';
import { Abstract } from '/{{%VERSION%}}/js/core/core'; //used for events
import { Image, Transformer as KonvaTransformer } from 'konva';
import rotateImage from '/{{%VERSION%}}/design/images/Rotate_anchor.png';
import deleteImage from '/{{%VERSION%}}/design/images/Delete_anchor.png';

export class Transformer extends Abstract {
    constructor (options) {
        super(options);
        
        this.settings = Object.assign(this.getDefaultSettings(), options);
        this.node = options.node;
        this.addTo = options.addTo;
        if (!this.addTo) {
            throw new Error('please specify layer');
        }

        this.initTransformer();
        this.initCustomButtons();

        this.setListeners();
        this.draw();

        return this;
    }

    getDefaultSettings() {
        return {
            nodes: [],
            doNotListen: false,
            draggable: true,
            resizeEnabled: true,
            rotateEnabled: true,
            removeEnabled: true,
            color: '#000000',
            keepRatio: true,
            padding: 0,
            borderStrokeWidth: 2,
            borderDash: [4, 4],
            anchorFill: '#ffffff',
            anchorSize: 14,
            anchorStrokeWidth: 2,
            anchorCornerRadius: 0,
            enabledAnchors: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
            rotationSnaps: [0, 45, 90, 135, 180, 225, 270, 315],
            rotateAnchorOffset: 50,
            opacity: 1,
            
            customButtons: {
                rotate: {
                    imageUrl: rotateImage,
                    place: 'rotater',
                    size: 26,
                    offset: { x: 0, y: 0 }
                },
                remove: {
                    imageUrl: deleteImage,
                    place: 'bottom-center',
                    size: 26,
                    offset: { x: 0, y: 26 }
                }
            }
        };
    }

    initTransformer () {
        const options = {
            nodes: [this.settings.node],
            keepRatio: this.settings.keepRatio,
            padding: this.settings.padding,
            borderStroke: this.settings.color,
            borderStrokeWidth: this.settings.borderStrokeWidth,
            borderDash: this.settings.borderDash,
            resizeEnabled: this.settings.resizeEnabled,
            anchorSize: this.settings.anchorSize,
            anchorFill: this.settings.anchorFill,
            anchorStrokeWidth: this.settings.anchorStrokeWidth,
            anchorStroke: this.settings.anchorStroke || this.settings.color,
            anchorCornerRadius: this.settings.anchorCornerRadius,
            enabledAnchors: this.settings.enabledAnchors,
            rotateEnabled: this.settings.rotateEnabled,
            rotationSnaps: this.settings.rotationSnaps,
            rotateAnchorOffset: this.settings.rotateAnchorOffset,
            opacity: this.settings.opacity,
            boundBoxFunc: function(oldBoundBox, newBoundBox) {
                const minSize = {
                    width: this.settings.minWidth || (this.settings.anchorSize + this.settings.anchorStrokeWidth),
                    height: this.settings.minHeight || (this.settings.anchorSize + this.settings.anchorStrokeWidth)
                };
                
                if (newBoundBox.width < minSize.width || newBoundBox.height < minSize.height) {
                    return oldBoundBox;
                }
        
                return newBoundBox;
            }.bind(this)
        };
        
        this.transformer = new KonvaTransformer(options);
        this.addTo.add(this.transformer);
    }
    
    initCustomButtons () {
        this.buttons = [];
        if (this.settings.rotateEnabled && this.settings.customButtons.rotate) {
            this.drawCustomButton(this.node._id + '-rotate', this.settings.customButtons.rotate, (anchor, image) => {
                image.zIndex(Math.max(0, anchor.zIndex() - 1));
            });
        }
        
        if (this.settings.removeEnabled && this.settings.customButtons.remove) {
            if (!this.settings.enabledAnchors.includes(this.settings.customButtons.remove.place)) {
                this.settings.enabledAnchors.push(this.settings.customButtons.remove.place);
                this.transformer.enabledAnchors(this.settings.enabledAnchors);
            }
            this.drawCustomButton(this.node._id + '-delete', this.settings.customButtons.remove, (anchor, image) => {
                anchor.listening(false);
                image.on('click tap', this.deleteNode.bind(this));
            });
        }
    }

    drawCustomButton (name, data, callback) {
        const anchor = this.transformer.findOne('.' + data.place);
        Image.fromURL(data.imageUrl, (image) => {
            this.setCustomButtonPosAndSize(anchor, image, data.size, data.offset);
            anchor.opacity(0);

            image.width(data.size);
            image.height(data.size);

            data.imageObj = image;
            this.buttons.push({
                anchor: anchor,
                image: image,
                size: data.size,
                offset: data.offset
            });
            
            this.transformer.add(image);
            this.draw();
            
            if (typeof(callback) == 'function') {
                callback(anchor, image);
            }
        });
    }
    setCustomButtonPosAndSize (anchor, image, size, offset) {
        const scale = this.node.getStage().scale();

        image.x(anchor.x() - image.width() / 2 + offset.x / scale.x);
        image.y(anchor.y() - image.height() / 2 + offset.y / scale.y);

        this.updateAnchorPosAndSize(anchor, size);
    }

    /**
     * Set new anchor size to cover custom image
     * @param {Object} anchor
     * @param {Number} size
     */
    updateAnchorPosAndSize(anchor, size) {
        if(anchor.width() < size) {
            anchor.width(size).offsetX(size/2);
            anchor.height(size).offsetY(size/2);
        }
    }

    setListeners () {
        this.transformer.getNode().on('transform customSync', this.syncTransformer.bind(this));
        this.on('customDestroy', this.destroy.bind(this));

        if (!this.settings.doNotListen) {
            this.on('delete', this.destroy.bind(this));
        }

        this.transformer.getNode().on('rotationChange', (e) => this.transformer.rotation(e.newVal));
    }
    
    syncTransformer () {
        if (this.buttons.length) {
            setTimeout(() => {
                this.buttons.forEach(button => this.setCustomButtonPosAndSize(button.anchor, button.image, button.size, button.offset));
                this.draw();
            }, 0);
        }
    }
    
    deleteNode () {
        this.trigger('delete');
    }
    
    draw () {
        this.addTo.batchDraw();
    }
    update () {
        this.syncTransformer();
        this.node.fire('customSync');

    }
    forceUpdate () {
        this.transformer.forceUpdate();
        this.buttons.forEach(button => this.setCustomButtonPosAndSize(button.anchor, button.image, button.size, button.offset));
        this.draw();
    }
    destroy () {
        this.transformer.destroy();

        this.stopListening();
        this.off();
    }
}
