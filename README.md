<!-- MASTER YOUSEF WOLF | OFFICIAL PROJECT README -->

<div align="center">

<img src="assets/master-yousef-wolf-banner.svg" alt="MASTER YOUSEF WOLF — Signature Edition" width="100%"/>

# 🐺 MASTER YOUSEF WOLF

### پنل مدیریت کاربران، اشتراک و پروتکل‌ها — نسخهٔ امضایی

**هویت مستقل. کنترل دقیق. ساخته‌شده برای لبهٔ شبکه.**

[![Cloudflare Workers](https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Cloudflare D1](https://img.shields.io/badge/Database-Cloudflare%20D1-e7bd63?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/d1/)
[![PWA](https://img.shields.io/badge/PWA-Installable-a51f2b?style=for-the-badge&logo=pwa&logoColor=white)](#-تجربهٔ-موبایل-و-pwa)

<br/>

[![🚀 دیپلوی مستقیم](https://img.shields.io/badge/%F0%9F%9A%80%20%D8%AF%DB%8C%D9%BE%D9%84%D9%88%DB%8C%20%D9%85%D8%B3%D8%AA%D9%82%DB%8C%D9%85-%D9%81%D8%B9%D8%A7%D9%84%E2%80%8C%D8%B3%D8%A7%D8%B2%DB%8C%20%D8%A8%D8%A7%20%DA%A9%D9%84%DB%8C%DA%A9-e7bd63?style=for-the-badge&labelColor=08080b)](https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF/actions/workflows/deploy-wolf-self-hosted.yml)
[![🌐 پنل زنده](https://img.shields.io/badge/%F0%9F%8C%90%20%D9%BE%D9%86%D9%84-%D9%85%D8%A7%D8%B3%D8%AA%D8%B1%20%DB%8C%D9%88%D8%B3%D9%81%20%D9%88%D9%88%D9%84%D9%81-a51f2b?style=for-the-badge&labelColor=08080b)](https://master-yousef-wolf-selfhosted.masteryousef125.workers.dev)

**ساخته و توسعه توسط MASTER YOUSEF**

</div>

---

> ### 🔐 ورود مدیر
> رمز مدیر در دیتابیس D1 به‌صورت هش ذخیره می‌شود. برای امنیت، مقدار رمز در README یا فایل‌های عمومی مخزن منتشر نمی‌شود؛ آن را فقط در مسیر امن و خصوصی مدیریت کنید.

---

## ✨ چرا MASTER YOUSEF WOLF؟

**MASTER YOUSEF WOLF** یک پنل کامل و مستقل روی **Cloudflare Workers** است؛ بدون سرور اختصاصی، بدون وابستگی به پنل‌های دیگر و با دیتابیس **D1** مخصوص خودش. رابط کاربری تاریک با ترکیب مشکی، طلایی و زرشکی، کانفیگ‌های حرفه‌ای برای VLESS، Trojan و Shadowsocks می‌سازد و همهٔ کارهای روزمرهٔ مدیریت کاربران را در یک داشبورد سریع و موبایل‌محور جمع می‌کند.

| ویژگی | توضیح |
|---|---|
| ⚡ **روی لبهٔ شبکه** | اجرا روی Cloudflare Workers با پاسخ‌دهی سریع در سراسر جهان |
| 🗄️ **دیتابیس D1 اختصاصی** | جدول‌های `users` و `settings` در همان حساب Cloudflare شما |
| 🐺 **هویت کامل WOLF** | نام، لوگو، بنر، فاویکون، Manifest، Service Worker و پوستهٔ بصری |
| 🔐 **ورود مدیر** | نشست تصادفی ۲۵۶ بیتی، هش‌شده در D1، با انقضای ۱۲ ساعته و کوکی `HttpOnly` و `Secure` |
| 📱 **موبایل‌محور و RTL** | رابط تمام‌راست‌چین، واکنش‌گرا و بهینه برای گوشی و تبلت |
| 🎨 **تم اختصاصی مشکی–طلایی** | استایل تزریقی `wolf-self-hosted-theme` روی همهٔ صفحه‌های HTML |
| 📡 **چند خروجی اشتراک** | لینک Base64، فید جایگزین، پروفایل Clash YAML و صفحهٔ وضعیت عمومی |
| 🧩 **بدون دست‌کاری تولید** | Worker مستقل با نام `master-yousef-wolf-selfhosted`؛ KV و Durable Object تولیدی دست‌نخورده می‌مانند |

---

## 🧭 قابلیت‌های پنل

### 👥 مدیریت کاربران

- **ساخت کاربر جدید** با نام، حجم مجاز، مدت اعتبار، نوع اتصال و پورت.
- **ویرایش کامل کاربر** شامل حجم، انقضا، وضعیت فعال/غیرفعال، یادداشت و تنظیمات اتصال.
- **حذف کاربر** با تأیید مدیر.
- **جست‌وجو و فهرست کاربران** با نمایش وضعیت، مصرف و سقف حجم.
- **تبدیل وضعیت اتصال** و مدیریت اتصال هم‌زمان هر کاربر.
- **پشتیبان‌گیری و بازیابی JSON** کاربران از داخل داشبورد.
- **گزارش مصرف و وضعیت** بر اساس داده‌های ذخیره‌شده در D1.
- **صفحه‌بندی و تنظیمات شبکه/پروکسی** در تب‌های داشبورد مدیریت.

### 📡 پروتکل‌ها و اشتراک‌ها

| خروجی | مسیر | توضیح |
|---|---|---|
| لینک اشتراک Base64 | `/sub/<username>` | لینک آمادهٔ واردکردن در کلاینت‌های V2RayNG، NekoBox، Streisand و مشابه |
| فید جایگزین اشتراک | `/feed/<username>` | همان محتوای اشتراک با برندینگ WOLF |
| پروفایل Clash | `/yaml/<username>` | فایل YAML آماده برای Clash / Clash Verge / FlClash |
| صفحهٔ وضعیت عمومی | `/status/<username>` | نمایش وضعیت و مشخصات اتصال کاربر |
| QR Code | داشبورد مدیریت | ساخت و دانلود QR کانفیگ برای اسکن سریع در گوشی |

- تولید کانفیگ **VLESS**، **Trojan** و **Shadowsocks** با اعتبارسنجی UUID، پورت، دامنه، SNI، مسیر WebSocket و روش رمزنگاری.
- تنظیم **هدرهای اشتراک** مثل `Profile-Title`، `Profile-Web-Page-Url` و `Support-Url` با هویت WOLF.
- جایگزینی خودکار هرگونه برند قدیمی در لینک‌ها، پروفایل‌ها و صفحه‌های نمایشی با **MASTER YOUSEF WOLF**.
- حذف دستورهای اسکنر ناشناس و ناامن از رابط کاربری؛ اسکن شبکه فقط پس از بررسی امنیتی فعال خواهد شد.

### 🛡️ امنیت و کنترل دسترسی

- رمز مدیر به‌صورت **هش SHA-256** در `settings.panel_password`؛ بدون ذخیرهٔ رمز خام.
- ورود موفق فقط یک توکن نشست تصادفی ۲۵۶ بیتی صادر می‌کند؛ هش توکن و انقضای ۱۲ ساعته در جدول `wolf_admin_sessions` ذخیره می‌شود. هش رمز مدیر هرگز در کوکی مرورگر قرار نمی‌گیرد.
- هر درخواست نشست را در D1 اعتبارسنجی می‌کند؛ نشست منقضی، ناشناخته یا متعلق به رمز قبلی رد می‌شود. خروج، نشست جاری را از دیتابیس حذف می‌کند.
- صفحهٔ `/panel` و همهٔ APIهای مدیریتی پشت نشست مدیر محافظت می‌شوند.
- خروج از حساب، کوکی نشست را پاک می‌کند.
- در دیتابیس تازه، صفحهٔ راه‌اندازی (`/api/setup-password`) تا تعیین رمز اختصاصی مدیر فعال می‌ماند؛ مقدار پیش‌فرض عمومی در Migration امنیتی حذف می‌شود.
- Migration `0004_admin_sessions.sql` جدول نشست‌های تصادفی و زمان‌دار را می‌سازد.
- پاسخ خطای عمومی `WOLF runtime error` بدون افشای جزئیات داخلی یا Secret.
- اعتبارسنجی سخت‌گیرانهٔ ورودی‌ها در APIها و لایهٔ برندینگ.

### 🎨 تجربهٔ موبایل و PWA

- **تم تاریک مشکی–طلایی** با گرادیان‌های زرشکی، حاشیه‌های طلایی و افکت شیشه‌ای.
- **چیدمان RTL فارسی** با فونت Vazirmatn و سازگاری کامل با صفحه‌های کوچک.
- **PWA کامل**: `manifest.json` با نام `MASTER YOUSEF WOLF`، آیکون `icon.svg` و Service Worker با کش `master-yousef-wolf-pwa-cache-v1`.
- احترام به `prefers-reduced-motion` برای کاربرانی که انیمیشن کمتر می‌خواهند.
- صفحهٔ ورود اختصاصی با عنوان `WOLF / COMMAND ACCESS` و فوکوس واضح روی فیلدها.

### ⚙️ زیرساخت و استقرار

- Worker مستقل با نام **`master-yousef-wolf-selfhosted`** و دیتابیس **`master-yousef-wolf`**.
- اجرای خودکار Migrationها و بررسی وجود جدول‌های `users` و `settings` پیش از انتشار.
- بررسی دسترسی توکن Cloudflare، ساخت/بازاستفاده از D1 و تست زندهٔ صفحهٔ اصلی، `/panel`، Manifest، آیکون و Service Worker در Workflow.
- سازگاری تنظیم‌شده با `compatibility_date = "2025-09-01"` و بدون فلگ اضافی `nodejs_compat` برای جلوگیری از خطای راه‌اندازی 1101.
- مسیرهای اختیاری **پروکسی تلگرام** (`/api/telegram-proxy/*`) در هستهٔ پنل موجود است و در صورت نیاز می‌توان آن را جداگانه پیکربندی کرد.

---

## 🚀 دیپلوی مستقیم در ۳ قدم

> **لینک مستقیم اجرای Workflow:**
> 👉 [Deploy MASTER YOUSEF WOLF to your own Cloudflare account](https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF/actions/workflows/deploy-wolf-self-hosted.yml)

1. روی لینک بالا بزنید و از منوی **Run workflow** شاخهٔ `main` را انتخاب کنید.
2. `confirm_deploy` را روی **`yes`** بگذارید. مقدار `cloudflare_account_id` از قبل با شناسهٔ درست حساب پر شده است:
   `c928add6dbc281ff05f06c9ba7703aef`
   (برای حساب دیگر، فقط همین مقدار را عوض کنید.)
3. در **Settings → Environments → production** این Secret را ثبت کنید:
   - `CLOUDFLARE_API_TOKEN` با دسترسی‌های **Account / D1 / Read**، **Account / D1 / Edit** و **Account / Workers Scripts / Edit** برای همان حساب.

> توکن باید به همان حسابی تعلق داشته باشد که در `cloudflare_account_id` وارد کرده‌اید. نصب‌کننده فقط همان شناسه را بررسی می‌کند و هرگز به حساب دیگری تغییر مسیر نمی‌دهد. اگر حساب یا مجوزها مطابقت نداشته باشند، پیش از ساخت D1 و انتشار Worker متوقف می‌شود.

پس از اجرا، لینک پنل در خروجی Workflow نمایش داده می‌شود:

**🌐 [https://master-yousef-wolf-selfhosted.masteryousef125.workers.dev](https://master-yousef-wolf-selfhosted.masteryousef125.workers.dev)**

> اگر مرحلهٔ بررسی توکن با خطای `HTTP 401` یا `10000: Authentication error` متوقف شد، توکن منقضی یا لغو شده یا برای حساب دیگری ساخته شده است. یک توکن تازه در همان حساب با دسترسی‌های بالا بسازید و مقدار Secret را در محیط `production` به‌روز کنید. Workflow هیچ‌وقت مقدار توکن را چاپ نمی‌کند.

### 🍴 دیپلوی برای حساب‌های دیگر (Fork)

هر کس می‌تواند نسخهٔ مستقل خودش را روی حساب Cloudflare خودش اجرا کند؛ بدون دست‌کاری Worker یا داده‌های مالک:

1. مخزن را **Fork** کنید.
2. در Fork خودتان به **Settings → Environments → production** بروید و Secret با نام `CLOUDFLARE_API_TOKEN` را با توکن حساب خودتان ثبت کنید (دسترسی‌های D1 Read/Edit و Workers Scripts Edit).
3. در Fork به **Actions → Deploy MASTER YOUSEF WOLF to your own Cloudflare account** بروید.
4. شاخه `main` را انتخاب کنید، `confirm_deploy` را `yes` بگذارید و `cloudflare_account_id` را با شناسهٔ ۳۲ رقمی حساب خودتان عوض کنید.

Workflow قبل از انتشار، تست کامل محلی D1 را اجرا می‌کند، تنظیمات ناامن (تاریخ سازگاری قدیمی یا `nodejs_compat`) را رد می‌کند، دیتابیس D1 مستقل `master-yousef-wolf` را می‌سازد یا بازاستفاده می‌کند و Worker مستقل `master-yousef-wolf-selfhosted` را در همان حساب منتشر می‌کند. اگر بیش از یک دیتابیس با نام `master-yousef-wolf` در آن حساب باشد، Workflow متوقف می‌شود.

---

## 🧪 اجرای محلی و تست

پیش‌نیاز: **Node.js 20 یا جدیدتر** و **npm**.

```bash
npm install
npm run dev

`npm run dev` runs the isolated WOLF D1 staging Worker (`wrangler.wolf-staging.toml`) and applies its migrations locally. It does not start or overwrite the legacy KV/LiveCounter Worker. For production, use the manual GitHub Actions deployment workflow above. The optional local `npm run deploy` requires `ACCOUNT_ID` and `D1_ID` environment variables and deploys only the generated self-hosted config; it no longer targets the legacy default `wrangler.toml` Worker.
```

برای بررسی کامل کیفیت، ساخت، Migration محلی D1، تست ورود و کاربران و اعتبارسنجی تنظیمات استقرار:

```bash
npm run check
```

این بررسی شامل موارد زیر است:

- اعتبارسنجی هستهٔ Worker و اسکریپت‌های اصلاح برند.
- ساخت خروجی Pages و `wrangler deploy --dry-run`.
- اجرای سرور محلی Wrangler روی دیتابیس D1 موقت.
- تست تعیین رمز خصوصی اولیه، رد رمز اشتباه و محافظت از `/panel`.
- تست ساخت، ویرایش، حذف و فهرست کاربر در D1.
- تست `/sub`، `/feed`، `/yaml` و `/status`.
- تست Manifest، آیکون و Service Worker با هویت WOLF.
- بررسی عدم وجود برند قدیمی در صفحه‌های قابل مشاهده.

> ⚠️ موفقیت تست‌های محلی یا Dry-Run به‌تنهایی به معنی تست اتصال واقعی کلاینت V2RayNG نیست؛ آن را پس از استقرار زنده جداگانه بررسی کنید.

---

## 🗺️ مسیرهای اصلی

| مسیر | کاربرد |
|---|---|
| `/` | صفحهٔ ورود مدیر |
| `/panel` | داشبورد مدیریت (نیازمند نشست) |
| `/sub/<username>` | لینک اشتراک Base64 |
| `/feed/<username>` | فید جایگزین اشتراک |
| `/yaml/<username>` | پروفایل Clash YAML |
| `/status/<username>` | صفحهٔ وضعیت عمومی کاربر |
| `/manifest.json` | Manifest پنل PWA |
| `/icon.svg` · `/favicon.ico` | آیکون WOLF |
| `/sw.js` | Service Worker پنل PWA |
| `/healthz` | بررسی سلامت سرویس |

---

## 🗂️ ساختار پروژه

| مسیر | کاربرد |
|---|---|
| `wolf-self-hosted-worker.js` | نقطهٔ ورود Worker مستقل؛ تزریق تم WOLF و پاسخ خطای ایمن |
| `wolf-branded-worker.js` | لایهٔ برندینگ؛ جایگزینی هویت WOLF در HTML، JSON، YAML و اشتراک‌ها |
| `branding/wolf-self-hosted-theme.js` | CSS تم تاریک–طلایی نسخهٔ مستقل |
| `branding/wolf-ui.css` | پوستهٔ کامل داشبورد و صفحه‌های اشتراک |
| `vendor/wolf-core/worker.js` | هستهٔ Runtime بازبینی‌شده و پین‌شده؛ شامل اصلاح fail-closed برای D1 |
| `wrangler.wolf-staging.toml` | قالب تنظیمات Wrangler برای Worker مستقل |
| `migrations/wolf/0001_init.sql` | ساخت جدول‌های `users` و `settings` |
| `migrations/wolf/0002_admin_password.sql` | Migration سازگاری قدیمی؛ مقدار عمومی آن در Migration بعدی حذف می‌شود |
| `migrations/wolf/0003_remove_public_admin_default.sql` | حذف فقط هش رمز پیش‌فرض افشاشده و حفظ رمزهای سفارشی |
| `migrations/wolf/0004_admin_sessions.sql` | ذخیرهٔ هش توکن‌های نشست تصادفی و تاریخ انقضای آن‌ها |
| `scripts/prepare-self-hosted-config.js` | ساخت تنظیمات موقت مخصوص حساب و D1 |
| `scripts/cf-self-hosted-api.js` | بررسی توکن و دسترسی‌های Cloudflare بدون افشای توکن |
| `scripts/test-wolf-staging.js` | تست کامل Runtime محلی با D1 موقت |
| `scripts/test-self-hosted-installer.js` | تست امنیت تنظیمات استقرار و Workflow |
| `.github/workflows/deploy-wolf-self-hosted.yml` | انتشار دستی امن روی Cloudflare |
| `panel-silence-worker.js` | Worker تولیدی قدیمی؛ دست‌نخورده و مستقل از نسخهٔ خودمیزبان |
| `wrangler.toml` | تنظیمات Worker تولیدی؛ در استقرار خودمیزبان تغییر نمی‌کند |

### 🧬 معماری

```mermaid
flowchart LR
    U["مرورگر / کلاینت"] --> W["Cloudflare Worker<br/>master-yousef-wolf-selfhosted"]
    W --> E["wolf-self-hosted-worker.js<br/>تزریق تم + برند WOLF"]
    E --> C["wolf-branded-worker.js<br/>برندینگ پاسخ‌ها"]
    C --> K["هستهٔ Runtime<br/>vendor/wolf-core/worker.js"]
    K --> D[("D1 Database<br/>master-yousef-wolf")]
    K --> S["/sub · /feed · /yaml · /status"]
    K --> P["/panel · /api/*"]
```

---

## ✅ وضعیت واقعی پروژه (شفافیت)

| بررسی | وضعیت |
|---|---|
| بررسی ایستا، ساخت و Dry-Run روی GitHub Actions | ✅ موفق |
| Migration محلی D1 و آزمون تعیین رمز اختصاصی مدیر | ✅ موفق در GitHub Actions |
| تست رمز اشتباه (`401`) و محافظت از `/panel` | ✅ موفق |
| تست ساخت/ویرایش/حذف کاربر در D1 | ✅ موفق |
| تست `/sub`، `/feed`، `/yaml`، `/status` | ✅ موفق |
| تست Manifest، آیکون، Service Worker و تم WOLF | ✅ موفق |
| انتشار زندهٔ Worker | ⏳ پس از به‌روزرسانی توکن Cloudflare و اجرای Workflow |
| تست زندهٔ ورود، کاربران و اشتراک روی URL نهایی | ⏳ پس از انتشار زنده |
| اتصال واقعی V2RayNG به سرور | ⚠️ تست نشده؛ به سرور و کانفیگ واقعی نیاز دارد |
| ربات تلگرام، دامنهٔ اختصاصی و Durable Object نشست | ⚠️ در نصب اولیه پیکربندی نمی‌شوند |

> **قاعدهٔ طلایی:** هر قابلیت فقط زمانی «تأییدشده» اعلام می‌شود که تست واقعی آن انجام شده باشد. موفقیت Build یا Workflow جای تست اتصال واقعی را نمی‌گیرد.

---

## 🔐 امنیت

- توکن Cloudflare، رمزها، UUID کاربران و کلیدهای API را در کد، فایل عمومی یا گفتگو قرار ندهید.
- توکن Cloudflare را فقط در **GitHub Environment `production`** با نام `CLOUDFLARE_API_TOKEN` نگه دارید.
- رمز اختصاصی مدیر در D1 به‌صورت هش ذخیره می‌شود؛ در نصب تازه آن را در اولین ورود تعیین کنید و هرگز از رمز عمومی استفاده نکنید.
- توکن‌ها و رمزهایی که در گذشته افشا شده‌اند باید در سرویس صادرکننده چرخش (Rotate) شوند.
- داده‌های واقعی کاربران را در تست‌ها، اسکرین‌شات‌ها یا گزارش‌های عمومی منتشر نکنید.
- Worker مستقل از `wrangler.toml` تولیدی، KV و Durable Object `LiveCounter` جداست و آن‌ها را تغییر نمی‌دهد.

---

## 📡 اطلاعات رسمی و پشتیبانی

- **کانال رسمی:** [@vpnstan1](https://t.me/vpnstan1)
- **پشتیبانی:** [@Kmnbvczx0090](https://t.me/Kmnbvczx0090)
- **مخزن رسمی:** [PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF](https://github.com/PompNetMohammadOfficial/-MASTER-YOUSEF-WOLF)
- **سازنده:** MASTER YOUSEF

راهنمای کامل نصب و تنظیمات: [WOLF Self-Hosted Deployment](docs/WOLF-SELF-HOSTED-DEPLOYMENT.md)

---

<div align="center">

<img src="assets/master-yousef-wolf-logo.svg" alt="MASTER YOUSEF WOLF" width="140"/>

### 🐺 MASTER YOUSEF WOLF

**ساخته و توسعه توسط MASTER YOUSEF**

*Black · Gold · Crimson — Signature Edition*

</div>
