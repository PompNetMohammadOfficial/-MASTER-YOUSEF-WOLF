#!/usr/bin/env node
'use strict';

// Read-only release gate. This script MUST NOT rewrite or patch the production Worker.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const workerFile = path.join(root, 'panel-silence-worker.js');
if (!fs.existsSync(workerFile)) {
  throw new Error('Production Worker entrypoint is missing: panel-silence-worker.js');
}

const source = fs.readFileSync(workerFile, 'utf8');
const required = [
  ['default Worker export', 'export{sn as default}'],
  ['LiveCounter Durable Object export', 'export class LiveCounter']
];
for (const [label, marker] of required) {
  if (!source.includes(marker)) {
    throw new Error('Missing ' + label + '; refusing release validation.');
  }
}

const syntax = spawnSync(process.execPath, ['--check', workerFile], { encoding: 'utf8' });
if (syntax.status !== 0) {
  process.stderr.write(syntax.stderr || syntax.stdout || 'Worker syntax check failed.\\n');
  process.exit(syntax.status || 1);
}

process.stdout.write('PASS: original Worker entrypoint and required exports are present.\\n');
process.stdout.write('PASS: JavaScript syntax check completed.\\n');
process.stdout.write('READ-ONLY: production Worker source was not modified.\\n');
process.stdout.write('LIMIT: this does not test Cloudflare runtime, bindings, secrets, auth, subscriptions, QR, or traffic.\\n');
