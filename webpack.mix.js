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
    .js('resources/js/components/admin-data-table.js', 'public/js/components')
    .js('resources/js/components/admin-quasi-tool.js', 'public/js/components')
    .js('resources/js/pages/change-text.js', 'public/js/pages')
    .js('resources/js/pages/color-by-number.js', 'public/js/pages')
    .js('resources/js/pages/image-library.js', 'public/js/pages')
    .sass('resources/sass/app.scss', 'public/css')
    .copyDirectory('resources/assets/images', 'public/images')
    .copyDirectory('resources/assets/examples', 'public/examples')
    .copyDirectory('resources/assets/quasi-tool', 'public/js/customization_tool');

if (mix.inProduction()) {
    mix.version();
}
