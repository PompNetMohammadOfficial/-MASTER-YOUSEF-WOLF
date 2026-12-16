#!/usr/bin/env node
'use strict';

// Static release gate. This does not claim to test login, subscriptions or QR at runtime.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const worker = read('panel-silence-worker.js');
const css = read('branding/wolf-ui.css');
const wrangler = read('wrangler.toml');

const checks = [
  ['Worker entry export exists', worker.includes('export{sn as default}')],
  ['LiveCounter Durable Object class exists', worker.includes('export class LiveCounter')],
  ['HTML branding hook exists', worker.includes('function rewriteHtml(body)')],
  ['Premium CSS injection variable exists', worker.includes('WOLF_LOGIN_CSS')],
  ['Core WOLF CSS injection exists', worker.includes('WOLF_CSS')],
  ['Official Persian creator credit exists', css.includes('کدنویسی شده توسط تیم پمپ نت محمد')],
  ['Mobile layout rules exist', css.includes('@media (max-width: 640px)')],
  ['Reduced-motion accessibility exists', css.includes('prefers-reduced-motion: reduce')],
  ['Worker main points to the existing core', /^main = "panel-silence-worker\\.js"$/m.test(wrangler)],
  ['KV binding is configured', /\\[\\[kv_namespaces\\]\\][\\s\\S]*?binding = "KV"/.test(wrangler)],
  ['LiveCounter binding is configured', /name = "LiveCounter"[\\s\\S]*?class_name = "LiveCounter"/.test(wrangler)]
];

let failed = false;
for (const [label, ok] of checks) {
  process.stdout.write((ok ? 'PASS  ' : 'FAIL  ') + label + '\\n');
  if (!ok) failed = true;
}
if (failed) process.exit(1);
process.stdout.write('Static release checks passed. Runtime behavior still requires live endpoint tests.\\n');
