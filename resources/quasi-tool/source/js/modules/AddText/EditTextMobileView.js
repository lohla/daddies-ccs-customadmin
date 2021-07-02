'use strict';
import { app } from '/{{%VERSION%}}/js/app.js';
import { EditTextView } from './EditTextView.js';
import { ChangeTextView, TextFontView, TextColorView, FontSizeView, TextOrientationView, TextStyleView, AlignmentView, RotateView, ScaleView } from '/{{%VERSION%}}/js/modules/Controls/Text/_mixin.js';
import template from '/{{%VERSION%}}/html/templates/EditTextMobileView.html';

export class EditTextMobileView extends EditTextView {
    initialize () {
        this.className = 'bct_text bct_tool_wrap bct_text_mobile hidden-desktop';
        this.importTemplate = template;
        this.rotationSnaps = [0, 45, 90, 135, 180, 225, 270, 315, 360];
        this.events = {
            'click .change' : 'goToChange',
            'click .changeFont' : 'goToChangeFont',
            'click .changeColor' : 'goToChangeColor',
            'click .changeSize' : 'goToChangeSize',
            'click .changeOrientation' : 'goToChangeOrientation',
            'click .changeStyle' : 'goToChangeStyle',
            'click .changeAlignment' : 'goToChangeAlignment',
            'click .changeScale' : 'goToChangeScale',
            'click .changeRotation' : 'goToChangeRotation',
            'click .centerImage' : 'centerElement',
            'click .weirdSubMenuDone' : 'back',
            'click .nextStep' : 'initTextModel'
        };
        this.render();
        this.model.on('done', this.render, this);
        this.model.on('cancel', this.render, this);
        return this;
    }
    render () {
        const data = Object.assign({}, this.model ? this.model.attributes : {});
        data.name = data.name || '';
        this.template('AddTextMobileView', data, false).then((html) => {
            this.cleanAppendNodesToThisEl(this.parseHtmlString(html));
            app.sidebarHeaderView.title = 'Text tool';
            app.main.refreshBoardView();
        }, console.error.bind(console));
    }
    goToChange () {
        const changeTextView = new ChangeTextView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(changeTextView.el);
        app.sidebarHeaderView.title = 'Change text';
    }
    goToChangeFont () {
        const textFontView = new TextFontView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(textFontView.el);
        app.sidebarHeaderView.title = 'Change font';
    }
    goToChangeColor () {
        const textColorView = new TextColorView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(textColorView.el);
        app.sidebarHeaderView.title = 'Change text color';
    }
    goToChangeSize () {
        const fontSizeView = new FontSizeView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(fontSizeView.el);
        app.sidebarHeaderView.title = 'Change font size';
    }
    goToChangeOrientation () {
        const textOrientationView = new TextOrientationView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(textOrientationView.el);
        app.sidebarHeaderView.title = 'Change text orientation';
    }
    goToChangeStyle () {
        const textStyleView = new TextStyleView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(textStyleView.el);
        app.sidebarHeaderView.title = 'Change style';
    }
    goToChangeAlignment () {
        const alignmentView = new AlignmentView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(alignmentView.el);
        app.sidebarHeaderView.title = 'Change alignment';
    }
    goToChangeScale () {
        const scaleView = new ScaleView({ model: this.model });
        this.cleanNode(this.el);
        this.el.appendChild(scaleView.el);
        app.sidebarHeaderView.title = 'Scale text';
    }
    goToChangeRotation () {
        const rotateView = new RotateView({
            model: this.model,
            rotationSnaps: this.rotationSnaps
        });
        this.cleanNode(this.el);
        this.el.appendChild(rotateView.el);
        app.sidebarHeaderView.title = 'Rotate text';
    }
    back () {
        app.router.navigate(app.router.ROUTE_PATH.MAIN);
    }

    remove () {
        this.model.off('done', this.render);
        this.model.off('cancel', this.render);

        super.remove();
    }
}
