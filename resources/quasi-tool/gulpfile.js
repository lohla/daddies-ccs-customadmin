'use strict';
const gulp = require('gulp'),
    sass = require('gulp-sass'),
    sourcemaps = require('gulp-sourcemaps'),
    exec = require('child_process').exec,
    replace = require('gulp-replace'),
    replacer = new RegExp('{{%VERSION%}}', 'g'),
    fs = require('fs');
let version = 'ver_default';

function build_styles(){
    return gulp.src(['./source/design/styles/*.scss'])
        .pipe(sourcemaps.init())
        .pipe(sass())
        .pipe(replace(replacer, version))
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest('./build/'+version+'/design/styles/'));
}
function build_js () {
    console.log(version);
    return gulp.src(['./source/js/**/*.js'])
        .pipe(replace(replacer, version))
        .pipe(gulp.dest('./build/'+version+'/js/'));
}
function build_html () {
    return gulp.src(['./source/html/**/*.html'])
        .pipe(replace(replacer, version))
        .pipe(gulp.dest('./build/'+version+'/html/'));
}
function build_font () {
    return gulp.src(['./source/design/fonts/**/*'])
        .pipe(gulp.dest('./build/'+version+'/design/fonts/'));
}
function build_lib () {
    return gulp.src(['./lib/**/*'])
        .pipe(gulp.dest('./build/lib/'));
}
function build_indexHtml () {
    return gulp.src(['./source/index.html'])
        .pipe(replace(replacer, version))
        .pipe(gulp.dest('./build/'))
        .pipe(gulp.dest('./build/'+version+'/'));
}
function setVersion () {
    return new Promise ( (resolve, reject) => {
        exec('git rev-parse --short HEAD', function(err, stdout) {
            stdout = stdout.replace(/\s/g, '');
            version = 'ver_'+stdout;
            return fs.writeFile('./version.txt', version, function (err) {
                if(err) {
                    reject(err);
                } else {
                    console.log('Current version: ', version);
                    resolve(version);
                }
            });
        });
    });
}
function release() {
    return Promise.resolve(version);
}
gulp.task('build_styles', build_styles);
gulp.task('build_js', build_js);
gulp.task('build_html', build_html);
gulp.task('build_font', build_font);
gulp.task('version', setVersion);
gulp.task('release', release);
gulp.task('build_indexHtml', build_indexHtml);
gulp.task('build_lib', build_lib);
gulp.task('build', gulp.parallel(
        'build_styles',
        'build_js',
        'build_html',
        'build_font',
        'build_indexHtml',
        'build_lib'
    )
);
gulp.task('release', gulp.series('version', 'build')); //TODO add release and clean
gulp.task('watch',function (done) {
    gulp.watch(
        ['./source/design/styles/*.scss'],
        gulp.series('build_styles')
    );
    done();
});
gulp.task('default', gulp.series('build_styles', 'watch'));