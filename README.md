<!-- MASTER YOUSEF WOLF | OFFICIAL PROJECT README -->

<div align="center">

<img src="assets/master-yousef-wolf-banner.svg" alt="MASTER YOUSEF WOLF — Signature Edition" width="100%"/>

# 🐺 MASTER YOUSEF WOLF
### ULTIMATE PANEL • SIGNATURE EDITION

**A fierce identity. A focused control experience. Built for the edge.**

[![Cloudflare Workers](https://img.shields.io/badge/Runtime-Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Wrangler](https://img.shields.io/badge/Deploy-Wrangler-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers/wrangler/)
[![Design](https://img.shields.io/badge/Design-WOLF%20SIGNATURE-9b1c2a?style=for-the-badge)](#-visual-identity)

**کدنویسی شده توسط تیم پمپ نت محمد**

*نام و هویت اختصاصی محصول: MASTER YOUSEF WOLF*

</div>

---

## 🐺 درباره پروژه | ABOUT THE PANEL

**MASTER YOUSEF WOLF** یک پروژه پنل مدیریتی مبتنی بر Cloudflare Workers است که با هویت بصری مستقل، ظاهر اختصاصی و تمرکز بر تجربه کاربری موبایل ارائه می‌شود.

هدف این نسخه، ساخت تجربه‌ای متمایز و حرفه‌ای است: رابطی تاریک و سینمایی، جزئیات فلزی، نشان گرگ تاج‌دار و ترکیب رنگ مشکی، طلایی و قرمز. لایه طراحی اختصاصی از منطق اصلی Worker جدا نگه داشته شده تا تغییرات ظاهری تا حد امکان بدون دست‌کاری بی‌مورد هسته برنامه انجام شوند.

> **شعار پروژه:** قدرت در هویت، دقت در کنترل، شفافیت در عملکرد.

## 👑 هویت بصری | VISUAL IDENTITY

<div align="center">
<img src="assets/master-yousef-wolf-logo.svg" alt="MASTER YOUSEF WOLF emblem" width="260"/>
</div>

- **نشان اصلی:** گرگ تاج‌دار؛ نماد تمرکز، اقتدار و هویت مستقل پروژه.
- **رنگ پایه:** مشکی عمیق و خاکستری زغالی.
- **رنگ امضا:** طلایی متالیک برای جزئیات ممتاز.
- **رنگ انرژی:** قرمز زرشکی برای تأکیدها و عناصر کلیدی.
- **تجربه نمایش:** طراحی واکنش‌گرا با اولویت نمایشگرهای موبایل.
- **امضای سازنده:** کدنویسی شده توسط تیم پمپ نت محمد.

## ✦ ویژگی‌های طراحی و ساختار

| بخش | توضیحات |
|---|---|
| هویت اختصاصی | نام، نشان و زبان بصری MASTER YOUSEF WOLF |
| رابط کاربری | پوسته تاریک با تأکیدهای طلایی و قرمز |
| لایه استایل | فایل مستقل `branding/wolf-ui.css` |
| اجرای لبه‌ای | ساختار مبتنی بر Cloudflare Workers |
| انتشار | گردش‌کار دستی GitHub Actions و Wrangler |
| امنیت | نگهداری اطلاعات محرمانه در Secrets، نه داخل کد |

## 🧭 نقشه فایل‌های پروژه

| مسیر | کاربرد |
|---|---|
| `panel-silence-worker.js` | برنامه اصلی Worker |
| `branding/wolf-ui.css` | استایل اختصاصی MASTER YOUSEF WOLF |
| `assets/master-yousef-wolf-logo.svg` | نشان برداری اصلی پروژه |
| `assets/master-yousef-wolf-banner.svg` | بنر README |
| `scripts/repair-worker.js` | اتصال لایه استایل/برندینگ به پاسخ Worker |
| `scripts/verify-wolf.js` | بررسی ایستای برندینگ |
| `.github/workflows/deploy-worker.yml` | گردش‌کار انتشار دستی |
| `wrangler.toml` | تنظیمات Wrangler و Worker |

## 🚦 وضعیت شفاف پروژه | VERIFIED STATUS

این جدول بین وجود فایل‌ها، بررسی خودکار و عملکرد واقعی سرویس تفاوت قائل می‌شود.

| مورد | وضعیت شواهد |
|---|---|
| فایل‌های لوگو و بنر | در شاخه `main` ثبت شده‌اند |
| استایل WOLF | در `branding/wolf-ui.css` موجود است |
| اسکریپت بررسی برندینگ | در مخزن موجود است |
| بررسی خودکار قبلی شاخه main | اجرای بررسی‌شده قبلی موفق بوده است |
| انتشار Production روی Cloudflare | هنوز تأیید نشده |
| ورود مدیر در سرویس زنده | هنوز تست نشده |
| مدیریت کاربران و تنظیمات | هنوز در سرویس زنده تست نشده |
| لینک اشتراک و QR | هنوز در سرویس زنده تست نشده |
| محاسبه ترافیک و انقضا | هنوز در سرویس زنده تست نشده |
| اتصال کلاینت V2Ray | هنوز تست نشده |

**اصل شفافیت:** ظاهر اختصاصی به‌تنهایی تضمین‌کننده عملکرد عملیاتی نیست. هر قابلیت فقط پس از تست واقعی روی سرویس منتشرشده، تأییدشده محسوب می‌شود.

## 🧪 بررسی محلی

پیش‌نیاز: نسخه پشتیبانی‌شده Node.js و npm.

```bash
npm install
npm run check
```

برای اجرای محلی:

```bash
cp .dev.vars.example .dev.vars
npm run dev
```

مقادیر واقعی و محرمانه را فقط در فایل محلیِ خارج از Git یا Secret Manager مناسب قرار دهید؛ هرگز آن‌ها را Commit نکنید.

## ☁️ انتشار روی Cloudflare

انتشار Production عمداً دستی است:

1. در GitHub وارد **Settings → Environments** شوید.
2. محیطی با نام دقیق `production` بسازید یا همان محیط را باز کنید.
3. این دو مورد را به‌عنوان **Environment secrets داخل production** اضافه کنید:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
4. از بخش Actions گردش‌کار **Deploy Worker** را باز کنید.
5. مقدار تأیید انتشار را روی `yes` بگذارید و اجرا کنید.
6. موفقیت اجرای Workflow و پاسخ آدرس زنده Worker را جداگانه بررسی کنید.

**توجه:** ساختن دو Environment با نام این کلیدها، با ساختن Secretهایی با همین نام داخل محیط `production` یکسان نیست.

- [مشاهده GitHub Actions](../../actions/workflows/deploy-worker.yml)
- [تنظیمات Environmentها](../../settings/environments)
- [داشبورد Cloudflare Workers](https://dash.cloudflare.com/?to=/:account/workers-and-pages)

انتشار تا زمانی که Workflow موفق نشود و آدرس زنده بررسی نشود، کامل اعلام نمی‌شود.

## 🔐 استاندارد امنیت

- توکن Cloudflare، رمز مدیر، کلید خصوصی و اطلاعات کاربران را در README، کد یا تصویر عمومی قرار ندهید.
- اگر اطلاعات محرمانه‌ای افشا شد، آن را باطل یا تعویض کنید؛ حذف از آخرین نسخه فایل کافی نیست.
- برای تنظیمات Production از Secret Manager استفاده کنید.
- از اطلاعات واقعی کاربران در نمونه‌ها و تصاویر نمایشی استفاده نکنید.

## 📡 ارتباط و دنبال‌کردن پروژه

- Support: [@Kmnbvczx0090](https://t.me/Kmnbvczx0090)
- Telegram channel: [@vpnstan1](https://t.me/vpnstan1)
- Instagram: [mohammad_panel_pomp_net](https://instagram.com/mohammad_panel_pomp_net)
- YouTube: [pompnetmohammad_m](https://youtube.com/@pompnetmohammad_m)

---

<div align="center">

<img src="assets/master-yousef-wolf-logo.svg" alt="MASTER YOUSEF WOLF" width="150"/>

### 🐺 MASTER YOUSEF WOLF
**کدنویسی شده توسط تیم پمپ نت محمد**

*Built with focus. Styled with purpose. Operated with transparency.*

**WOLF SIGNATURE • BLACK / GOLD / CRIMSON**

</div>
