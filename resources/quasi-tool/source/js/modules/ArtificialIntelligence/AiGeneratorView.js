'use strict';

import { app } from '/{{%VERSION%}}/js/app.js';
import { View } from '/{{%VERSION%}}/js/core/core.js';
import { UiPopup } from '/{{%VERSION%}}/js/ui/popup.js';
import { AIHelper } from '/{{%VERSION%}}/js/Helpers/AI.js';
import template from '/{{%VERSION%}}/html/templates/ArtificialIntelligence/AiGeneratorView.html';

export class AiGeneratorView extends View {
    initialize (options) {
        this.importTemplate = template;
        this.className = 'aiGeneratorView bct_tool_wrap';
        this.events = {
            'click .showPrompt' : 'showPromptScreen',
            'keyup .textAreaInput' : '_textAreaChanged',
            'change .textAreaInput' : '_textAreaChanged',
            'click .generateBtn' : 'generateCollection',
            'click .backToItems' : 'navigateHome'
        };

        this.mobile = !!options.mobile;
        this.infoRequired = options.infoRequired;
        this.promptScreen = false;
        this.infoPopup = null;
        this.hiddenClass = 'hiddenCustomizationTool';

        this.infoWrap = null;
        this.promptWrap = null;
        this.textInput = null;

        this.render();
        return this;
    }

    /**
     * Render template
     */
    render () {
        const data = {
            skipInfo: app.aiCollection.getCreationsList().length > 0,
            limit: app.aiCollection.limit,
            mobile: this.mobile,
            hiddenClass: this.hiddenClass
        };
        this.template('AiGeneratorView', data, false).then((html) => {
            this.appendNodesToThisEl(this.parseHtmlString(html));

            if (!this.checkLimitations()) {
                this.navigateHome();
                return;
            }

            this.infoWrap = this.el.querySelector('.aiGeneratorInfo');
            this.promptWrap = this.el.querySelector('.aiGeneratorPrompt');
            this.textInput = this.promptWrap.querySelector('.textAreaInput');

            if (data.skipInfo && !this.infoRequired) {
                this.showPromptScreen();
            } else {
                this.showInfoScreen();
            }
        }, console.error.bind(console));
    }

    /**
     * Show AI Generator info
     */
    showInfoScreen () {
        app.sidebarHeaderView.title = this.mobile ? 'DALL·E AI Generator' : ' ';
        this.infoWrap.classList.remove(this.hiddenClass);
        this.promptWrap.classList.add(this.hiddenClass);
        this.promptScreen = false;

        if (this.mobile) {
            if (!this.infoPopup) {
                this.infoPopup = new UiPopup({
                    cssClass: 'aiGeneratorInfoPopup',
                    title: '',
                    content: this.infoWrap.outerHTML,
                    buttons: [],
                    onOpen: (overlay) => {
                        overlay.querySelector('.showPrompt').addEventListener('click', this.showPromptScreen.bind(this));
                        overlay.querySelector('.backToItems').addEventListener('click', this.navigateHome.bind(this));
                    },
                    onClose: () => {
                        this.infoPopup = null;
                        if (!this.promptScreen) {
                            this.navigateHome();
                        }
                    }
                });
            }
            this.infoPopup.open(null);
        }
    }

    /**
     * Show AI Generator text description
     */
    showPromptScreen () {
        app.sidebarHeaderView.title = 'Enter a Detailed Description';
        this.infoWrap.classList.add(this.hiddenClass);
        this.promptWrap.classList.remove(this.hiddenClass);
        this.promptScreen = true;

        if (this.mobile && this.infoPopup) {
            this.infoPopup.close(null);
        }
        this.focusTextarea();
    }

    /**
     * Check AI Creations limits
     * @return {boolean}
     */
    checkLimitations () {
        if (app.aiCollection.isLimitExceeded()) {
            this.showErrorPopup('You can only generate ' + app.aiCollection.limit + ' unique descriptions based on DALL·E’s limitations.');
            return false;
        }

        return true;
    }

    /**
     * Set textarea focus are the end
     */
    focusTextarea () {
        setTimeout(() => {
            if (this.mobile) {
                this.textInput.setAttribute('autofocus', 'autofocus');
                this.textInput.click();
                this.textInput.focus();
            } else {
                this.textInput.focus();
                this.textInput.setSelectionRange(this.textInput.value.length, this.textInput.value.length);
            }
        }, 0);
    }

    /**
     * Textarea 'keyup', 'change' events handler
     * @param {Event} event
     * @private
     */
    _textAreaChanged (event) {
        let value = event.target.value.trim();
        let generateBtn = this.el.querySelector('.generateBtn');
        generateBtn.classList.toggle('disabled', !value.length);
    }

    /**
     * Call OpenAI API to generate images collection
     */
    generateCollection () {
        const textValue = this.textInput.value.trim();

        if (!textValue) {
            this.focusTextarea();
            return;
        }

        if (!this.checkLimitations()) {
            return;
        }

        app.main.toggleOverlay(true);
        AIHelper.createDalleImages(textValue)
            .then((result) => {
                const newItem = app.aiCollection.addCreation({
                    description: textValue,
                    created: result.created * 1000,
                    images: result.data
                });
                app.main.toggleOverlay(false);

                if (newItem) {
                    app.router.navigate(app.router.ROUTE_PATH.AI_IMAGES, { silent: false }, newItem);
                }
            })
            .catch((error) => {
                this.showErrorPopup(error.message || 'Something went wrong');
                app.main.toggleOverlay(false);
            });
    }

    /**
     * Show error message
     * @param message
     */
    showErrorPopup (message) {
        let popup = new UiPopup({
            cssClass: 'aiErrorPopup',
            title: 'DALL·E AI Generator',
            content: message
        });
        popup.open(null);
    }

    /**
     * Navigate to the main screen
     */
    navigateHome () {
        if (this.mobile && this.infoPopup) {
            this.infoPopup.close(null);
        }
        app.main.navigateHome();
    }
}
