<!-- MASTER YOUSEF WOLF | OFFICIAL PROJECT README -->

<div align="center">

<img src="assets/master-yousef-wolf-banner.svg" alt="MASTER YOUSEF WOLF — Signature Edition" width="100%"/>

# 🐺 MASTER YOUSEF WOLF
### ULTIMATE PANEL • SIGNATURE EDITION

**A fierce identity. A focused control experience. Built for the edge.**

[![Cloudflare Workers](https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Deploy-Wrangler-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/wrangler/)

**ساخته و توسعه توسط MASTER YOUSEF**

</div>

---

## 🐺 هویت پروژه

**MASTER YOUSEF WOLF** یک پنل مبتنی بر Cloudflare Workers با هویت مستقل، رابط تاریک و جزئیات مشکی، طلایی و زرشکی است.

- نام محصول، داشبورد و پنل: **MASTER YOUSEF WOLF**
- نام سازنده و اعتباردهی داخل پنل: **MASTER YOUSEF**
- کانال رسمی: [@vpnstan1](https://t.me/vpnstan1)
- پشتیبانی رسمی: [@Kmnbvczx0090](https://t.me/Kmnbvczx0090)
- نشان اصلی: گرگ تاج‌دار
- سازنده و اعتبار پنل: فقط MASTER YOUSEF WOLF
- ساخت کانفیگ جدید: انتخاب از فهرست ۱۰ نام رسمی WOLF
- طراحی: موبایل‌محور، واکنش‌گرا و مستقل از منطق احراز هویت

## ✦ ساختار پروژه

| مسیر | کاربرد |
|---|---|
| `panel-silence-worker.js` | هسته اصلی Worker |
| `branding/wolf-ui.css` | پوسته اختصاصی WOLF |
| `assets/master-yousef-wolf-logo.svg` | نشان اصلی |
| `assets/master-yousef-wolf-banner.svg` | بنر پروژه |
| `scripts/repair-worker.js` | اصلاحات محدود و کنترل‌شده روی خروجی Worker |
| `scripts/verify-wolf.js` | دروازه بررسی ایستای انتشار |
| `.github/workflows/deploy-worker.yml` | انتشار دستی Cloudflare |
| `wrangler.toml` | تنظیمات Worker و bindingها |

## 📡 اطلاعات رسمی

- **Telegram Channel:** https://t.me/vpnstan1
- **Support:** https://t.me/Kmnbvczx0090
- **Creator:** MASTER YOUSEF WOLF

کانال و پشتیبانی دو مقصد مستقل هستند و نباید به‌جای یکدیگر نمایش داده شوند.

## 🚦 وضعیت تأیید

| مورد | وضعیت |
|---|---|
| فایل‌های برندینگ WOLF | موجود در مخزن |
| اصلاحات اعتباردهی قدیمی | در شاخه اصلاح برند آماده بررسی |
| بررسی ایستای قبلی Worker | موفق |
| انتشار Production روی Cloudflare | هنوز تأیید نشده |
| ورود مدیر و نشست پایدار | تست زنده لازم است |
| کاربران، اشتراک و QR | تست زنده لازم است |
| اتصال کلاینت V2RayNG | تست زنده لازم است |

**شفافیت:** موفقیت GitHub Actions یا Wrangler dry-run به‌تنهایی به معنی سالم بودن Worker زنده نیست.

## 🧪 بررسی محلی

پیش‌نیاز: Node.js و npm.

```bash
npm install
npm run check
```

برای اجرای محلی:

```bash
cp .dev.vars.example .dev.vars
npm run dev
```

مقادیر محرمانه را فقط در فایل محلی خارج از Git یا Secret Manager نگه دارید.

## ☁️ انتشار Production

گردش‌کار انتشار دستی است و به تأیید صریح نیاز دارد:

1. در GitHub به **Settings → Environments → production** بروید.
2. دو Secret با نام‌های دقیق زیر ثبت کنید:
   - `CLOUDFLARE_API_TOKEN`
3. Account ID حسابی که KV namespace مشترک در آن است، در `wrangler.toml` ثبت شده است؛ نیازی به Secret جداگانه برای Account ID نیست.
4. برای تنظیم رمز پنل، یک Secret با نام `WOLF_ADMIN_PASSWORD` در همان Environment بساز؛ مقدار آن را فقط در GitHub Secrets وارد کن و هرگز داخل فایل یا پیام عمومی قرار نده.
5. برای اعمال تنظیمات هویتی و رمز، از **Actions → Configure MASTER YOUSEF WOLF settings** استفاده کن و تأیید را روی `yes` بگذار.
4. از **Actions → Deploy MASTER YOUSEF WOLF Worker** گردش‌کار را اجرا کنید.
5. گزینه تأیید انتشار را روی `yes` قرار دهید.
6. نتیجه انتشار و پاسخ زنده Worker را جداگانه بررسی کنید.

- [GitHub Actions](../../actions/workflows/deploy-worker.yml)
- [GitHub Environments](../../settings/environments)
- [Cloudflare Workers Dashboard](https://dash.cloudflare.com/?to=/:account/workers-and-pages)

## 🔐 امنیت

- رمز مدیر، UUID، توکن ربات و API Key را در کد یا فایل عمومی قرار ندهید.
- رمزهایی که در گفتگو یا مخزن عمومی افشا شده‌اند باید تعویض شوند.
- اطلاعات واقعی کاربران را در نمونه‌ها و گزارش‌های عمومی منتشر نکنید.

---

<div align="center">

<img src="assets/master-yousef-wolf-logo.svg" alt="MASTER YOUSEF WOLF" width="150"/>

### 🐺 MASTER YOUSEF WOLF
**ساخته و توسعه توسط MASTER YOUSEF**

*Built with focus. Styled with purpose. Operated with transparency.*

**WOLF SIGNATURE • BLACK / GOLD / CRIMSON**

</div>
