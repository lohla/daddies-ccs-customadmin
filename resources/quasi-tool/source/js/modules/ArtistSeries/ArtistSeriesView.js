'use strict';
import {ItemsLibraryView} from '/{{%VERSION%}}/js/modules/ItemsLibrary/ItemsLibraryView';

export class ArtistSeriesView extends ItemsLibraryView {
    initialize (options) {
        const defaultSidebarConf = {
            title: 'Artist Series',
            additionalClass: 'bct_artistSeries',
            columnsNum: 1,
            showInfo: true,
        };
        options.sidebarConf = Object.assign(defaultSidebarConf, options.sidebarConf);

        return super.initialize(options);
    }
}