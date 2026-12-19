#!/usr/bin/env node
'use strict';

// Static configuration checks only. No Cloudflare API calls or live user-data tests.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const worker = read('panel-silence-worker.js');
const wrangler = read('wrangler.toml');
const pkg = JSON.parse(read('package.json'));

const checks = [
  ['Worker entrypoint is the original panel-silence-worker.js', wrangler.includes('main = "panel-silence-worker.js"')],
  ['MASTER YOUSEF WOLF identity is configured', wrangler.includes('BRAND_FULL = "MASTER YOUSEF WOLF"') && wrangler.includes('BRAND_NAME = "MASTER YOUSEF"')],
  ['Official support account is configured', wrangler.includes('SUPPORT_URL = "https://t.me/Kmnbvczx0090"')],
  ['Official Telegram channel is configured', wrangler.includes('TELEGRAM_CHANNEL = "https://t.me/vpnstan1"')],
  ['KV binding is configured', wrangler.includes('binding = "KV"') && /id = "[a-f0-9]{32}"/.test(wrangler)],
  ['LiveCounter Durable Object binding is configured', wrangler.includes('name = "LiveCounter"') && wrangler.includes('class_name = "LiveCounter"')],
  ['Worker default export exists', worker.includes('export{sn as default}')],
  ['LiveCounter class export exists', worker.includes('export class LiveCounter')],
  ['Release check script is configured', typeof pkg.scripts?.check === 'string'],
  ['Deploy script is configured', typeof pkg.scripts?.deploy === 'string']
];

let failed = false;
for (const [label, ok] of checks) {
  process.stdout.write((ok ? 'PASS  ' : 'FAIL  ') + label + '\\n');
  if (!ok) failed = true;
}
if (failed) process.exit(1);
process.stdout.write('Static release checks passed. Live Cloudflare tests remain required.\\n');
