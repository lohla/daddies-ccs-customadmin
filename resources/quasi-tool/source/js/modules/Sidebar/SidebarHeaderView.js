'use strict';
import { View } from '/{{%VERSION%}}/js/core/core';
import { app } from '/{{%VERSION%}}/js/app';
import template from '/{{%VERSION%}}/html/templates/SidebarHeaderView.html';

export class SidebarHeaderView extends View {
    initialize() {
        this.importTemplate = template;
        this.collaborationConfig = app.config.tools.collabConfig || null;
        this.className = this.getClassName();
        this._internal = {}; //Used for getters / setters and storing original values. Do not access directly.
        this.defaultTitle = 'Customization Tools';

        this.render();

        return this;
    }

    getClassName() {
        let classes = 'bct_sidebar_header';

        if (this.isDesktopSkinImagePresented()) {
            classes += ' bct_desktop_collab_header';
        }

        if (this.isMobileSkinImagePresented()) {
            classes += ' bct_mobile_collab_header';
        }

        return classes;
    }

    getSkinImages() {
        return {
            'main': this.isDesktopSkinImagePresented(),
            'mobile': this.isMobileSkinImagePresented()
        };

    }

    isDesktopSkinImagePresented() {
        return (this.hasSkinImageConfig() && this.collaborationConfig.skinImage.main) ?
            this.collaborationConfig.skinImage.main : false;
    }

    isMobileSkinImagePresented() {
        return (this.hasSkinImageConfig() && this.collaborationConfig.skinImage.mobile) ?
            this.collaborationConfig.skinImage.mobile : false;
    }

    hasSkinImageConfig() {
        return (this.collaborationConfig && this.collaborationConfig.skinImage);
    }

    setHeaderConfig() {
        return {
            breakpoint: app.enums.MOBILE_BREAKPOINT,
            title: this.title,
            isMainPage: (!app.router || app.router.routeToGo === app.router.ROUTE_PATH.MAIN),
            skinImage: this.getSkinImages()
        };
    }

    /**
     * should be in a model but meh
     * */
    set title(title) {
        this._internal.title = title;

        this.render();
    }

    get title() {
        return this._internal.title || this.defaultTitle;
    }

    render() {
        this.template('SidebarHeaderView', this.setHeaderConfig(), false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
        }, console.error.bind(console));
    }

    toggleHeaderBackButton(flag) {
        let element = this.el.querySelector('.bct_sidebar_header_back');
        flag = typeof flag === 'boolean' ? flag : !element.classList.contains('hiddenCustomizationTool');
        if (element) {

            element.classList.toggle('hiddenCustomizationTool', flag);
        }
    }
}
