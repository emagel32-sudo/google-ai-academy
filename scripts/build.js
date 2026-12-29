'use strict';

/**
 * Build deterministico di Google AI Ecosystem Academy v3 (senza simulatori e senza quiz).
 * Unisce i contenuti di curriculum/ (config, mappa, moduli, dizionario) e il motore
 * curriculum/app_engine.js in src/AppJS.html (incluso da Index.html su Google Apps Script)
 * e in dist/index.html (anteprima locale, non versionata).
 */

const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const curDir = path.join(rootDir, 'curriculum');
const srcDir = path.join(rootDir, 'src');
const distDir = path.join(rootDir, 'dist');

function countNetWords(obj) {
  const raw = typeof obj === 'string' ? obj : JSON.stringify(obj);
  const stripped = raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/\\[nrt"]/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
  if (!stripped) return 0;
  return stripped.split(/\s+/).length;
}

function safeJson(val) {
  return JSON.stringify(val, null, 2)
    .replace(/<\/script/gi, '<\\/script')
    .replace(/<\?/g, '\\u003c?');
}

const { CONFIG, COURSE, MODULE_FILES } = require(path.join(curDir, 'config.js'));
const { MAP } = require(path.join(curDir, 'map.js'));
const { DICTIONARY } = require(path.join(curDir, 'dictionary.js'));
const MODULES = MODULE_FILES.map(function (f) {
  return require(path.join(curDir, f[0]))[f[1]];
});

const engineCode = fs.readFileSync(path.join(curDir, 'app_engine.js'), 'utf8');

const appJsContent = [
  '<script>',
  '(function () {',
  "  'use strict';",
  '',
  '  // =========================================================================',
  '  // 1. CONTENUTI DEL CORSO (generati da scripts/build.js a partire da curriculum/)',
  '  // =========================================================================',
  '  const CONFIG = ' + safeJson(CONFIG) + ';',
  '  const COURSE = ' + safeJson(COURSE) + ';',
  '  const MAP = ' + safeJson(MAP) + ';',
  '  const MODULES = ' + safeJson(MODULES) + ';',
  '  const DICTIONARY = ' + safeJson(DICTIONARY) + ';',
  '',
  engineCode
].join('\n');

fs.writeFileSync(path.join(srcDir, 'AppJS.html'), appJsContent, 'utf8');

fs.mkdirSync(distDir, { recursive: true });
const indexTpl = fs.readFileSync(path.join(srcDir, 'Index.html'), 'utf8');
const standaloneHtml = indexTpl.replace(/<\?!=\s*include\(['"]AppJS['"]\);\s*\?>/, function () { return appJsContent; });
fs.writeFileSync(path.join(distDir, 'index.html'), standaloneHtml, 'utf8');

console.log('=== ' + CONFIG.appName.toUpperCase() + ' v3 — VOLUME DI STUDIO ===');
let total = 0;
for (const m of MODULES) {
  const w = countNetWords(m);
  total += w;
  console.log('  [' + m.code + '] ' + m.title.slice(0, 52).padEnd(52) + ' : ' + String(w).padStart(5) + ' parole · ' + m.chapters.length + ' capitoli');
}
const mapW = countNetWords(MAP) + countNetWords(COURSE);
const dictW = countNetWords(DICTIONARY);
total += mapW + dictW;
console.log('  [Mappa e presentazione]' + ' '.repeat(39) + ': ' + String(mapW).padStart(5) + ' parole');
console.log('  [Dizionario, ' + DICTIONARY.length + ' termini]' + ' '.repeat(37) + ': ' + String(dictW).padStart(5) + ' parole');
console.log('  TOTALE' + ' '.repeat(56) + ': ' + total.toLocaleString('it-IT') + ' parole');
console.log('  src/AppJS.html' + ' '.repeat(48) + ': ' + (Buffer.byteLength(appJsContent) / 1024).toFixed(1) + ' KB');
