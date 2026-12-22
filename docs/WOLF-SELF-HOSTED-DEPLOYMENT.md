# Self-hosted WOLF deployment

This workflow deploys a separate MASTER YOUSEF WOLF Worker into the Cloudflare account configured by the repository owner. It does not use the maintainer's account ID, KV namespace, Durable Object namespace, or production Worker.

## Required GitHub configuration

In GitHub, open **Settings → Environments → production** (create the environment if it does not exist). You can also use repository-level Actions secrets/variables.

- Add secret `CLOUDFLARE_API_TOKEN`.
- Add variable `CLOUDFLARE_ACCOUNT_ID` with the 32-character ID of the Cloudflare account you want to deploy into.

The workflow explicitly uses the `production` environment so an existing environment-scoped Cloudflare token can be used. The account ID is supplied separately and must belong to the same account as that token.

The token must be scoped to the selected account and have:
- Account / D1 / Read
- Account / D1 / Edit
- Account / Workers Scripts / Edit

Do not paste tokens into source code, issues, pull requests, or chat. Use a token created for this account only.

## Run

1. Open **Actions → Deploy MASTER YOUSEF WOLF to your own Cloudflare account**.
2. Select the repository's default branch.
3. Set `confirm_deploy` to `yes` and run the workflow.
4. Read the workflow summary/log for the generated `workers.dev` URL.

The workflow creates or reuses a D1 database named `master-yousef-wolf` in the selected account, applies `migrations/wolf`, creates a temporary account-specific Wrangler config, deploys `wolf-branded-worker.js`, and checks the live root, manifest, and icon.

## Important boundaries

- This workflow uses the independent WOLF runtime and its D1 schema. It does not import the older production panel's KV users or Durable Object state.
- It does not change `wrangler.toml`, the existing production Worker, or the existing production KV namespace.
- The deployment check verifies public page availability and visible identity only. It does **not** certify administrator login, signup, subscriptions, QR generation, traffic accounting, or V2RayNG connectivity. Those need separate live tests.
- The GitHub secret must be configured by each repository owner. No maintainer credential is shared.
- Re-running the workflow reuses the named D1 database; it does not delete it.
- A custom domain, Telegram bot, and optional session Durable Object are not configured by this initial installer.
