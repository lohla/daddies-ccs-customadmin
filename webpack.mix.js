const mix = require('laravel-mix');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .js('resources/js/pages/change-text.js', 'public/js/pages')
    .js('resources/js/pages/color-by-number.js', 'public/js/pages')
    .js('resources/js/pages/image-library.js', 'public/js/pages')
    .js('resources/js/pages/product-config.js', 'public/js/pages')
    .sass('resources/sass/app.scss', 'public/css')
    .copyDirectory('resources/assets/images', 'public/images')
    .copyDirectory('resources/assets/examples', 'public/examples')
    .copyDirectory('resources/assets/quasi-faq', 'public/quasi-faq')
    .js('resources/js/pdp-popup/customization-popup.js', 'public/js')
    .js('resources/js/pdp-popup/custom-patches-popup.js', 'public/js')
    .js('resources/js/pdp-popup/custom-embroidery-popup.js', 'public/js')
    .copy('public/js/customization_tool/shopify-bundle.js', 'public/js')
    .copy('public/js/customization_tool/shopify-patches.js', 'public/js')
    .copy('public/js/customization_tool/shopify-embroidery.js', 'public/js');

if (mix.inProduction()) {
    mix.version();
}
