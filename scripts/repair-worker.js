#!/usr/bin/env node
'use strict';

// Read-only validation. Never rewrites the production Worker source.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const file = path.resolve(__dirname, '..', 'panel-silence-worker.js');
if (!fs.existsSync(file)) {
  throw new Error('Production Worker entrypoint is missing: panel-silence-worker.js');
}
const source = fs.readFileSync(file, 'utf8');
if (!source.includes('export{sn as default}') || !source.includes('export class LiveCounter')) {
  throw new Error('Expected production Worker exports were not found; refusing to continue.');
}
const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
if (check.status !== 0) {
  process.stderr.write(check.stderr || check.stdout || 'Node syntax validation failed.\n');
  process.exit(check.status || 1);
}
process.stdout.write('PASS: production Worker exists, required exports are present, and JavaScript syntax is valid.\n');
process.stdout.write('NOTE: this is a static check; it does not claim live Cloudflare runtime or API verification.\n');
