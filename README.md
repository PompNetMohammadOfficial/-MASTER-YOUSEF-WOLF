<!-- MASTER YOUSEF WOLF | OFFICIAL PROJECT README -->

<div align="center">

# 🐺 MASTER YOUSEF WOLF
### ULTIMATE PANEL • SIGNATURE EDITION

**A bold wolf identity. A focused control experience. Built for the edge.**

[![Cloudflare Workers](https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Deploy-Wrangler-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/wrangler/)
[![Platform](https://img.shields.io/badge/Platform-Edge%20Cloud-black?style=for-the-badge)](https://www.cloudflare.com/)

**کدنویسی شده توسط تیم پمپ نت محمد**

*نام و هویت محصول: MASTER YOUSEF WOLF*

</div>

---

## ⚔️ THE WOLF IDENTITY

**MASTER YOUSEF WOLF** is a Cloudflare Workers-based panel project with a distinctive dark visual direction and a dedicated wolf identity.

- 🐺 **Signature branding** — a consistent MASTER YOUSEF WOLF identity.
- 🖤 **Dark interface direction** — focused on contrast, clarity, and mobile layouts.
- 👑 **Dedicated styling layer** — custom interface styles are maintained separately in `branding/wolf-ui.css`.
- ☁️ **Edge deployment workflow** — manual production deployment through GitHub Actions and Wrangler.
- 🔐 **Security-first configuration** — credentials belong in GitHub/Cloudflare secrets, never in source files.

## ✦ VISUAL SIGNATURE

The visual layer uses a premium dark foundation with metallic-gold highlights and restrained crimson accents. The styling is designed to give the panel a strong identity without changing the underlying Worker logic.

| Design element | Direction |
|---|---|
| Core identity | MASTER YOUSEF WOLF |
| Visual tone | Dark / premium / cinematic |
| Accent language | Gold + crimson |
| Layout priority | Responsive, mobile-first |
| Styling source | `branding/wolf-ui.css` |

## 🧭 PROJECT MAP

| Path | Purpose |
|---|---|
| `panel-silence-worker.js` | Main Worker application |
| `branding/wolf-ui.css` | MASTER YOUSEF WOLF visual styling |
| `scripts/repair-worker.js` | Worker response styling/branding integration |
| `scripts/verify-wolf.js` | Static branding verification |
| `.github/workflows/deploy-worker.yml` | Manual Cloudflare deployment workflow |
| `wrangler.toml` | Wrangler / Worker configuration |

## 🚦 VERIFIED PROJECT STATUS

This table separates repository changes from live production behavior. A file existing in the repository does not prove that a feature works on the deployed service.

| Area | Current evidence |
|---|---|
| WOLF signature styling | Present in `branding/wolf-ui.css` on `main` |
| Branding verification script | Present on `main` |
| GitHub Actions validation | Latest previously checked main validation run succeeded |
| Production deployment | **Not yet confirmed** |
| Live administrator login | Not tested |
| User and configuration management | Not tested on live service |
| Subscription links and QR | Not tested on live service |
| Traffic / expiry accounting | Not tested on live service |
| V2Ray client connection | Not tested |

> **Transparency rule:** only a successful live test can move a runtime feature from “not tested” to “verified”.

## 🧪 LOCAL CHECKS

Requirements: a supported Node.js version and npm.

```bash
npm install
npm run check
```

For local development:

```bash
cp .dev.vars.example .dev.vars
npm run dev
```

Keep real values in local `.dev.vars` or the appropriate Cloudflare secret store. Never commit credentials.

## ☁️ CLOUDFLARE DEPLOYMENT

Production deployment is intentionally manual.

1. Open the repository's **Settings → Environments**.
2. Create or open the environment named exactly `production`.
3. Add these as **Environment secrets inside production**:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. Open **Actions → Deploy Worker**.
5. Select `yes` for the production confirmation and run the workflow.
6. Confirm the workflow finishes successfully, then test the deployed Worker URL.

**Important:** creating GitHub Environments named after the secret keys is not the same as adding secrets to the `production` environment.

- [Open GitHub Actions](../../actions/workflows/deploy-worker.yml)
- [Open production environment settings](../../settings/environments)
- [Cloudflare Workers dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages)

The Worker deployment is not considered complete until the workflow succeeds and the live endpoint is checked.

## 🔐 SECURITY STANDARD

- Never publish Cloudflare API tokens, bot tokens, administrator passwords, private keys, or real user credentials.
- If a credential was exposed, revoke or rotate it; deleting it from the latest file is not enough if it remains in Git history.
- Store production credentials only in the relevant secret manager.
- Do not use real customer data in screenshots, examples, or test fixtures.

## 🏴 PROJECT CREDIT

<div align="center">

### 🐺 MASTER YOUSEF WOLF

**کدنویسی شده توسط تیم پمپ نت محمد**

*Built with focus. Styled with purpose. Operated with transparency.*

</div>
