# ZEUS isolated staging runtime

This runtime intentionally does **not** replace the WOLF Worker. It runs the imported ZEUS source as a separate Worker with its own D1 binding and schema.

## Required before remote use
1. Create a NEW Cloudflare D1 database named `master-yousef-zeus-staging`. Do not bind the existing WOLF KV or any live customer database.
2. Replace the all-zero `database_id` in `wrangler.zeus.toml` with that new database's ID.
3. Review the ZEUS source and rotate any credentials that may have appeared in prior public repositories.
4. Apply the migration to that database:
   `npx wrangler d1 migrations apply master-yousef-zeus-staging --remote --config wrangler.zeus.toml`
5. Set any optional runtime secrets (for example `PROXY_SECRET`, `CF_API_TOKEN`) only if their respective features are intentionally enabled.
6. Deploy only the isolated staging Worker:
   `npx wrangler deploy --config wrangler.zeus.toml`

The ZEUS source requires D1 binding `DB`. It optionally uses `SESSIONS` Durable Object binding for its Telegram WebSocket session path; without it the source has a direct WebSocket fallback. Do not expose an admin panel to the public until setup-password, login, logout, user CRUD, subscription and client-import tests pass. The automated local smoke test currently covers setup, password rejection/acceptance, panel access, unknown-user subscription lookup and logout; it is not a V2RayNG network-connectivity test.

## Safety boundary
- WOLF production remains configured by `wrangler.toml` and keeps its KV and `LiveCounter` Durable Object.
- This staging config does not bind WOLF KV or the WOLF Durable Object.
- The all-zero D1 ID is a deliberate deployment blocker, not a working database identifier.
- GitHub Actions build checks and Wrangler dry-run do not prove a live ZEUS deployment or V2RayNG connectivity.
