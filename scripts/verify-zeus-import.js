#!/usr/bin/env node
'use strict';

// Validates the owner-authorized ZEUS source snapshot without executing it.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'vendor/zeus/Source.js');
const source = fs.readFileSync(file, 'utf8');
const expectedLength = 1037951;
const expectedBlobSha = 'b54a7fbdb13d526a91aec227de698e48c3898ec8';
const blobSha = crypto.createHash('sha1')
  .update(Buffer.from('blob ' + Buffer.byteLength(source) + '\0'))
  .update(source)
  .digest('hex');

if (Buffer.byteLength(source) !== expectedLength) {
  throw new Error('ZEUS source snapshot length differs from the authorized upstream snapshot.');
}
if (blobSha !== expectedBlobSha) {
  throw new Error('ZEUS source snapshot checksum differs from the authorized upstream snapshot.');
}
if (!source.includes('export default {') || !source.includes('if (!env.DB)')) {
  throw new Error('ZEUS Worker entrypoint or required D1 binding was not found.');
}
if (!source.includes('CREATE TABLE IF NOT EXISTS users') ||
    !source.includes('CREATE TABLE IF NOT EXISTS settings')) {
  throw new Error('ZEUS D1 schema initialization markers are missing.');
}
execFileSync(process.execPath, ['--input-type=module', '--check'], {
  input: source,
  stdio: ['pipe', 'inherit', 'inherit']
});
process.stdout.write('PASS: owner-authorized ZEUS source snapshot checksum, D1 markers, and JavaScript syntax.\n');
