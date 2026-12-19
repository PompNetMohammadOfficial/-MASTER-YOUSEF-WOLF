#!/usr/bin/env node
'use strict';

// Idempotent, narrow branding repair. The obfuscated Worker core and its routes,
// authentication, user data, proxy generation and subscription logic are not rewritten.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const workerFile = path.join(root, 'panel-silence-worker.js');
const cssFile = path.join(root, 'branding', 'wolf-ui.css');
let source = fs.readFileSync(workerFile, 'utf8');
const css = fs.readFileSync(cssFile, 'utf8');
let changed = false;

const replaceAll = (before, after, label) => {
  const count = source.split(before).length - 1;
  if (count > 0) {
    source = source.split(before).join(after);
    changed = true;
    process.stdout.write('REPAIR  ' + label + ' (' + count + ')\\n');
  }
};

// Remove every remaining old creator credit from generated HTML and the admin drawer.
replaceAll('✦ Created by Pomp Net Mohammad ✦', '✦ Created by MASTER YOUSEF ✦', 'creator credit');

// The Worker already performs this upstream-link rewrite. Fail closed if its exact
// mapping disappears rather than applying a blind replacement to minified code.
const telegramMapping = "body = body.split('https://t.me/SUKOT1344').join('https://t.me/vpnstan1');";
if (!source.includes(telegramMapping)) {
  throw new Error('Expected legacy Telegram URL mapping was not found; refusing to modify Worker.');
}

const rewriteMarker = '  function rewriteHtml(body){';
if (!source.includes(rewriteMarker)) {
  throw new Error('Expected rewriteHtml insertion point was not found; refusing to modify Worker.');
}

const declarationPrefix = '  const WOLF_LOGIN_CSS = ';
const declaration = declarationPrefix + JSON.stringify(css) + ';';
if (source.includes(declarationPrefix)) {
  const declarationStart = source.indexOf(declarationPrefix);
  const declarationEnd = source.indexOf('\\n', declarationStart);
  if (declarationEnd < 0) throw new Error('WOLF_LOGIN_CSS declaration is incomplete.');
  if (source.slice(declarationStart, declarationEnd) !== declaration) {
    source = source.slice(0, declarationStart) + declaration + source.slice(declarationEnd);
    changed = true;
  }
} else {
  source = source.replace(rewriteMarker, declaration + '\\n\\n' + rewriteMarker);
  changed = true;
}

const oldInjection = "'<style id=\\"wolf-brand-css\\">' + WOLF_CSS + '</style>'";
const newInjection = "'<style id=\\"wolf-brand-css\\">' + WOLF_CSS + WOLF_LOGIN_CSS + '</style>'";
if (source.includes(oldInjection)) {
  source = source.replace(oldInjection, newInjection);
  changed = true;
} else if (!source.includes(newInjection)) {
  throw new Error('Expected WOLF CSS injection point was not found; refusing to modify Worker.');
}

if (changed) {
  fs.writeFileSync(workerFile, source, 'utf8');
  process.stdout.write('Applied idempotent MASTER YOUSEF branding repair.\\n');
} else {
  process.stdout.write('MASTER YOUSEF branding repair already applied.\\n');
}
