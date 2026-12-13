/* ── Gulp 설정 ── */

import gulp from 'gulp';
import cleanCSS from 'gulp-clean-css';
import terser from 'gulp-terser';
import rename from 'gulp-rename';
import plumber from 'gulp-plumber';
import browserSync from 'browser-sync';

const bs = browserSync.create();

/* ── 경로 설정 ── */
const paths = {
  css: {
    src: 'assets/css/style.css',
    dest: 'assets/css/',
  },
  js: {
    src: 'assets/js/main.js',
    dest: 'assets/js/',
  },
  html: {
    src: 'index.html',
  },
};

/* ── CSS 압축 ── */
export function css() {
  return gulp
    .src(paths.css.src, { sourcemaps: true })
    .pipe(plumber())
    .pipe(cleanCSS({ level: 2 }))
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(paths.css.dest, { sourcemaps: '.' }))
    .pipe(bs.stream());
}

/* ── JS 압축 ── */
export function js() {
  return gulp
    .src(paths.js.src, { sourcemaps: true })
    .pipe(plumber())
    .pipe(terser())
    .pipe(rename({ suffix: '.min' }))
    .pipe(gulp.dest(paths.js.dest, { sourcemaps: '.' }))
    .pipe(bs.stream());
}

/* ── BrowserSync ── */
export function serve(done) {
  bs.init({
    server: { baseDir: './' },
    open: false,
    notify: false,
  });
  done();
}

/* ── HTML 변경 시 새로고침 ── */
export function reload(done) {
  bs.reload();
  done();
}

/* ── 감시 ── */
export function watch() {
  gulp.watch(paths.css.src, css);
  gulp.watch(paths.js.src, js);
  gulp.watch(paths.html.src, reload);
}

/* ── 빌드 (압축 파일 생성) ── */
export const build = gulp.parallel(css, js);

/* ── 기본 태스크: dev 서버 + 감시 ── */
export default gulp.series(serve, watch);
