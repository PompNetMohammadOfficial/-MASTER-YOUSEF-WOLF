#!/usr/bin/env node
'use strict';

// Narrow, verified repairs for the WOLF Worker source.
// Refuse to modify the file if its expected structure has changed.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'panel-silence-worker.js');
const cssFile = path.join(root, 'branding', 'wolf-ui.css');
let source = fs.readFileSync(file, 'utf8');
const css = fs.readFileSync(cssFile, 'utf8');
let changed = false;

const lines = source.split(/\r?\n/);
const start = lines.findIndex((line) => line.startsWith('  const WOLF_JS = "'));
if (start < 0) throw new Error('Expected WOLF_JS string was not found; refusing to modify source.');

const marker = "ساخته شده با قدرت توسط مستر یوسف";
const footer = lines[start].includes(marker)
  ? start
  : lines.findIndex((line, index) => index > start && line.includes(marker));
if (footer < 0) throw new Error('Expected MASTER YOUSEF footer marker was not found; refusing to modify source.');

const next = lines[footer + 1] || '';
if (!next.startsWith('        + \'<div class=\\\\\"wolf-foot-sub\\\\\" style=')) {
  throw new Error('Unexpected line after WOLF_JS footer; refusing to modify source.');
}
if (lines[footer].endsWith('\\')) {
  // Already repaired.
} else if (lines[footer].endsWith("'")) {
  lines[footer] += '\\';
  changed = true;
} else {
  throw new Error('Footer line does not end at the expected string boundary; refusing to modify source.');
}
source = lines.join('\n');

// Inject a separate CSS asset into the existing HTML response pipeline.
// The original dashboard logic, authentication, routes and subscription code stay untouched.
const rewriteMarker = '  function rewriteHtml(body){';
if (!source.includes(rewriteMarker)) {
  throw new Error('Expected rewriteHtml insertion point was not found; refusing to modify source.');
}
const declarationPrefix = '  const WOLF_LOGIN_CSS = ';
const declaration = declarationPrefix + JSON.stringify(css) + ';';
if (source.includes(declarationPrefix)) {
  const declarationStart = source.indexOf(declarationPrefix);
  const declarationEnd = source.indexOf('\n', declarationStart);
  if (declarationEnd < 0) throw new Error('WOLF_LOGIN_CSS declaration is incomplete.');
  const current = source.slice(declarationStart, declarationEnd);
  if (current !== declaration) {
    source = source.slice(0, declarationStart) + declaration + source.slice(declarationEnd);
    changed = true;
  }
} else {
  source = source.replace(rewriteMarker, declaration + '\n\n' + rewriteMarker);
  changed = true;
}

const oldInjection = "'<style id=\\\"wolf-brand-css\\\">' + WOLF_CSS + '</style>'";
const newInjection = "'<style id=\\\"wolf-brand-css\\\">' + WOLF_CSS + WOLF_LOGIN_CSS + '</style>'";
if (source.includes(oldInjection)) {
  source = source.replace(oldInjection, newInjection);
  changed = true;
} else if (!source.includes(newInjection)) {
  throw new Error('Expected brand CSS injection point was not found; refusing to modify source.');
}

if (changed) {
  fs.writeFileSync(file, source, 'utf8');
  process.stdout.write('Applied verified WOLF source repair and admin/login visual layer.\n');
} else {
  process.stdout.write('WOLF source repair and admin/login visual layer already applied.\n');
}
