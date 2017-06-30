'use strict';

const gulp    = require('gulp');
const del = require('del');
const sass    = require('gulp-sass');
const concat  = require('gulp-concat');
const uglify  = require('gulp-uglify');
const rename  = require('gulp-rename');
const plumber = require('gulp-plumber');
const htmlmin = require('gulp-htmlmin');
const usemin = require('gulp-usemin');
const runSequence = require('run-sequence');
const rev = require('gulp-rev');
const jsonminify = require('gulp-jsonminify');
const cleanCss = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const imagemin = require('gulp-imagemin');

gulp.task('clean_dist', function () {
    return del(['dist']);
});

/**
 * Development
 */
gulp.task('sass', function() {
    return gulp.src('./src/style.scss')
        .pipe(plumber())
        .pipe(sourcemaps.init())
        .pipe(sass({
            errLogToConsole: true
        }))
        .pipe(sourcemaps.write())
        .pipe(rename('style.css'))
        .pipe(gulp.dest('./src'));
});

gulp.task('watch', function(){
    gulp.watch('./src/style.scss', ['sass']);
});


/**
 * Production
 */
gulp.task('dump_html', function() {
  return gulp.src('./src/index.html')
    .pipe(usemin({
        css: [ cleanCss(), rev ],
        html: [ htmlmin({ collapseWhitespace: true, minifyJS: true, removeComments: true })],
        js: [ uglify, rev ]
    }))
    .pipe(gulp.dest('./dist'));
});

gulp.task('dump_images', () =>
    gulp.src('src/img/**/*')
        .pipe(imagemin())
        .pipe(gulp.dest('dist/img'))
);


// TODO Mettre REV
gulp.task('dump_css', () => {
    return gulp.src('./src/css/sass/main.scss')
        .pipe(plumber())
        .pipe(sass({
            outputStyle: 'compressed',
            errLogToConsole: true
        }))
        .pipe(rename('main.min.css'))
        .pipe(gulp.dest('./dist/css'));
});

gulp.task('build', function(callback) {
    runSequence('clean_dist', 'sass',['dump_html', 'dump_css', 'dump_images'], callback);
});