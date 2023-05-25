'use strict';
const path = require('path');
const webpack = require('webpack');

const TOOL_TYPE = {
    PATCHES: 'patches',
    EMBROIDERY: 'embroidery'
};

/**
 * Get entry js-script
 * @param {string|null} toolType
 * @return {string}
 */
function getEntryScriptFile (toolType) {
    let filename = 'quasi.js';
    switch (toolType) {
        case TOOL_TYPE.PATCHES:
            filename = 'patches.js';
            break;
        case TOOL_TYPE.EMBROIDERY:
            filename = 'embroidery.js';
            break;
    }

    return filename;
}

/**
 * Get result file-name
 * @param {string|null} toolType
 * @return {string}
 */
function getResultFilename (toolType) {
    let filename = 'bundle.js';
    switch (toolType) {
        case TOOL_TYPE.PATCHES:
            filename = 'patches.js';
            break;
        case TOOL_TYPE.EMBROIDERY:
            filename = 'embroidery.js';
            break;
    }

    return filename;
}

/**
 * Get result object name
 * @param {string|null} toolType
 * @return {string}
 */
function getResultLibraryName (toolType) {
    let library = 'CustomizationTool';
    switch (toolType) {
        case TOOL_TYPE.PATCHES:
            library = 'PatchesTool';
            break;
        case TOOL_TYPE.EMBROIDERY:
            library = 'EmbroideryTool';
            break;
    }

    return library;
}

const exportFunction = (env, argv) => {
    const toolType = argv.type;

    const devMode = argv.mode === 'development';
    const buildDirectory = devMode ? './build' : '../../public/js/customization_tool';
    const resFileName = argv.filename ? argv.filename : getResultFilename(toolType);
    const mediaUrl = argv.mediaUrl ? argv.mediaUrl : '';
    const publicPath = mediaUrl + (devMode ? '/' : '/js/customization_tool/');
    const entryScript = getEntryScriptFile(toolType);

    const babelLoader = {
        test: /\.js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
            loader: 'babel-loader',
            options: {
                presets: ['@babel/preset-env']
            }
        }
    };
    const fontLoader = {
        test: /\.(woff|woff2|eot|ttf|svg)(\?[a-z0-9=.]+)?$/,
        loader: 'url-loader?limit=100000'
    };
    const imageLoader =  {
        test: /\.(png|gif|jpg)$/,
        loader: 'url-loader?mimetype=image/png&limit=10000'
    };
    const stylesLoader = {
        test: /\.s[ac]ss$/i,
        use: [
            // Creates `style` nodes from JS strings
            'style-loader',
            // Translates CSS into CommonJS
            'css-loader',
            // Compiles Sass to CSS
            'sass-loader'

        ],
    };
    const htmlLoader = {
        test: /\.html$/,
        loader: 'html-loader'
    };
    const webpack_rules = [];
    webpack_rules.push(babelLoader);
    webpack_rules.push(fontLoader);
    webpack_rules.push(imageLoader);
    webpack_rules.push(stylesLoader);
    webpack_rules.push(htmlLoader);

    const webpackOption = {
        mode: devMode ? 'development' : 'production',
        entry: './source/js/' + entryScript,
        output: {
            path: path.resolve(__dirname, buildDirectory),
            filename: resFileName,
            libraryTarget: 'var',
            library: getResultLibraryName(toolType),
            publicPath: publicPath
        },
        module: {
            rules: webpack_rules
        },
        resolve: {
            alias : {
                '/{{%VERSION%}}' : path.resolve(__dirname, 'source')
            }
        },
        plugins: [
            new webpack.optimize.LimitChunkCountPlugin({
                maxChunks: 1
            })
        ]
    };
    return webpackOption;
};

module.exports = exportFunction;
