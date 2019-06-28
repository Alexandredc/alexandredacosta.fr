'use strict';

const { src, dest, watch, series } = require('gulp');
const clean = require('gulp-clean');
const sass    = require('gulp-sass');
const uglify  = require('gulp-uglify');
const rename  = require('gulp-rename');
const htmlmin = require('gulp-htmlmin');
const usemin = require('gulp-usemin');
const rev = require('gulp-rev');
const cleanCss = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const imagemin = require('gulp-imagemin');

function compileSass() {
    return src('./src/style.scss')
        .pipe(sourcemaps.init())
        .pipe(sass({
            errLogToConsole: true
        }))
        .pipe(sourcemaps.write())
        .pipe(rename('style.css'))
        .pipe(dest('./src'));
}

async function cleanDist() {
    return src('./dist', {read: false, allowEmpty: true}).pipe(clean({force: true}))
};

 async function dumpHTML() {
  return src('./src/index.html')
        .pipe(usemin({
            css: [ cleanCss(), rev ],
            html: [ htmlmin({ collapseWhitespace: true, minifyJS: true, removeComments: true })],
            js: [ uglify, rev ]
        }))
        .pipe(dest('./dist'));
};

async function dumpImages() {
    src('src/img/**/*')
        .pipe(imagemin())
        .pipe(dest('dist/img'))
};

const build = series(cleanDist, compileSass, dumpHTML, dumpImages);

function watchBuild() {
    watch(['./src/style.scss', './src/index.html'], build);
}


exports.build = build;
exports.watch = watchBuild;