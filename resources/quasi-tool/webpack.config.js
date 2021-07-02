'use strict';
const path = require('path');
const webpack = require('webpack');


const exportFunction = (env, argv) => {
    const devMode = argv.mode === 'development';
    const buildDirectory = devMode ? './build' : '../../public/js/customization_tool';
    const resFileName = argv.filename ? argv.filename : 'bundle.js';
    const mediaUrl = argv.mediaUrl ? argv.mediaUrl : '';
    const publicPath = mediaUrl + (devMode ? '/' : '/js/customization_tool/');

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
        entry: './source/js/main.js',
        output: {
            path: path.resolve(__dirname, buildDirectory),
            filename: resFileName,
            libraryTarget: 'var',
            library: 'CustomizationTool',
            publicPath: publicPath /*fixme proper path variable*/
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
