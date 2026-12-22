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

// Keep the public channel and support account separate.
const officialChannelLine = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/vpnstan1');";
const incorrectSupportMapping = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/Kmnbvczx0090');";
if (source.includes(incorrectSupportMapping)) {
  source = source.replace(incorrectSupportMapping, officialChannelLine);
  changed = true;
} else if (!source.includes(officialChannelLine)) {
  throw new Error('Expected official Telegram channel mapping was not found; refusing to modify source.');
}

// Add a separate visible support link without changing authentication or routes.
const supportAnchorLine = "    if (!body.includes('https://t.me/Kmnbvczx0090')) body = body.replace('</body>', '<a href=\"https://t.me/Kmnbvczx0090\" target=\"_blank\" rel=\"noopener\" aria-label=\"MASTER YOUSEF WOLF Support\" style=\"position:fixed;bottom:16px;left:16px;z-index:2147483000;padding:10px 14px;border:1px solid rgba(231,189,99,.55);border-radius:999px;background:rgba(10,12,18,.92);color:#ffe6ad;font:700 12px system-ui;text-decoration:none\">Support · MASTER YOUSEF</a></body>');";
if (!source.includes(supportAnchorLine)) {
  const channelSourceLine = '    ' + officialChannelLine;
  if (!source.includes(channelSourceLine)) throw new Error('Channel rewrite insertion point changed; refusing to add support link.');
  source = source.replace(channelSourceLine, channelSourceLine + '\\n' + supportAnchorLine);
  changed = true;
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
  throw new Error('Official WOLF support URL was not inserted into rewriteHtml; refusing to modify source.');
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
