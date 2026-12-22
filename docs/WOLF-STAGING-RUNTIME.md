# MASTER YOUSEF WOLF — isolated staging runtime

This is a separate WOLF-branded Worker. It uses its own D1 database and does not replace or bind the existing production WOLF Worker, KV namespace, or LiveCounter Durable Object.

## Before first deployment
1. Create a NEW Cloudflare D1 database named `master-yousef-wolf-staging`. Do not reuse the production database or KV namespace.
2. Replace the all-zero `database_id` in `wrangler.wolf-staging.toml` with the ID of that newly created database.
3. Review all runtime secrets in Cloudflare. Do not copy tokens or passwords into GitHub files. Rotate any credentials that may have been exposed previously.
4. Apply the schema to the isolated database:
   `npx wrangler d1 migrations apply master-yousef-wolf-staging --remote --config wrangler.wolf-staging.toml`
5. Configure optional secrets only when enabling their related features, for example `PROXY_SECRET` and `CF_API_TOKEN`.
6. Deploy only the staging Worker:
   `npx wrangler deploy --config wrangler.wolf-staging.toml`

## Verified locally
GitHub Actions runs the migration against disposable local D1, starts the Worker through the WOLF branding adapter, and tests initial password setup, wrong/correct login, authenticated panel access, user create/list/update/delete, VLESS subscription generation, unknown-user handling, logout, manifest/icon identity and absence of legacy brand text in visible UI.

## Not yet verified
- A live Cloudflare staging deployment.
- V2RayNG import and actual network connectivity through a live server.
- Optional Telegram proxy, node provisioning, external account APIs and production secrets.

A successful CI run or Wrangler dry-run is not a production deployment and does not prove live network connectivity.

## Safety boundary
- Production remains configured by `wrangler.toml`.
- This staging config does not bind production KV or the production Durable Object.
- The all-zero D1 ID is an intentional deployment blocker; replace it only with the ID of a newly created isolated staging database.
