#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { buildConfig } = require('./prepare-self-hosted-config.js');

const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'wrangler.wolf-staging.toml'), 'utf8');
const production = fs.readFileSync(path.join(root, 'wrangler.toml'), 'utf8');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/deploy-wolf-self-hosted.yml'), 'utf8');
const docs = fs.readFileSync(path.join(root, 'docs/WOLF-SELF-HOSTED-DEPLOYMENT.md'), 'utf8');

const accountId = 'c928add6dbc281ff05f06c9ba7703aef';
const databaseId = '12345678-1234-1234-1234-123456789abc';
const generated = buildConfig(template, accountId, databaseId);

assert.match(generated, /^name = "master-yousef-wolf"$/m);
assert.match(generated, /^main = "wolf-branded-worker.js"$/m);
assert.match(generated, new RegExp('^account_id = "' + accountId + '"$', 'm'));
assert.match(generated, /^database_name = "master-yousef-wolf"$/m);
assert.match(generated, new RegExp('^database_id = "' + databaseId + '"$', 'm'));
assert.match(generated, /^binding = "DB"$/m);
assert.match(generated, /^migrations_dir = "migrations\/wolf"$/m);
assert.match(generated, /workers_dev = true/);
assert.match(template, /master-yousef-wolf-staging/);
assert.match(production, /main = "panel-silence-worker.js"/);
assert.match(production, /binding = "KV"/);
assert.match(workflow, /secrets\.CLOUDFLARE_API_TOKEN/);
assert.match(workflow, /environment: production/);
assert.match(workflow, /inputs\.cloudflare_account_id/);
assert.match(workflow, /node scripts\/prepare-self-hosted-config\.js/);
assert.match(workflow, /wrangler deploy --config wrangler\.self-hosted\.deploy\.toml/);
assert.match(workflow, /rm -f wrangler\.self-hosted\.deploy\.toml/);
assert.match(docs, /does not import.*KV users/i);

assert.throws(() => buildConfig(template, 'bad-account', databaseId), /CLOUDFLARE_ACCOUNT_ID/);
assert.throws(() => buildConfig(template, accountId, 'bad-db'), /D1 database ID/);

console.log('PASS: self-hosted config generation, account isolation, D1 binding, deployment workflow and production non-modification.');
