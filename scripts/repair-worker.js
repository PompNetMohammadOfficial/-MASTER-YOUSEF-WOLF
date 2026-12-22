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
if (!next.includes('wolf-foot-sub') || !next.trimStart().startsWith('+')) {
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

// Correct the legacy upstream support link to the project's configured official channel.
// Refuse unexpected source variants instead of applying a broad or blind replacement.
const oldTelegramTarget = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/vpnstan1');";
const newTelegramTarget = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/Kmnbvczx0090');";
if (source.includes(oldTelegramTarget)) {
  source = source.replace(oldTelegramTarget, newTelegramTarget);
  changed = true;
} else if (!source.includes(newTelegramTarget)) {
  throw new Error('Expected legacy Telegram link mapping was not found; refusing to modify source.');
}

// Replace every legacy upstream creator credit in generated Worker templates and HTML.
const oldCreator = '✦ Created by Pomp Net Mohammad ✦';
const newCreator = '✦ Created by MASTER YOUSEF WOLF ✦';
const oldCreatorCount = source.split(oldCreator).length - 1;
if (oldCreatorCount > 0) {
  source = source.split(oldCreator).join(newCreator);
  changed = true;
} else if (!source.includes(newCreator)) {
  throw new Error('Expected legacy creator credit was not found; refusing to modify source.');
}

// Keep the public channel and support contact distinct.
if (!source.includes("https://t.me/vpnstan1")) {
  throw new Error('Official Telegram channel URL is missing; refusing to modify source.');
}
if (!source.includes("https://t.me/Kmnbvczx0090")) {
  // The legacy support mapping above is injected into rewriteHtml.
  source = source.replace(rewriteMarker, "  const WOLF_OFFICIAL_SUPPORT = 'https://t.me/Kmnbvczx0090';\\n" + rewriteMarker);
  changed = true;
}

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

const oldInjection = "'<style id=\"wolf-brand-css\">' + WOLF_CSS + '</style>'";
const newInjection = "'<style id=\"wolf-brand-css\">' + WOLF_CSS + WOLF_LOGIN_CSS + '</style>'";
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
