'use strict';

import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { AIImageModel } from '/{{%VERSION%}}/js/modules/ArtificialIntelligence/AIImageModel';
import { Configuration as OpenAIConfig, OpenAIApi } from 'openai';
import template from '/{{%VERSION%}}/html/templates/ArtificialIntelligence/AIView.html';

export class AIView extends View {
    initialize () {
        this.importTemplate = template;
        this.className = 'bct_ai_tool_view bct_tool_wrap';
        this.events = {
            'keyup .textAreaInput' : '_textAreaChanged',
            'change .textAreaInput' : '_textAreaChanged',
            'click .nextStep' : 'generateImage',
            'click .backToItems' : 'navigateHome',
            'click .addImage': 'addImage',
            'click .cancelImage': 'cancelImageChange'
        };

        this.textInput = null;
        this.imageWrap = null;
        this.hiddenClass = 'hiddenCustomizationTool';

        this.openAI = {
            config: new OpenAIConfig({
                apiKey: app.aiApiKey,
            }),
            api: null,
            image: null
        };
        this.render();

        return this;
    }

    /**
     * Render template
     */
    render () {
        const imageSrc = this.model ? (this.model.get('image') || this.model.get('path')) : null;
        const data = {
            text: this.model ? this.model.get('description') : '',
            image: imageSrc || null,
            imageWrapClass: imageSrc ? '' : this.hiddenClass
        };

        this.template('aiView', data, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));

            this.textInput = this.el.querySelector('.textAreaInput');
            this.imageWrap = this.el.querySelector('.aiImageWrapper');
            this.focusTextarea();
        }, console.error.bind(console));
    }

    /**
     * Textarea 'keyup', 'change' events handler
     * @param {Event} event
     * @private
     */
    _textAreaChanged (event) {
        let value = event.target.value.trim();
        let nextBtn = this.el.querySelector('.nextStep');
        nextBtn.classList.toggle('disabled', !value.length);
    }

    /**
     * Set textarea focus are the end
     */
    focusTextarea () {
        setTimeout(() => {
            this.textInput.focus();
            this.textInput.setSelectionRange(this.textInput.value.length, this.textInput.value.length);
        }, 0);
    }

    /**
     * Update AI image (UI and data)
     * @param {String} imageSrc
     * @private
     */
    _updateImage (imageSrc) {
        this.imageWrap.querySelector('img').setAttribute('src', imageSrc);
        this.imageWrap.classList.toggle(this.hiddenClass, !imageSrc);
        this.openAI.image = imageSrc;
    }

    /**
     * Call OpenAI API to generate new image
     */
    generateImage () {
        const textValue = this.textInput.value.trim();

        if (!textValue) {
            this.focusTextarea();
            return;
        }

        if (!this.openAI.api) {
            this.openAI.api = new OpenAIApi(this.openAI.config);
        }

        app.main.toggleOverlay(true);
        this.openAI.api.createImage({
            prompt: textValue,
            n: 1,
            size: "1024x1024",
            response_format: "b64_json"
        }).then((response) => {
            let imageSrc = null;

            if (!response || !response.data || !(response.data.data || []).length) {
                alert('No AI result');
            } else {
                imageSrc = 'data:image/png;base64,' + response.data.data[0].b64_json;
            }

            this._updateImage(imageSrc);
            app.main.toggleOverlay(false);
        })
        .catch((err) => {
            alert('AI result error');
            this._updateImage(null);
            app.main.toggleOverlay(false);
        });
    }

    /**
     * Cancel text and image updates
     */
    cancelImageChange () {
        if (this.model) {
            this.textInput.value = this.model.get('description');
            this._updateImage(this.model.get('image') || this.model.get('path'));
        } else {
            this._updateImage(null);
            this.textInput.value = "";
            this.focusTextarea();
        }
    }

    /**
     * Add/Edit AI Image on the Artboard
     */
    addImage () {
        let attributes = {
            name: 'AI Image',
            description: this.textInput.value,
            image: this.openAI.image,
            backStageItem: null,
            frontStageItem: null
        };

        if (this.model) {
            this.model.replaceImage(attributes, true);
        } else {
            const imgModel = new AIImageModel(attributes, {
                collection: app.itemsCollection,
                navigateAfterInit: true
            });
            app.itemsCollection.add(imgModel);
        }
    }

    /**
     * Navigate to the main screen
     */
    navigateHome () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }
}
