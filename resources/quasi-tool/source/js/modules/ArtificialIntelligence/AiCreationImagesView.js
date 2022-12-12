'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { ItemsLibraryView } from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup.js';
import template from '/{{%VERSION%}}/html/templates/ArtificialIntelligence/AiCreationImagesView.html';

export class AiCreationImagesView extends ItemsLibraryView {
    initialize (options) {
        options.importTemplate = template;
        options.className = 'aiCreationImages bct_tool_wrap';
        options.sidebarConf = {
            title: this.getSidebarTitle(options.mobile),
            additionalClass: 'aiImagesView',
            columnsNum: 1,
            showInfo: false
        };

        this.selectAfterInit = options.imageUid || null;
        this.selected = null;
        this.selectedClass = 'selected';
        this.previewPopup = null;

        app.aiCollection.on('aiImage:select', this.setSelectedImage, this);

        return super.initialize(options);
    }

    render () {
        const data = {
            description: this.model.get('description'),
            items: this.model.get('images'),
            columnsNum: this.sidebarConf.columnsNum,
            canCreateNew: !app.aiCollection.isLimitExceeded(),
            mobile: this.mobile
        };
        this.template('AiCreationImagesView', data, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));
            this.afterRender();
        }, console.error.bind(console));
    }

    afterRender () {
        app.aiCollection.current = this.model.get('uid');

        if (!this.mobile) {
            // set Images list css
            const imagesWrap = this.el.querySelector('.aiImagesList');
            const offset = imagesWrap.getBoundingClientRect().top + this.el.querySelector('.bct_tool_buttons').clientHeight;
            imagesWrap.style.maxHeight = 'calc(100vh - ' + Math.ceil(offset) + 'px)';
        }

        if (this.selectAfterInit) {
            this.setSelectedImage(this.selectAfterInit);
        }

        super.afterRender();
    }

    getSidebarTitle (mobile) {
        if (mobile) {
            return ('<span class="bct_header_txt_center">' + this.model.get('description') + '</span>');
        }

        return ('<span class="bct_header_txt_left">' + app.sidebarHeaderView.title + '</span>'
                + ' <span class="bct_header_note_right">'
                        + app.aiCollection.getCreationsList().length + '/' + app.aiCollection.limit + ' Requests Used'
                + '</span>');
    }

    /**
     * Get AI Creation Image by UID
     * @param {String} uid
     * @return {Object|null}
     */
    getImageByUid (uid) {
        return this.model.get('images').find((image) => { return image.uid === uid });
    }

    /**
     * @param {String|null} imageUid
     */
    setSelectedImage (imageUid) {
        this.selected = imageUid;
        Array.from(this.el.querySelectorAll('.aiImagesList .items_ai_image')).forEach(elem => {
            elem.classList.remove(this.selectedClass);
            if (imageUid && elem.dataset.uid === imageUid) {
                elem.classList.add(this.selectedClass);

                // if image element is not visible - scroll to this image
                if (!this.mobile) {
                    const holder = elem.closest('.aiImagesList');
                    const elemRect = elem.getBoundingClientRect()
                    const holderRect = holder.getBoundingClientRect()
                    const elemVisible = elemRect.top <= holderRect.top
                        ? holderRect.top - elemRect.top <= elemRect.height
                        : elemRect.bottom - holderRect.bottom <= elemRect.height;

                    if (!elemVisible) {
                        holder.scrollTo(0, elem.offsetTop)
                    }
                }
            }
        });
    }

    /**
     * AI Image click handler (mobile preview popup)
     * @param {Event} e
     * @param {HTMLElement} target
     */
    itemClickHandler(e, target) {
        e.preventDefault();

        this.setSelectedImage(target.dataset.uid);
        app.itemsCollection.removeTransformers();

        if (this.mobile) {
            if (this.previewPopup) {
                const popupContent = this.previewPopup.overlay.querySelector('.' + this.previewPopup.classes.content)
                popupContent.innerHTML = target.innerHTML;
            } else {
                this.previewPopup = new UiPopup({
                    cssClass: 'bct_image_preview',
                    title: '',
                    content: target.innerHTML,
                    buttons: [{
                        title: 'Place Image on Artboard',
                        cssClass: 'bct_button bct_secondary',
                        callback: () => {
                            if (this.selected) {
                                this.addItemToArtboard(this.selected, null, null);
                            }
                            this.previewPopup.close(null);
                        }
                    }, {
                        title: 'Hide',
                        cssClass: 'bct_button btn_link_white',
                        callback: () => this.previewPopup.close(null)
                    }],
                    onClose: () => {
                        this.previewPopup = null;
                        this.setSelectedImage(null);
                    }
                });
                this.previewPopup.open(null);
            }
        }
    }

    /**
     * @param {HTMLElement|String} itemElem
     * @param {Object|null} coords
     * @param {FrontStagePlacement|null} dropzone
     */
    addItemToArtboard (itemElem, coords, dropzone) {
        const imageUid = itemElem instanceof HTMLElement ? itemElem.dataset.uid || '' : itemElem;
        const imageData = this.getImageByUid(imageUid);

        if (imageData) {
            const additionalConfig = {
                uid: imageData.uid,
                name: imageData.title || 'AI Image',
                path: imageData.path || null,
                src: imageData.src || null,
                creationUid: this.model.get('uid'),
                rotation: this.isArtboardHorizontal() ? 270 : 0
            };
            app.toolHandler.initAiImageModel(app.itemsCollection, imageData.path || imageData.src, additionalConfig, true)
                .then((imgModel) => {
                    const maxSize = this.maxItemSize ? this.maxItemSize : app.artboard.frontStage.getWorkingArea();
                    imgModel.fitToSize(maxSize);
                    if (coords) {
                        this.setItemPosition(imgModel, coords, dropzone);
                    } else {
                        imgModel.centerElement();
                    }
                });
        }
    }

    remove () {
        if (this.previewPopup) {
            this.previewPopup.close();
        }
        app.aiCollection.current = null;
        app.aiCollection.off('aiImage:select', this.setSelectedImage);

        super.remove();
    }
}
