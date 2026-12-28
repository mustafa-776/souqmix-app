# تطبيق سوق ميكس (Souq Mix App) — v1.0.0

تطبيق متكامل مبني من الصفر لاكتشاف ومقارنة وحفظ أفضل منتجات وعروض **Amazon.sa** بالريال السعودي:

- **تطبيق ويب تقدمي قابل للتثبيت (PWA)** يعمل على **iPhone (Safari)** و**Android (Chrome)** وسطح المكتب بدون متجر، مع دعم التصفح دون اتصال (`sw.js`).
- **تطبيق أندرويد أصلي موقّع (`souqmix-android.apk`)** بحزمة `com.souqmix.app` جاهز للتثبيت المباشر على هواتف Android 7.0+ مع دعم زر الرجوع وفتح روابط Amazon.sa وواتساب خارجيًا.
- **خادم Node.js 22 بدون تبعيات خارجية (`server.js`)** جاهز للنشر على **Google Cloud Run** ويوفر واجهات API (`/api/health`، `/api/products`، `POST /api/subscribe`، `POST /api/suggest`).

## المزايا الرئيسية
- واجهة تطبيق كاملة من **5 تبويبات**: الرئيسية، العروض، الكتالوج، المقارنة، حسابي / التطبيق.
- دعم كامل للغتين **العربية (RTL)** و**الإنجليزية (LTR)** مع تحديث روابط أمازون تلقائيًا (`/-/ar/` و`/-/en/` ووسم `souqmix-21`).
- **الوضع الفاتح والوضع الداكن** مع حفظ التفضيلات محليًا.
- **20 منتجًا حقيقيًا منقّحًا** عبر 7 فئات فعّالة، ونافذة تفاصيل سفلية (`Bottom Sheet`) بنقاط عملية لكل منتج.
- **قسم عروض مخصص** مع حاسبة إجمالي التوفير وفلاتر سريعة، و**حاسبة إجمالي المفضلة** مع رابط مشاركة جاهز (`?list=...`).
- **مركز تثبيت التطبيق** مدمج (PWA + خطوات iPhone Safari + تحميل APK للأندرويد).
- **إفصاح الشفافية والسياسات** (من نحن، سياسة الخصوصية، الشروط وإفصاح الروابط التابعة).

## التشغيل المحلي
```bash
npm start
# أو بناء نسخة الاستضافة الثابتة في dist/
npm run build
```

## إعادة بناء تطبيق أندرويد APK
```bash
bash scripts/build-android-apk.sh
```

## خيارات النشر السريع
1. **GitHub Pages (تلقائي):** ارفع المستودع إلى GitHub وفعّل `Pages > Source: GitHub Actions` — ملف `.github/workflows/deploy-pages.yml` جاهز.
2. **Netlify / Vercel / Cloudflare Pages:** ارفع محتويات مجلد `dist/` (أو الحزمة `souqmix-app-static-deploy.zip`) مباشرة بدون إعدادات إضافية.
3. **Google Cloud Run:**
   ```bash
   gcloud run deploy souqmix-app --source . --port 8080 --allow-unauthenticated
   ```

## التخصيص
افتح `public/data/catalog.js` لتعديل `affiliateTag` أو `contactEmail` أو إضافة منتجات جديدة.
