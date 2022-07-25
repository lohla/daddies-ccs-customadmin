import { app } from "/{{%VERSION%}}/js/app";
import { View } from "/{{%VERSION%}}/js/core/core/View";
import { UploadImageView } from "/{{%VERSION%}}/js/modules/Controls/Image/UploadImageView";
import { BackgroundSelector } from "/{{%VERSION%}}/js/modules/BackgroundColor/BackgroundSelectorResolver";
import { DomHelper } from "/{{%VERSION%}}/js/Helpers/Dom";
import template from "/{{%VERSION%}}/html/templates/Patches/CustomPatchView.html";

export class CustomPatchView extends View {
    initialize (options) {
        this.className = 'bct_custom_patch bct_tool_wrap';
        this.importTemplate = template;
        this.mobile = options.mobile;
        this.events = {
            'click .bct_cancel' : 'navigateMainScreen',
            'click .bct_done' : 'onComplete'
        };

        this.render();
        return this;
    }

    render () {
        this.template('CustomPatchView', {}, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));

            this.initUploadImageTool();
            this.initBackgroundTool();
        }, console.error.bind(console));
    }

    initUploadImageTool () {
        const imgElem = this.el.querySelector('.bct_addImage_tool');
        const uploadImageView = new UploadImageView();
        DomHelper.replaceNodes([imgElem], uploadImageView.el);
    }

    initBackgroundTool () {
        const bgElem = this.el.querySelector('.backgroundColorTool');

        if (!this.mobile) {
            const backgroundSelector = new BackgroundSelector({
                type: app.enums.BACKGROUND_SELECTOR_TYPE.SIMPLE,
                config: {},
                colorData: app.artboard.background
            });
            DomHelper.replaceNodes([bgElem], backgroundSelector.backgroundComponent.el);
        } else {
            DomHelper.cleanNode(bgElem);
        }
    }

    onComplete () {
        app.creationsCollection.setCreationFromArtboard(app.enums.TOOL_TYPE.CUSTOM_PATCH);
        this.navigateMainScreen();
    }

    navigateMainScreen () {
        app.creationsCollection.setCurrent(null);
        app.router.navigate(app.router.ROUTE_PATH.MAIN, { force: true });
    }
}
