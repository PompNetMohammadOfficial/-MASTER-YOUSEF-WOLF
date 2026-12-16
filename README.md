# 🐺 MASTER YOUSEF WOLF PANEL

**MASTER YOUSEF WOLF** is a Cloudflare Worker-based panel project. The existing Worker is retained while exposed credentials and visible creator credits are being cleaned up safely.

**Creator credit:** Created by Pomp Net Mohammad

---

## فارسی

این مخزن پروژه پنل **MASTER YOUSEF WOLF** بر پایه Cloudflare Workers است. فایل Worker اصلی در این مرحله حفظ شده تا منطق فعلی پنل، کاربران و اشتراک‌ها با بازنویسی عجولانه از بین نرود.

**امضای سازنده:** Created by Pomp Net Mohammad

### وضعیت واقعی پروژه

- فایل اجرایی فعلی: panel-silence-worker.js
- پیکربندی Cloudflare: wrangler.toml
- فضای KV و Durable Object در پیکربندی تعریف شده‌اند.
- فایل‌های نمونه متغیرهای محیطی اضافه شده‌اند.
- مقادیر حساس از wrangler.toml حذف شده و باید به‌صورت Secret تنظیم شوند.
- وجود قابلیت در کد به‌تنهایی به معنی تست موفق آن نیست؛ ورود مدیر، ساخت/ویرایش کانفیگ، ساب‌لینک، QR و مصرف حجم هنوز نیازمند تست عملی هستند.

### راه‌اندازی

راهنمای نصب و تنظیم Secretها در docs/INSTALL.md قرار دارد.

```bash
npm install
npx wrangler secret put TG_BOT_TOKEN
npx wrangler secret put UUID
npx wrangler secret put GEMINI_API_KEY
npm run dev
```

برای بررسی ساخت Worker:

```bash
npm run check
```

برای انتشار پس از تکمیل تنظیمات و تست:

```bash
npm run deploy
```

> **هشدار امنیتی:** توکن‌هایی که قبلاً در تاریخچه Git قرار گرفته‌اند باید در سرویس اصلی باطل و تعویض شوند. حذف فایل یا مقدار از نسخه فعلی مخزن، نسخه‌های قدیمی Git را پاک نمی‌کند. توکن جدید را در Commit یا پیام عمومی قرار ندهید.

---

## English

This repository contains the **MASTER YOUSEF WOLF** Cloudflare Worker panel.

- Main runtime: panel-silence-worker.js
- Cloudflare configuration: wrangler.toml
- Runtime credentials must be configured as Wrangler secrets.
- The current Worker has been preserved to avoid breaking existing behavior.
- Subscription, QR generation, configuration management, authentication, and traffic accounting must be verified with live functional tests before being described as production-ready.

See docs/INSTALL.md for installation and secrets setup.

**Creator credit:** Created by Pomp Net Mohammad
