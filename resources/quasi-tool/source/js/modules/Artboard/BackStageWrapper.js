'use strict';
import { app } from '/{{%VERSION%}}/js/app';
import { BaseStageWrapper } from './BaseStageWrapper.js';
import { Layer, Path, Rect } from 'konva';
import topGraphicBg from '/{{%VERSION%}}/design/images/top-graphic-editor-deck.jpg';

export class BackStageWrapper extends BaseStageWrapper {
    constructor (options) {
        super(options);

        return this;
    }
    getBackgroundShape (ctx) {
        let background;

        switch (this.type) {
            /*case app.enums.TYPE.TSHIRT:
                background = new Path({
                    fill: this.fillColor,
                    data: 'm-30.05353,250.8296c0.19981,-77.03807 0.19981,-140.06922 -0.0999,-140.06922c-0.29971,0 -3.49663,0.50025 -7.09316,1.10054c-8.89142,1.50074 -37.06425,5.70282 -50.35144,7.50371c-5.99422,0.8004 -11.18921,1.10054 -11.58882,0.70035c-0.99904,-1.00049 -3.89624,-10.80534 -15.68487,-51.32536c-1.29875,-4.70232 -3.59653,-12.30608 -4.99518,-17.00841c-4.29586,-14.50717 -5.5946,-20.71023 -4.99518,-22.31103c0.29971,-0.90044 3.69643,-3.60178 7.39287,-6.00297c3.69643,-2.40119 20.28044,-13.30658 36.76454,-24.21196c16.4841,-10.90539 37.86348,-25.01236 47.45423,-31.31548l17.48314,-11.50569l28.47254,-7.90391c15.68487,-4.30213 35.26599,-9.7048 43.45808,-12.00593c17.38323,-4.90242 26.07485,-5.40267 41.2602,-2.50124c12.38805,2.30114 42.05943,2.40119 54.14777,0.10005c17.88275,-3.40168 22.27851,-3.00148 47.45423,4.10203c2.7973,0.70035 9.29104,2.50124 14.48603,3.90193c5.19499,1.40069 18.98169,5.20257 30.57051,8.40415l21.07967,5.90292l18.88179,12.50618c97.20624,64.03164 89.81337,58.92912 90.11309,62.03065c0.19981,1.50074 -0.79923,6.50321 -2.19788,11.00544c-1.39865,4.60227 -7.09316,24.11192 -12.68776,43.32141c-5.5946,19.30954 -10.29008,35.2174 -10.48988,35.4175c-0.39961,0.4002 -29.07196,-3.60178 -62.83939,-8.9044c-3.29682,-0.50025 -6.29393,-1.00049 -6.59364,-1.00049c-0.49952,0 -0.29971,106.25251 0.39961,228.41288l0.29971,51.72556l-155.25026,0l-155.35016,0l0.49952,-140.06922z',
                    x: 0,
                    y: 0,
                    scaleX: 1,
                    scaleY: 1
                });
                break;*/
            case app.enums.TYPE.PANTS:
                background = new Path({
                    fill: this.fillColor,
                    data: 'M570 3040 c0 -100 -2 -110 -18 -110 -10 0 -29 -12 -43 -26 -23 -25 -24 -32 -27 -193 -4 -191 8 -302 36 -341 19 -25 20 -59 25 -1025 4 -586 10 -1036 16 -1087 14 -117 30 -152 80 -177 l40 -21 3026 0 3026 0 40 21 c50 25 66 60 80 177 6 51 12 501 16 1087 5 966 6 1000 25 1025 28 39 40 151 36 343 l-3 169 -28 24 c-15 13 -39 24 -53 24 -24 0 -24 0 -24 110 l0 110 -3125 0 -3125 0 0 -110z',
                    x: -43,
                    y: 141,
                    scaleX: 0.0645,
                    scaleY: -0.0645
                });
                break;

            case app.enums.TYPE.TOP_GRAPHIC:
                background = new Rect({
                    fill: '#000',
                    width: this.size.width + 10,
                    height: this.size.height + 10,
                    x: -5,
                    y: -5,
                    scaleX: 1,
                    scaleY: 1
                });

                this.loadBgImage(topGraphicBg);

                break;
            default:
                background = null;
                break;
        }

        return background;
    }
    setBackground () {
        if (this.background) {
            const bgLayer = new Layer({
                listening: false
            });
            bgLayer.add(this.background);
            this.stage.add(bgLayer);

            bgLayer.zIndex(0);
            this.layer.zIndex(1);
        }

        if (typeof(this.backgroundImageFunc) === 'function') {
            this.backgroundImageFunc(this.fillColor);
        }
    }

    getBackgroundImageFunc () {//app.main.el.querySelector('.bct_canvas_front_img');
        return (color) => {
            const imgElem = app.main.wrappers.frontImg;
            const activeTab = app.config.tabs && app.tabsCollection ? app.tabsCollection.activeTabModel.get('name') : null;

            const backImg = app.data.getBackgroundImage(this.type, color, activeTab);
            imgElem.style.backgroundImage = backImg;
        };
    }

    setBackgroundColor (color) {
        if (typeof(this.backgroundImageFunc) === 'function') {
            this.backgroundImageFunc(color);
        }

        super.setBackgroundColor(color);
    }

    /**
     * Load image & set as a pattern on the backs stage wrapper
     * @param {String} img - path to image
     */
    loadBgImage(img) {
        const imagePath = img || null;

        if(imagePath) {
            let image = new Image();

            image.src = imagePath;
            image.onload = () => {
                this.background.fillPriority('pattern');
                this.background.fillPatternRepeat('no-repeat');
                this.background.fillPatternX(0);
                this.background.fillPatternY(0);
                this.background.fillPatternImage(image);
                this.background.fillPatternScaleX(1);
                this.background.fillPatternScaleY(1);

                this.layer.batchDraw();
            };
        }
    }
}
