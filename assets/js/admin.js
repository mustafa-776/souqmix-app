/* ==========================================================================
   Souq Mix Admin Dashboard (لوحة الإدارة والتحليلات)
   Modes:
     1) "firebase"        — Official Firebase Auth (Email/Pass) + Cloud Firestore
     2) "local-api"       — Local Node.js 22 server mirror (/api/admin/*)
     3) "browser-preview" — Static GitHub Pages preview (localStorage sync)
   ========================================================================== */

(() => {
  "use strict";

  const BASE_DATA = window.SOUQMIX_APP_DATA;
  const CATEGORIES = BASE_DATA.categories;
  const FIREBASE_SDK = "10.14.1";

  const KEYS = {
    lang: "smx_app_lang",
    theme: "smx_app_theme",
    catalogCache: "smx_cloud_catalog_cache",
    localEvents: "smx_local_demo_events",
    offlineSuggest: "smx_app_offline_suggest",
    offlineNews: "smx_app_offline_news",
    purgeLog: "smx_admin_purge_log"
  };

  const BUNDLED_VER = String(BASE_DATA.config.catalogVersion || BASE_DATA.config.appVersion || "1.4.0");
  const BUNDLED_META = new Map(
    BASE_DATA.products.map((p) => [p.id, { addedAt: p.addedAt || null, expiresAt: p.expiresAt ?? null }])
  );

  function compareVersions(a, b) {
    const pa = String(a || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const pb = String(b || "0").split(".").map((n) => parseInt(n, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
      const va = pa[i] || 0;
      const vb = pb[i] || 0;
      if (va > vb) return 1;
      if (va < vb) return -1;
    }
    return 0;
  }

  function adminAffiliateUrl(asin) {
    const tag = String(state.config.affiliateTag || "souqmix-21").trim() || "souqmix-21";
    const locale = state.lang === "ar" ? "/-/ar" : "/-/en";
    return `https://www.amazon.sa${locale}/dp/${encodeURIComponent(String(asin || "").trim().toUpperCase())}?tag=${encodeURIComponent(tag)}`;
  }

  const FALLBACK_IMG = "assets/icons/icon-192.png";

  const AI18N = {
    ar: {
      pageTitle: "لوحة الإدارة والتحليلات | سوق ميكس Admin",
      brandTitle: "سوق ميكس",
      brandSub: "لوحة الإدارة والتحليلات",
      brandSubFirebase: (pid) => `متصل بـ Firebase · ${pid}`,
      brandSubLocalApi: "خادم Node المحلي · معاينة حية",
      brandSubPreview: "وضع المعاينة المحلية على جهازك",
      langBtn: "English",
      logoutBtn: "خروج",
      openStoreTitle: "فتح التطبيق",

      tabAnalytics: "التحليلات",
      tabProducts: "المنتجات",
      tabSuggestions: "الاقتراحات",
      tabSubscribers: "المشتركون",
      tabSettings: "الإعدادات",

      setupEyebrow: "الخيار الثاني · Google Firebase",
      setupTitle: "ربط لوحة الإدارة السحابية بـ Google Firebase",
      setupSub: "خطوة واحدة فقط لمدة 3 دقائق تمنحك تسجيل دخول آمن بالبريد وكلمة المرور، تحديثاً فورياً للمنتجات لجميع الزوار، وتحليلات حقيقية مباشرة على جوالك — مجاناً.",
      setupStepsTitle: "خطوات الربط السريع (مجاناً)",
      step1Title: "إنشاء مشروع في Firebase",
      step1Desc: "افتح console.firebase.google.com بحسابك، اضغط Add project، ثم أضف تطبيق ويب </> وانسخ كود firebaseConfig.",
      step2Title: "تفعيل تسجيل الدخول (Email/Password)",
      step2Desc: "من القائمة الجانبية اختر Authentication → Get started → Sign-in method وفعّل خيار Email/Password.",
      step3Title: "إنشاء قاعدة البيانات Firestore ولصق الحماية",
      step3Desc: "اختر Firestore Database → Create database، ثم من تبويب Rules الصق قواعد الحماية الجاهزة بالأسفل واضغط Publish.",
      adminEmailLabel: "بريد الأدمن المصرّح له (Admin Email)",
      rulesPreviewLabel: "قواعد حماية Firestore المشددة (تمنع التعديل لغير الأدمن)",
      copyRulesBtn: "نسخ القواعد",
      pasteConfigTitle: "الصق كود firebaseConfig هنا",
      pasteConfigSub: "يقبل الكود كما تنسخه مباشرة من Firebase Console (سواء JSON أو const firebaseConfig = ...).",
      saveConfigBtn: "حفظ وتفعيل الربط السحابي",
      copyConfigFileBtn: "نسخ ملف firebase-config.js الجاهز لإرساله لي",
      previewTitle: "تريد تجربة اللوحة الآن قبل إنشاء مشروع Firebase؟",
      previewDesc: "يمكنك الدخول فوراً بوضع المعاينة لاستعراض التحليلات وتجربة إضافة المنتجات واستخراج ASIN من روابط أمازون.",
      enterPreviewBtn: "دخول وضع المعاينة والتجربة الفورية",

      authEyebrow: "تسجيل دخول الأدمن · Firebase Auth",
      loginHeading: "الدخول إلى لوحة الإدارة",
      registerHeading: "إنشاء حساب الأدمن لأول مرة",
      loginBtn: "تسجيل الدخول",
      registerBtn: "إنشاء حساب الأدمن",
      switchToRegister: "إنشاء حساب الأدمن لأول مرة",
      switchToLogin: "لدي حساب بالفعل — تسجيل الدخول",
      forgotPasswordBtn: "استعادة كلمة المرور",
      editFirebaseConfigBtn: "تعديل إعدادات Firebase",
      authEmailLabel: "البريد الإلكتروني",
      authPasswordLabel: "كلمة المرور",

      analyticsTitle: "لوحة التحليلات المباشرة",
      analyticsSub: "تتابع الزيارات، نقرات التحويل نحو أمازون، وأكثر الكلمات بحثاً في التطبيق.",
      range14: "آخر 14 يوماً",
      range1: "اليوم",
      range30: "30 يوماً",
      rangeAll: "الكل",
      refreshBtn: "تحديث",
      kpiVisits: "إجمالي الزيارات",
      kpiVisitsHint: "جلسات التصفح المسجّلة",
      kpiClicks: "نقرات أمازون",
      kpiClicksHint: "تحويلات نحو Amazon.sa",
      kpiCtr: "نسبة التحويل (CTR)",
      kpiCtrHint: "نقرات أمازون ÷ الزيارات",
      kpiViewsSearches: "المشاهدات والبحث",
      chartTitle: "نشاط آخر 14 يوماً",
      legendVisits: "زيارات",
      legendClicks: "نقرات أمازون",
      topProductsTitle: "أكثر المنتجات نقراً ومشاهدة",
      topSearchesTitle: "كلمات البحث في التطبيق",
      topSearchesSub: "الكلمات ذات 0 نتائج هي فرص ذهبية لإضافة منتجات جديدة مطلوبة.",
      devicesTitle: "الأجهزة واللغات",

      productsTitle: "إدارة المنتجات والعروض",
      productsSub: "عدّل الأسعار أو أضف منتجات جديدة من رابط Amazon.sa مباشرة.",
      syncCatalogBtn: "نشر الكتالوج للسحابة",
      addProductBtn: "+ إضافة منتج جديد",
      prodSearchPh: "ابحث بالاسم أو رمز ASIN...",
      filterAll: "كل الحالات",
      filterDeals: "العروض فقط",
      filterExpiringSoon: "عروض قريبة الانتهاء",
      filterFeatured: "المميزة فقط",
      filterHidden: "المخفية فقط",
      sortNewest: "الأحدث إضافةً أولاً",
      sortExpiring: "الأقرب انتهاءً أولاً",
      sortPriceAsc: "السعر: الأقل أولاً",
      sortPriceDesc: "السعر: الأعلى أولاً",

      recentAddedTitle: "آخر المنتجات والعروض المضافة",
      recentAddedSub: "تظهر فور دخولك مرتّبة بالأحدث مع زمن الإضافة الدقيق بتوقيت السعودية وحالة انتهاء العروض.",
      recentViewAllBtn: "إدارة الكل",
      autoDeleteToggleLabel: "حذف العروض المنتهية تلقائياً من التطبيق وقاعدة البيانات",
      defaultDealDaysLabel: "المدة الافتراضية لصلاحية أي عرض جديد (بالأيام)",
      dealExpiryLabel: "صلاحية العرض (يُحذف العرض تلقائياً بعد انتهاء المدة)",
      expDefault: "الافتراضي (حسب إعدادات التطبيق)",
      expKeep: "الإبقاء على الموعد الحالي",
      exp1d: "24 ساعة",
      exp3d: "3 أيام",
      exp7d: "7 أيام",
      exp14d: "14 يوماً",
      exp30d: "30 يوماً",
      expCustom: "تاريخ ووقت محدد",
      expNever: "بدون تاريخ انتهاء (دائم)",
      dismissBtn: "إخفاء",
      addedPrefix: "أُضيف",
      noProductsYet: "لا توجد منتجات في الكتالوج حالياً.",

      suggestionsTitle: "اقتراحات الزوار",
      suggestionsSub: "حوّل أي طلب من الزوار مباشرة إلى منتج جديد في الكتالوج.",
      subscribersTitle: "المشتركون في النشرة",
      copyEmailsBtn: "نسخ الإيميلات",
      exportCsvBtn: "تصدير CSV",

      settingsTitle: "إعدادات التطبيق والربط السحابي",
      settingsSub: "تحكم في كود الأفلييت، شريط الإعلانات المباشر، واتصال Google Firebase.",
      storeSettingsTitle: "إعدادات المتجر والشريط الإعلاني",
      affiliateTagLabel: "كود شركاء أمازون (Affiliate Tag)",
      contactEmailLabel: "بريد التواصل الظاهر",
      announcementToggleLabel: "تفعيل شريط الإعلانات أعلى التطبيق",
      announcementArLabel: "نص الإعلان (عربي)",
      announcementEnLabel: "نص الإعلان (إنجليزي)",
      saveSettingsBtn: "حفظ ونشر الإعدادات",
      firebaseManageTitle: "إدارة ربط Firebase والنسخ الاحتياطي",
      exportCatalogJsBtn: "تصدير نسخة احتياطية (JSON)",
      changeFirebaseBtn: "ربط / تغيير مشروع Firebase",
      resetDemoBtn: "مسح تعديلات المعاينة المحلية",

      editorAddTitle: "إضافة منتج جديد",
      editorEditTitle: "تعديل المنتج",
      asinExtractorLabel: "رابط Amazon.sa أو رمز ASIN (يستخرج الكود تلقائياً)",
      extractBtn: "استخراج",
      titleArLabel: "اسم المنتج (عربي) *",
      titleEnLabel: "اسم المنتج (إنجليزي - اختياري)",
      categoryLabel: "الفئة",
      priceLabel: "السعر الحالي (ر.س) *",
      oldPriceLabel: "السعر السابق (اختياري)",
      ratingLabel: "التقييم (من 5)",
      reviewsLabel: "عدد المراجعات",
      slugLabel: "معرّف المنتج (Slug)",
      imageUrlLabel: "رابط الصورة",
      descArLabel: "وصف مختصر (عربي)",
      descEnLabel: "وصف مختصر (إنجليزي)",
      highlightsArLabel: "أبرز المميزات (سطر لكل نقطة - عربي)",
      flagDeal: "عرض مخفّض (Deal)",
      flagFeatured: "مميز في الرئيسية",
      flagHidden: "إخفاء مؤقت",
      saveProductBtn: "حفظ ونشر المنتج",
      cancelBtn: "إلغاء",

      edit: "تعديل",
      toggleDeal: "تبديل العرض",
      hide: "إخفاء",
      show: "إظهار",
      delete: "حذف",
      markReviewed: "تمت المراجعة",
      convertToProduct: "+ تحويل إلى منتج",
      addOppProduct: "+ أضف منتجاً",
      foundResults: (n) => `${n} نتائج`,
      zeroResults: "0 نتائج — فرصة!",
      noEvents: "لا توجد بيانات تحليلات في هذه الفترة بعد. تصفّح التطبيق ثم اضغط «تحديث».",
      noSearches: "لم تُسجّل عمليات بحث بعد.",
      noSuggestions: "لا توجد اقتراحات من الزوار بعد.",
      noSubscribers: "لا يوجد مشتركون مسجلون بعد.",
      noMatchingProds: "لا توجد منتجات مطابقة للفلتر الحالي.",
      toastCopied: "تم النسخ بنجاح",
      toastSaved: "تم الحفظ بنجاح",
      toastDeleted: "تم الحذف",
      toastSynced: "تم نشر الكتالوج وتحديث التطبيق فوراً",
      currency: "ر.س"
    },

    en: {
      pageTitle: "Admin & Analytics | Souq Mix",
      brandTitle: "Souq Mix",
      brandSub: "Admin & Analytics Dashboard",
      brandSubFirebase: (pid) => `Firebase Live · ${pid}`,
      brandSubLocalApi: "Local Node Server · Live Preview",
      brandSubPreview: "Local Browser Preview Mode",
      langBtn: "العربية",
      logoutBtn: "Sign out",
      openStoreTitle: "Open storefront",

      tabAnalytics: "Analytics",
      tabProducts: "Products",
      tabSuggestions: "Suggestions",
      tabSubscribers: "Subscribers",
      tabSettings: "Settings",

      setupEyebrow: "Option 2 · Google Firebase",
      setupTitle: "Connect Souq Mix Admin to Google Firebase",
      setupSub: "One quick 3-minute setup unlocks email/password admin login, instant catalog sync for all users, and real-time analytics on your phone — free.",
      setupStepsTitle: "Quick Setup Steps (Free)",
      step1Title: "Create a Firebase project",
      step1Desc: "Open console.firebase.google.com, click Add project, add a Web App </>, and copy firebaseConfig.",
      step2Title: "Enable Email/Password Auth",
      step2Desc: "Go to Authentication → Get started → Sign-in method and enable Email/Password.",
      step3Title: "Create Firestore & paste security rules",
      step3Desc: "Open Firestore Database → Create database, then paste the rules below under the Rules tab and click Publish.",
      adminEmailLabel: "Authorized Admin Email",
      rulesPreviewLabel: "Strict Firestore Security Rules (Admin-only writes/reads)",
      copyRulesBtn: "Copy Rules",
      pasteConfigTitle: "Paste your firebaseConfig here",
      pasteConfigSub: "Accepts either raw JS from Firebase Console (const firebaseConfig = ...) or JSON.",
      saveConfigBtn: "Save & Activate Cloud Sync",
      copyConfigFileBtn: "Copy ready firebase-config.js snippet",
      previewTitle: "Want to preview before creating Firebase?",
      previewDesc: "Enter instant preview mode to explore analytics, test ASIN extraction, and manage products.",
      enterPreviewBtn: "Enter Instant Preview Mode",

      authEyebrow: "Admin Sign-in · Firebase Auth",
      loginHeading: "Sign in to Admin Dashboard",
      registerHeading: "Create Admin Account (First Time)",
      loginBtn: "Sign in",
      registerBtn: "Create admin account",
      switchToRegister: "First time? Create admin account",
      switchToLogin: "Already have an account? Sign in",
      forgotPasswordBtn: "Forgot password?",
      editFirebaseConfigBtn: "Edit Firebase settings",
      authEmailLabel: "Email address",
      authPasswordLabel: "Password",

      analyticsTitle: "Live Analytics Dashboard",
      analyticsSub: "Track visits, Amazon.sa click conversions, and visitor search queries.",
      range14: "Last 14 days",
      range1: "Today",
      range30: "30 days",
      rangeAll: "All time",
      refreshBtn: "Refresh",
      kpiVisits: "Total Visits",
      kpiVisitsHint: "Recorded browsing sessions",
      kpiClicks: "Amazon Clicks",
      kpiClicksHint: "Outbound Amazon.sa clicks",
      kpiCtr: "Conversion (CTR)",
      kpiCtrHint: "Amazon clicks ÷ Visits",
      kpiViewsSearches: "Views & Searches",
      chartTitle: "Last 14 Days Activity",
      legendVisits: "Visits",
      legendClicks: "Amazon Clicks",
      topProductsTitle: "Top Products by Clicks & Views",
      topSearchesTitle: "Top Search Queries",
      topSearchesSub: "Zero-result queries highlight high-demand products to add next.",
      devicesTitle: "Devices & Languages",

      productsTitle: "Products & Deals",
      productsSub: "Update prices or add new items directly from an Amazon.sa link.",
      syncCatalogBtn: "Publish Catalog to Cloud",
      addProductBtn: "+ Add Product",
      prodSearchPh: "Search by name or ASIN...",
      filterAll: "All statuses",
      filterDeals: "Deals only",
      filterExpiringSoon: "Expiring soon",
      filterFeatured: "Featured only",
      filterHidden: "Hidden only",
      sortNewest: "Newest added first",
      sortExpiring: "Expiring soonest",
      sortPriceAsc: "Price: Low to high",
      sortPriceDesc: "Price: High to low",

      recentAddedTitle: "Latest Added Products & Deals",
      recentAddedSub: "Shown immediately on sign-in, sorted newest-first with exact KSA addition timestamps and expiry status.",
      recentViewAllBtn: "Manage all",
      autoDeleteToggleLabel: "Auto-delete expired deals from app & database",
      defaultDealDaysLabel: "Default deal lifetime for new offers (days)",
      dealExpiryLabel: "Deal expiry (auto-removed once expired)",
      expDefault: "Default (from store settings)",
      expKeep: "Keep current expiry date",
      exp1d: "24 hours",
      exp3d: "3 days",
      exp7d: "7 days",
      exp14d: "14 days",
      exp30d: "30 days",
      expCustom: "Custom date & time",
      expNever: "No expiration (permanent)",
      dismissBtn: "Dismiss",
      addedPrefix: "Added",
      noProductsYet: "No products in the catalog yet.",

      suggestionsTitle: "Visitor Suggestions",
      suggestionsSub: "Convert any visitor request straight into a catalog product.",
      subscribersTitle: "Newsletter Subscribers",
      copyEmailsBtn: "Copy Emails",
      exportCsvBtn: "Export CSV",

      settingsTitle: "Store Settings & Cloud Connection",
      settingsSub: "Manage affiliate tag, live announcement bar, and Google Firebase.",
      storeSettingsTitle: "Store & Announcement Settings",
      affiliateTagLabel: "Amazon Affiliate Tag",
      contactEmailLabel: "Public Contact Email",
      announcementToggleLabel: "Enable top announcement bar",
      announcementArLabel: "Announcement text (Arabic)",
      announcementEnLabel: "Announcement text (English)",
      saveSettingsBtn: "Save & Publish Settings",
      firebaseManageTitle: "Firebase Connection & Backup",
      exportCatalogJsBtn: "Export Backup (JSON)",
      changeFirebaseBtn: "Connect / Change Firebase Project",
      resetDemoBtn: "Clear local preview changes",

      editorAddTitle: "Add New Product",
      editorEditTitle: "Edit Product",
      asinExtractorLabel: "Amazon.sa URL or ASIN (auto-extracts ASIN)",
      extractBtn: "Extract",
      titleArLabel: "Title (Arabic) *",
      titleEnLabel: "Title (English - optional)",
      categoryLabel: "Category",
      priceLabel: "Current Price (SAR) *",
      oldPriceLabel: "Previous Price (optional)",
      ratingLabel: "Rating (1–5)",
      reviewsLabel: "Reviews Count",
      slugLabel: "Product ID (Slug)",
      imageUrlLabel: "Image URL",
      descArLabel: "Short Description (Arabic)",
      descEnLabel: "Short Description (English)",
      highlightsArLabel: "Highlights (one per line - Arabic)",
      flagDeal: "Deal / Discounted",
      flagFeatured: "Featured on Home",
      flagHidden: "Temporarily Hidden",
      saveProductBtn: "Save & Publish Product",
      cancelBtn: "Cancel",

      edit: "Edit",
      toggleDeal: "Toggle Deal",
      hide: "Hide",
      show: "Show",
      delete: "Delete",
      markReviewed: "Mark Reviewed",
      convertToProduct: "+ Turn into Product",
      addOppProduct: "+ Add Product",
      foundResults: (n) => `${n} results`,
      zeroResults: "0 results — Gap!",
      noEvents: "No analytics events recorded in this period yet. Browse the app and hit Refresh.",
      noSearches: "No search queries logged yet.",
      noSuggestions: "No visitor suggestions yet.",
      noSubscribers: "No newsletter subscribers yet.",
      noMatchingProds: "No products match your filter.",
      toastCopied: "Copied!",
      toastSaved: "Saved successfully",
      toastDeleted: "Deleted",
      toastSynced: "Catalog published live",
      currency: "SAR"
    }
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getRiyadhDay(dateObj) {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Riyadh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(dateObj);
    } catch {
      return dateObj.toISOString().slice(0, 10);
    }
  }

  function isGitHubPages() {
    return window.location.hostname.toLowerCase().endsWith("github.io");
  }

  function isNodeApiEligible() {
    return window.location.protocol.startsWith("http") && !isGitHubPages();
  }

  function extractAsin(input) {
    const raw = String(input || "").trim();
    if (/^[A-Z0-9]{10}$/i.test(raw)) return raw.toUpperCase();
    const patterns = [
      /\/dp\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /\/gp\/product\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /\/product\/([A-Z0-9]{10})(?:[/?#]|$)/i,
      /[?&]asin=([A-Z0-9]{10})(?:[&#]|$)/i
    ];
    for (const re of patterns) {
      const m = raw.match(re);
      if (m && m[1]) return m[1].toUpperCase();
    }
    return "";
  }

  function slugify(text, fallbackAsin) {
    const ascii = String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40);
    return ascii || `item-${String(fallbackAsin || Date.now()).toLowerCase()}`;
  }

  function formatMoney(val) {
    const num = Number(val || 0);
    return `${num.toLocaleString("en-US", { maximumFractionDigits: 2 })} ${t("currency")}`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return String(iso).slice(0, 16);
    try {
      return new Intl.DateTimeFormat(state.lang === "ar" ? "ar-SA" : "en-US", {
        timeZone: "Asia/Riyadh",
        dateStyle: "medium",
        timeStyle: "short"
      }).format(dt);
    } catch {
      return String(iso).slice(0, 16);
    }
  }

  function formatRelativeTime(iso, nowMs = Date.now()) {
    if (!iso) return state.lang === "ar" ? "غير محدد" : "Unknown";
    const ts = Date.parse(iso);
    if (!Number.isFinite(ts)) return state.lang === "ar" ? "غير محدد" : "Unknown";
    const diffSec = Math.floor((nowMs - ts) / 1000);
    if (diffSec < 60) return state.lang === "ar" ? "الآن" : "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) {
      if (state.lang === "ar") {
        if (diffMin === 1) return "منذ دقيقة";
        if (diffMin === 2) return "منذ دقيقتين";
        if (diffMin <= 10) return `منذ ${diffMin} دقائق`;
        return `منذ ${diffMin} دقيقة`;
      }
      return `${diffMin}m ago`;
    }
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) {
      if (state.lang === "ar") {
        if (diffHours === 1) return "منذ ساعة";
        if (diffHours === 2) return "منذ ساعتين";
        if (diffHours <= 10) return `منذ ${diffHours} ساعات`;
        return `منذ ${diffHours} ساعة`;
      }
      return `${diffHours}h ago`;
    }
    const diffDays = Math.floor(diffHours / 24);
    if (state.lang === "ar") {
      if (diffDays === 1) return "منذ يوم";
      if (diffDays === 2) return "منذ يومين";
      if (diffDays <= 10) return `منذ ${diffDays} أيام`;
      return `منذ ${diffDays} يوماً`;
    }
    return `${diffDays}d ago`;
  }

  function isDealProduct(p) {
    return Boolean(p && (p.deal || (p.originalPrice && Number(p.originalPrice) > Number(p.price))));
  }

  function isExpiredDealProduct(p, nowMs = Date.now()) {
    if (!p || state.config.autoDeleteExpiredDeals === false) return false;
    if (!isDealProduct(p) || !p.expiresAt) return false;
    const exp = Date.parse(p.expiresAt);
    return Number.isFinite(exp) && exp <= nowMs;
  }

  function describeDealExpiry(p, nowMs = Date.now()) {
    if (!isDealProduct(p)) return null;
    if (!p.expiresAt) {
      return {
        text: state.lang === "ar" ? "♾️ عرض بدون تاريخ انتهاء" : "♾️ No expiry date",
        cls: "expiry-pill expiry-pill--safe"
      };
    }
    const exp = Date.parse(p.expiresAt);
    if (!Number.isFinite(exp)) return null;
    const msLeft = exp - nowMs;
    if (msLeft <= 0) {
      return {
        text: state.lang === "ar" ? "⚠️ منتهي الصلاحية" : "⚠️ Expired",
        cls: "expiry-pill expiry-pill--warn"
      };
    }
    const hours = Math.floor(msLeft / 3600000);
    if (hours < 24) {
      if (hours < 1) {
        return {
          text: state.lang === "ar" ? "⚠️ ينتهي خلال أقل من ساعة" : "⚠️ Ends in <1h",
          cls: "expiry-pill expiry-pill--warn"
        };
      }
      const txt =
        state.lang === "ar"
          ? hours === 1
            ? "⚠️ ينتهي خلال ساعة"
            : hours === 2
              ? "⚠️ ينتهي خلال ساعتين"
              : hours <= 10
                ? `⚠️ ينتهي خلال ${hours} ساعات`
                : `⚠️ ينتهي خلال ${hours} ساعة`
          : `⚠️ Ends in ${hours}h`;
      return { text: txt, cls: "expiry-pill expiry-pill--warn" };
    }
    const days = Math.ceil(msLeft / 86400000);
    const txt =
      state.lang === "ar"
        ? days === 1
          ? "⏳ ينتهي خلال يوم"
          : days === 2
            ? "⏳ ينتهي خلال يومين"
            : days <= 10
              ? `⏳ ينتهي خلال ${days} أيام`
              : `⏳ ينتهي خلال ${days} يوماً`
        : `⏳ Ends in ${days}d`;
    return { text: txt, cls: "expiry-pill" };
  }

  function normalizeLoadedProducts(products, fallbackIso) {
    if (!Array.isArray(products)) return [];
    return products
      .filter((p) => p && p.id)
      .map((p) => {
        const bundled = BUNDLED_META.get(p.id);
        return {
          ...p,
          addedAt: p.addedAt !== undefined && p.addedAt ? p.addedAt : bundled?.addedAt || fallbackIso || null,
          expiresAt: p.expiresAt !== undefined ? p.expiresAt : bundled?.expiresAt ?? null
        };
      });
  }

  function mergeBundledReleaseIfNewer(loadedProducts, remoteVer, cfg, fallbackIso = null) {
    const normalized = normalizeLoadedProducts(loadedProducts, fallbackIso);
    if (compareVersions(BUNDLED_VER, remoteVer) > 0) {
      const deletedSet = new Set(Array.isArray(cfg?.deletedIds) ? cfg.deletedIds : []);
      const existingIds = new Set(normalized.map((p) => p.id));
      const existingAsins = new Set(normalized.map((p) => String(p.asin || "").trim().toUpperCase()));
      const additions = BASE_DATA.products
        .filter(
          (bp) =>
            !existingIds.has(bp.id) &&
            !existingAsins.has(String(bp.asin || "").trim().toUpperCase()) &&
            !deletedSet.has(bp.id)
        )
        .map((bp) => clone(bp));
      return {
        products: additions.length ? [...additions, ...normalized] : normalized,
        upgraded: true,
        addedCount: additions.length
      };
    }
    return { products: normalized, upgraded: false, addedCount: 0 };
  }

  function toLocalDatetimeInputValue(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  const state = {
    lang: readJson(KEYS.lang, "ar") === "en" ? "en" : "ar",
    theme: readJson(KEYS.theme, "light") === "dark" ? "dark" : "light",
    mode: "setup", // "setup" | "firebase" | "local-api" | "browser-preview"
    authMode: "login", // "login" | "register"
    tab: "analytics",
    rangeDays: "14",
    firebaseCtx: null, // { app, auth, db, authMod, fsMod, cfg, user }
    config: clone(BASE_DATA.config),
    products: clone(BASE_DATA.products),
    events: [],
    suggestions: [],
    subscribers: [],
    pendingSuggestionId: null
  };

  let toastTimer = null;

  function t(key) {
    return AI18N[state.lang][key];
  }

  function toast(msg) {
    const el = document.getElementById("adminToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(t("toastCopied"));
  }

  function translateFirebaseError(err) {
    const code = String(err?.code || "");
    const rawMsg = String(err?.message || "");
    const isAr = state.lang === "ar";
    if (code === "auth/configuration-not-found" || rawMsg.includes("CONFIGURATION_NOT_FOUND")) {
      return isAr
        ? "يرجى أولاً تفعيل Email/Password من الرابط رقم (1) بالأسفل في Firebase ثم الضغط على Save."
        : "Please enable Email/Password via link (1) below in Firebase Console and click Save first.";
    }
    if (
      code === "not-found" ||
      rawMsg.includes("Cloud Firestore API") ||
      rawMsg.includes("does not exist")
    ) {
      return isAr
        ? "يرجى إنشاء قاعدة بيانات Firestore ولصق القواعد من الرابط رقم (2) في إعدادات Firebase."
        : "Please create the Firestore database and publish rules in Firebase Console.";
    }
    const map = {
      "auth/invalid-credential": isAr ? "البريد الإلكتروني أو كلمة المرور غير صحيحة." : "Invalid email or password.",
      "auth/wrong-password": isAr ? "كلمة المرور غير صحيحة." : "Incorrect password.",
      "auth/user-not-found": isAr ? "لا يوجد حساب مسجّل بهذا البريد. استخدم «إنشاء حساب الأدمن لأول مرة»." : "Account not found. Switch to Create Admin Account first.",
      "auth/email-already-in-use": isAr ? "هذا البريد مسجّل مسبقاً، اختر «تسجيل الدخول»." : "Email already exists. Switch to Sign in.",
      "auth/weak-password": isAr ? "كلمة المرور ضعيفة، يجب أن تكون 6 أحرف على الأقل." : "Password must be at least 6 characters.",
      "auth/invalid-email": isAr ? "صيغة البريد الإلكتروني غير صحيحة." : "Invalid email format.",
      "auth/operation-not-allowed": isAr ? "يرجى تفعيل Email/Password من Firebase Authentication → Sign-in method." : "Enable Email/Password in Firebase Authentication first.",
      "auth/too-many-requests": isAr ? "محاولات كثيرة متتالية، انتظر قليلاً ثم أعد المحاولة." : "Too many attempts. Please wait and try again.",
      "auth/network-request-failed": isAr ? "تعذّر الاتصال بخوادم Firebase، تحقق من الإنترنت." : "Network error connecting to Firebase.",
      "permission-denied": isAr ? "تم رفض الصلاحية — تأكد من لصق قواعد Firestore ومطابقة بريد الأدمن." : "Permission denied — verify Firestore rules match your admin email."
    };
    return map[code] || (rawMsg ? rawMsg : isAr ? "حدث خطأ غير متوقع." : "Unexpected error.");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    const moon = document.getElementById("adminMoonIcon");
    const sun = document.getElementById("adminSunIcon");
    if (moon) moon.toggleAttribute("hidden", isDark);
    if (sun) sun.toggleAttribute("hidden", !isDark);
  }

  function applyLocale() {
    const dict = AI18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-ai18n]").forEach((el) => {
      const k = el.getAttribute("data-ai18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });
    document.querySelectorAll("[data-ai18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-ai18n-placeholder");
      if (typeof dict[k] === "string") el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-ai18n-title]").forEach((el) => {
      const k = el.getAttribute("data-ai18n-title");
      if (typeof dict[k] === "string") el.setAttribute("title", dict[k]);
    });
    const langBtn = document.getElementById("adminLangBtn");
    if (langBtn) langBtn.textContent = dict.langBtn;

    populateCategorySelects();
    updateAuthTexts();
    updateModeBanner();
    applyTheme();
  }

  function populateCategorySelects() {
    const filterSel = document.getElementById("adminProdCat");
    if (filterSel) {
      const prev = filterSel.value || "all";
      filterSel.innerHTML = [
        `<option value="all">${state.lang === "ar" ? "كل الفئات" : "All categories"}</option>`,
        ...CATEGORIES.map((c) => `<option value="${esc(c.id)}">${esc(c[state.lang])}</option>`)
      ].join("");
      filterSel.value = prev;
    }

    const editSel = document.getElementById("editCategory");
    if (editSel) {
      const prev = editSel.value || "tech";
      editSel.innerHTML = CATEGORIES.map(
        (c) => `<option value="${esc(c.id)}">${esc(c[state.lang])}</option>`
      ).join("");
      editSel.value = prev;
    }
  }

  function updateRulesPreview() {
    const email = document.getElementById("setupAdminEmail")?.value || "mohammad776@gmail.com";
    const pre = document.getElementById("firestoreRulesPreview");
    if (pre && window.buildSouqmixFirestoreRules) {
      pre.textContent = window.buildSouqmixFirestoreRules(email);
    }
  }

  function updateModeBanner() {
    const banner = document.getElementById("adminModeBanner");
    const sub = document.getElementById("adminStatusSubtitle");
    const connInfo = document.getElementById("activeConnectionInfo");
    const cfg = window.getSouqmixFirebaseConfig?.() || {};

    if (state.mode === "firebase") {
      if (banner) banner.hidden = true;
      if (sub) sub.textContent = t("brandSubFirebase")(cfg.projectId);
      if (connInfo) {
        connInfo.textContent =
          state.lang === "ar"
            ? `متصل حالياً بمشروع Firebase: ${cfg.projectId} · الأدمن: ${state.firebaseCtx?.user?.email || cfg.adminEmail}`
            : `Connected to Firebase: ${cfg.projectId} · Admin: ${state.firebaseCtx?.user?.email || cfg.adminEmail}`;
      }
    } else if (state.mode === "local-api") {
      if (banner) {
        banner.hidden = false;
        banner.innerHTML =
          state.lang === "ar"
            ? `وضع المعاينة على الخادم المحلي (Node API) — <button type="button" id="bannerOpenSetupBtn">اربط Google Firebase للتفعيل السحابي لجميع الزوار</button>`
            : `Local Node API Preview Mode — <button type="button" id="bannerOpenSetupBtn">Connect Google Firebase for global cloud sync</button>`;
        document.getElementById("bannerOpenSetupBtn")?.addEventListener("click", showSetupGate);
      }
      if (sub) sub.textContent = t("brandSubLocalApi");
      if (connInfo) {
        connInfo.textContent =
          state.lang === "ar"
            ? "يعمل حالياً على خادم Node المحلي (/api/admin/*). اربط Firebase للعمل على الإنترنت 24/7."
            : "Running on local Node API (/api/admin/*). Connect Firebase for live 24/7 cloud sync.";
      }
    } else if (state.mode === "browser-preview") {
      if (banner) {
        banner.hidden = false;
        banner.innerHTML =
          state.lang === "ar"
            ? `وضع المعاينة المحلية (تُحفظ التعديلات في هذا المتصفح فقط) — <button type="button" id="bannerOpenSetupBtn">اربط Google Firebase للنشر لجميع الزوار</button>`
            : `Local Browser Preview (changes stay on this device) — <button type="button" id="bannerOpenSetupBtn">Connect Google Firebase to publish globally</button>`;
        document.getElementById("bannerOpenSetupBtn")?.addEventListener("click", showSetupGate);
      }
      if (sub) sub.textContent = t("brandSubPreview");
      if (connInfo) {
        connInfo.textContent =
          state.lang === "ar"
            ? "وضع معاينة على المتصفح فقط (localStorage). اربط مشروع Firebase لإدارة كل الزوار من جوالك."
            : "Browser-only preview (localStorage). Connect Firebase to manage all live visitors.";
      }
    } else {
      if (banner) banner.hidden = true;
      if (sub) sub.textContent = t("brandSub");
    }
  }

  /* --------------------------------------------------------------------------
     Gate Switching
     -------------------------------------------------------------------------- */
  function showSetupGate() {
    state.mode = "setup";
    document.getElementById("gateSetup").hidden = false;
    document.getElementById("gateAuth").hidden = true;
    document.getElementById("adminWorkspace").hidden = true;
    document.getElementById("adminDesktopTabs").hidden = true;
    document.getElementById("adminBottomNav").hidden = true;
    document.getElementById("adminLogoutBtn").hidden = true;
    updateRulesPreview();
    updateModeBanner();
  }

  function showAuthGate() {
    document.getElementById("gateSetup").hidden = true;
    document.getElementById("gateAuth").hidden = false;
    document.getElementById("adminWorkspace").hidden = true;
    document.getElementById("adminDesktopTabs").hidden = true;
    document.getElementById("adminBottomNav").hidden = true;
    document.getElementById("adminLogoutBtn").hidden = true;

    const cfg = window.getSouqmixFirebaseConfig?.() || {};
    const badge = document.getElementById("authProjectBadge");
    if (badge) badge.textContent = cfg.projectId || "";
    const emailInput = document.getElementById("authEmail");
    if (emailInput && !emailInput.value) emailInput.value = cfg.adminEmail || "mohammad776@gmail.com";
    updateAuthTexts();
  }

  function showWorkspace() {
    document.getElementById("gateSetup").hidden = true;
    document.getElementById("gateAuth").hidden = true;
    document.getElementById("adminWorkspace").hidden = false;
    document.getElementById("adminDesktopTabs").hidden = false;
    document.getElementById("adminBottomNav").hidden = false;
    document.getElementById("adminLogoutBtn").hidden = false;
    updateModeBanner();
    switchAdminTab(state.tab);
    window.scrollTo(0, 0);
  }

  function updateAuthTexts() {
    const isReg = state.authMode === "register";
    const h = document.getElementById("authHeading");
    const submit = document.getElementById("authSubmitBtn");
    const sw = document.getElementById("toggleAuthModeBtn");
    if (h) h.textContent = isReg ? t("registerHeading") : t("loginHeading");
    if (submit) submit.textContent = isReg ? t("registerBtn") : t("loginBtn");
    if (sw) sw.textContent = isReg ? t("switchToLogin") : t("switchToRegister");
  }

  function switchAdminTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".admin-view").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-aview") === tab);
    });
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-admin-tab") === tab);
    });
    renderAll();
  }

  /* --------------------------------------------------------------------------
     Firebase SDK Initialization
     -------------------------------------------------------------------------- */
  async function initFirebaseSdk() {
    const cfg = window.getSouqmixFirebaseConfig?.();
    if (!cfg || !cfg.apiKey || !cfg.projectId) return null;

    const appMod = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/firebase-app.js`);
    const authMod = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/firebase-auth.js`);
    const fsMod = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/firebase-firestore.js`);

    const existing = appMod.getApps().find((a) => a.name === "souqmix-admin");
    const app = existing || appMod.initializeApp(cfg, "souqmix-admin");
    const auth = authMod.getAuth(app);
    const db = fsMod.getFirestore(app);

    state.firebaseCtx = { app, auth, db, authMod, fsMod, cfg, user: auth.currentUser || null };
    return state.firebaseCtx;
  }

  async function purgeExpiredDeals(shouldPersist = true) {
    if (state.config.autoDeleteExpiredDeals === false) return 0;
    const nowMs = Date.now();
    const expired = state.products.filter((p) => isExpiredDealProduct(p, nowMs));
    if (!expired.length) return 0;

    state.products = state.products.filter((p) => !isExpiredDealProduct(p, nowMs));
    const purgedIds = expired.map((p) => p.id).filter(Boolean);
    state.config.deletedIds = Array.from(
      new Set([...(Array.isArray(state.config.deletedIds) ? state.config.deletedIds : []), ...purgedIds])
    ).slice(-200);
    const summary = {
      count: expired.length,
      titles: expired.slice(0, 4).map((p) => p.title?.[state.lang] || p.title?.ar || p.title?.en || p.id),
      purgedAt: new Date(nowMs).toISOString()
    };
    state.config.lastPurgeSummary = summary;
    writeJson(KEYS.purgeLog, summary);

    if (shouldPersist) {
      await persistCatalog(false);
    }
    toast(
      state.lang === "ar"
        ? `تم حذف ${expired.length} عرض منتهي تلقائياً من التطبيق`
        : `Auto-deleted ${expired.length} expired deal(s)`
    );
    renderAll();
    return expired.length;
  }

  /* --------------------------------------------------------------------------
     Data Loading & Saving Adapters
     -------------------------------------------------------------------------- */
  async function loadAllData() {
    if (state.mode === "firebase" && state.firebaseCtx) {
      const { db, fsMod } = state.firebaseCtx;
      let upgraded = false;
      let addedCount = 0;
      try {
        const catSnap = await fsMod.getDoc(fsMod.doc(db, "souqmix", "catalog"));
        if (catSnap.exists()) {
          const data = catSnap.data();
          const remoteVer = data.catalogVersion || data.config?.catalogVersion || "1.0.0";
          if (data.config) state.config = { ...clone(BASE_DATA.config), ...data.config };
          if (Array.isArray(data.products)) {
            const resMerge = mergeBundledReleaseIfNewer(data.products, remoteVer, state.config, data.updatedAt || null);
            state.products = resMerge.products;
            upgraded = resMerge.upgraded;
            addedCount = resMerge.addedCount;
          }
          if (upgraded) {
            state.config.catalogVersion = BUNDLED_VER;
            state.config.appVersion = BASE_DATA.config.appVersion || BUNDLED_VER;
          }
          writeJson(KEYS.catalogCache, {
            config: state.config,
            products: state.products,
            catalogVersion: state.config.catalogVersion || BUNDLED_VER,
            source: "firestore",
            updatedAt: data.updatedAt || new Date().toISOString()
          });
        } else {
          // Not seeded yet; keep defaults ready for one-click publish
          state.config = clone(BASE_DATA.config);
          state.products = normalizeLoadedProducts(clone(BASE_DATA.products), null);
        }

        const evSnap = await fsMod.getDocs(
          fsMod.query(fsMod.collection(db, "analytics_events"), fsMod.orderBy("createdAt", "desc"), fsMod.limit(1000))
        );
        state.events = evSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

        const sugSnap = await fsMod.getDocs(
          fsMod.query(fsMod.collection(db, "suggestions"), fsMod.orderBy("createdAt", "desc"), fsMod.limit(300))
        );
        state.suggestions = sugSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

        const subSnap = await fsMod.getDocs(
          fsMod.query(fsMod.collection(db, "subscribers"), fsMod.orderBy("createdAt", "desc"), fsMod.limit(500))
        );
        state.subscribers = subSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } catch (err) {
        toast(translateFirebaseError(err));
      }
      const purged = await purgeExpiredDeals(false);
      if (upgraded || purged > 0) {
        await persistCatalog(false);
        if (addedCount > 0) {
          toast(
            state.lang === "ar"
              ? `تم تحديث الكتالوج تلقائياً بإضافة ${addedCount} عرضاً جديداً (v${BUNDLED_VER})`
              : `Auto-upgraded catalog with ${addedCount} new deals (v${BUNDLED_VER})`
          );
        }
      }
      renderAll();
      return;
    }

    if (state.mode === "local-api") {
      try {
        const res = await fetch("api/admin/overview", { cache: "no-cache" });
        if (res.ok) {
          const data = await res.json();
          const remoteVer = data.config?.catalogVersion || "1.0.0";
          if (data.config) state.config = { ...clone(BASE_DATA.config), ...data.config };
          let upgraded = false;
          if (Array.isArray(data.products)) {
            const resMerge = mergeBundledReleaseIfNewer(data.products, remoteVer, state.config, data.updatedAt || null);
            state.products = resMerge.products;
            upgraded = resMerge.upgraded;
          }
          if (upgraded) {
            state.config.catalogVersion = BUNDLED_VER;
            state.config.appVersion = BASE_DATA.config.appVersion || BUNDLED_VER;
          }
          state.events = Array.isArray(data.events) ? data.events : [];
          state.suggestions = Array.isArray(data.suggestions) ? data.suggestions : [];
          state.subscribers = Array.isArray(data.subscribers) ? data.subscribers : [];
          const purged = await purgeExpiredDeals(false);
          if (upgraded || purged > 0) await persistCatalog(false);
          renderAll();
          return;
        }
      } catch {
        // Fallback to browser preview
      }
      state.mode = "browser-preview";
    }

    // Browser preview mode (localStorage)
    const rawCached = readJson(KEYS.catalogCache, null);
    let upgraded = false;
    let addedCount = 0;
    if (rawCached && Array.isArray(rawCached.products)) {
      const remoteVer = rawCached.catalogVersion || rawCached.config?.catalogVersion || "1.0.0";
      state.config = rawCached.config ? { ...clone(BASE_DATA.config), ...rawCached.config } : clone(BASE_DATA.config);
      const resMerge = mergeBundledReleaseIfNewer(rawCached.products, remoteVer, state.config, rawCached.updatedAt || null);
      state.products = resMerge.products;
      upgraded = resMerge.upgraded;
      addedCount = resMerge.addedCount;
      if (upgraded) {
        state.config.catalogVersion = BUNDLED_VER;
        state.config.appVersion = BASE_DATA.config.appVersion || BUNDLED_VER;
      }
    } else {
      state.config = clone(BASE_DATA.config);
      state.products = normalizeLoadedProducts(clone(BASE_DATA.products), null);
    }
    state.events = readJson(KEYS.localEvents, []);
    state.suggestions = readJson(KEYS.offlineSuggest, []).map((s, idx) => ({
      id: s.id || `local-sug-${idx}`,
      status: s.status || "new",
      createdAt: s.savedAt || s.createdAt || new Date().toISOString(),
      ...s
    }));
    state.subscribers = readJson(KEYS.offlineNews, []).map((s, idx) => ({
      id: s.id || `local-sub-${idx}`,
      createdAt: s.savedAt || s.createdAt || new Date().toISOString(),
      ...s
    }));
    const purged = await purgeExpiredDeals(false);
    if (upgraded || purged > 0) {
      await persistCatalog(false);
      if (addedCount > 0) {
        toast(
          state.lang === "ar"
            ? `تم تحديث الكتالوج تلقائياً بإضافة ${addedCount} عرضاً جديداً (v${BUNDLED_VER})`
            : `Auto-upgraded catalog with ${addedCount} new deals (v${BUNDLED_VER})`
        );
      }
    }
    renderAll();
  }

  async function persistCatalog(showToast = true) {
    const ver = BASE_DATA.config.catalogVersion || BASE_DATA.config.appVersion || "1.4.0";
    const payload = {
      config: { ...state.config, catalogVersion: ver },
      products: state.products,
      catalogVersion: ver,
      source: state.mode === "firebase" ? "firestore" : state.mode,
      updatedAt: new Date().toISOString()
    };

    writeJson(KEYS.catalogCache, payload);

    if (state.mode === "firebase" && state.firebaseCtx) {
      try {
        const { db, fsMod } = state.firebaseCtx;
        await fsMod.setDoc(fsMod.doc(db, "souqmix", "catalog"), payload);
        if (showToast) toast(t("toastSynced"));
        return true;
      } catch (err) {
        toast(translateFirebaseError(err));
        return false;
      }
    }

    if (state.mode === "local-api") {
      try {
        const res = await fetch("api/admin/catalog", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Save failed");
        if (showToast) toast(t("toastSynced"));
        return true;
      } catch (err) {
        toast(String(err.message || err));
        return false;
      }
    }

    if (showToast) toast(t("toastSaved"));
    return true;
  }

  /* --------------------------------------------------------------------------
     Rendering: Badges, Analytics, Products, Suggestions, Subscribers, Settings
     -------------------------------------------------------------------------- */
  function updateNavBadges() {
    const prodBadge = document.getElementById("navProductsCount");
    const sugBadge = document.getElementById("navSuggestionsCount");
    const mobSugBadge = document.getElementById("mobileSuggestionsCount");
    const subBadge = document.getElementById("navSubscribersCount");

    const openSugs = state.suggestions.filter((s) => s.status !== "reviewed" && s.status !== "added").length;

    if (prodBadge) prodBadge.textContent = String(state.products.length);
    if (sugBadge) {
      sugBadge.textContent = String(openSugs);
      sugBadge.classList.toggle("is-zero", openSugs === 0);
    }
    if (mobSugBadge) {
      mobSugBadge.textContent = String(openSugs);
      mobSugBadge.classList.toggle("is-zero", openSugs === 0);
    }
    if (subBadge) {
      subBadge.textContent = String(state.subscribers.length);
      subBadge.classList.toggle("is-zero", state.subscribers.length === 0);
    }
  }

  function filterEventsByRange(events) {
    if (state.rangeDays === "all") return events;
    const days = Number(state.rangeDays) || 14;
    const cutoff = new Date();
    cutoff.setHours(0, 0, 0, 0);
    cutoff.setDate(cutoff.getDate() - (days - 1));
    const cutoffDay = getRiyadhDay(cutoff);
    return events.filter((ev) => {
      const evDay = ev.day || (ev.createdAt ? String(ev.createdAt).slice(0, 10) : "");
      return evDay >= cutoffDay;
    });
  }

  function renderPurgeBanner() {
    const banner = document.getElementById("autoPurgeBanner");
    if (!banner) return;
    const summary = state.config.lastPurgeSummary || readJson(KEYS.purgeLog, null);
    if (!summary || !summary.count) {
      banner.hidden = true;
      banner.innerHTML = "";
      return;
    }
    const titlesText = Array.isArray(summary.titles) && summary.titles.length
      ? summary.titles.join(" · ")
      : "";
    banner.hidden = false;
    banner.innerHTML = `
      <div class="purge-banner-text">
        <span>${
          state.lang === "ar"
            ? `🧹 الحذف التلقائي: تم حذف ${summary.count} ${summary.count === 1 ? "عرض منتهي" : "عروض منتهية"} تلقائياً من التطبيق`
            : `🧹 Auto-Purge: Removed ${summary.count} expired deal${summary.count === 1 ? "" : "s"} automatically`
        }</span>
        <span class="purge-banner-sub">${esc(titlesText ? `${titlesText} — ` : "")}${esc(formatDate(summary.purgedAt))}</span>
      </div>
      <button type="button" class="mini-btn" id="dismissPurgeLogBtn">${esc(t("dismissBtn"))}</button>
    `;
  }

  function renderAffiliateAudit() {
    const tag = String(state.config.affiliateTag || "souqmix-21").trim() || "souqmix-21";
    const total = state.products.length;
    const valid = state.products.filter((p) => /^[A-Z0-9]{10}$/i.test(String(p.asin || "").trim())).length;
    const dealsCount = state.products.filter((p) => isDealProduct(p)).length;
    const allGood = total > 0 && valid === total;

    const badge = document.getElementById("affiliateAuditBadge");
    if (badge) {
      badge.className = allGood ? "status-pill status-pill--accent" : "status-pill expiry-pill--warn";
      badge.textContent =
        state.lang === "ar"
          ? allGood
            ? `🔗 إحالة ${tag} مربوطة 100% (${valid}/${total})`
            : `⚠️ تحقق من ASIN (${valid}/${total})`
          : allGood
            ? `🔗 Tag ${tag} linked 100% (${valid}/${total})`
            : `⚠️ Check ASINs (${valid}/${total})`;
    }

    const settingsAudit = document.getElementById("settingsAffiliateAudit");
    if (settingsAudit) {
      settingsAudit.textContent =
        state.lang === "ar"
          ? `✓ رمز الإحالة (${tag}) مفعّل تلقائياً على جميع المنتجات (${valid}) والعروض (${dealsCount}) عبر رابط Amazon.sa الرسمي.`
          : `✓ Affiliate tag (${tag}) is active across all ${valid} products and ${dealsCount} deals.`;
    }
  }

  function renderRecentAdded() {
    renderAffiliateAudit();
    const badge = document.getElementById("autoExpiryStatusBadge");
    if (badge) {
      const autoOn = state.config.autoDeleteExpiredDeals !== false;
      const timedDealsCount = state.products.filter((p) => isDealProduct(p) && p.expiresAt).length;
      if (autoOn) {
        badge.className = "status-pill status-pill--ok";
        badge.textContent =
          state.lang === "ar"
            ? `الحذف التلقائي مفعّل · ${timedDealsCount} عرض مؤقت`
            : `Auto-expiry ON · ${timedDealsCount} timed`;
      } else {
        badge.className = "status-pill status-pill--muted";
        badge.textContent = state.lang === "ar" ? "الحذف التلقائي متوقف" : "Auto-expiry OFF";
      }
    }

    const listEl = document.getElementById("recentAddedList");
    if (!listEl) return;
    const recent = [...state.products]
      .sort((a, b) => (Date.parse(b.addedAt || 0) || 0) - (Date.parse(a.addedAt || 0) || 0))
      .slice(0, 6);

    if (!recent.length) {
      listEl.innerHTML = `<div class="admin-empty">${esc(t("noProductsYet"))}</div>`;
      return;
    }

    listEl.innerHTML = recent
      .map((p) => {
        const catObj = CATEGORIES.find((c) => c.id === p.category);
        const disc =
          p.originalPrice && p.originalPrice > p.price
            ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
            : 0;
        const expiryInfo = describeDealExpiry(p);
        const addedLabel = p.addedAt
          ? `${t("addedPrefix")} ${formatRelativeTime(p.addedAt)} · ${formatDate(p.addedAt)}`
          : state.lang === "ar"
            ? "زمن الإضافة غير مسجّل"
            : "Addition time unavailable";

        const activeTag = String(state.config.affiliateTag || "souqmix-21").trim() || "souqmix-21";
        return `
          <div class="recent-row">
            <img class="ranked-thumb" src="${esc(p.image || FALLBACK_IMG)}" alt="" />
            <div class="recent-row-main">
              <div class="recent-row-title">${esc(p.title?.[state.lang] || p.title?.ar || p.id)}</div>
              <div class="recent-row-meta">
                <strong>${formatMoney(p.price)}</strong>
                ${disc > 0 ? `<span class="status-pill status-pill--accent">-${disc}%</span>` : ""}
                <span class="status-pill status-pill--muted">${esc(catObj?.[state.lang] || p.category)}</span>
                <a class="aff-link-pill" href="${esc(adminAffiliateUrl(p.asin))}" target="_blank" rel="noopener noreferrer" dir="ltr">🔗 ${esc(p.asin)} · ${esc(activeTag)} ↗</a>
              </div>
              <div class="recent-row-times">
                <span class="time-pill">🕒 ${esc(addedLabel)}</span>
                ${expiryInfo ? `<span class="${expiryInfo.cls}">${esc(expiryInfo.text)}</span>` : ""}
              </div>
            </div>
            <button type="button" class="mini-btn" data-edit-prod="${esc(p.id)}">${esc(t("edit"))}</button>
          </div>
        `;
      })
      .join("");
  }

  let healthStatusData = null;

  async function fetchHealthStatus() {
    try {
      const res = await fetch("data/health-status.json", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json && typeof json === "object") {
        healthStatusData = json;
        renderGrowthHub();
      }
    } catch {
      // Non-blocking fallback when offline or file not present
    }
  }

  function updateCampaignPreview() {
    const modeSel = document.getElementById("campaignModeSelect");
    const prodSel = document.getElementById("campaignProductSelect");
    const previewEl = document.getElementById("campaignPostPreview");
    const waBtn = document.getElementById("campaignWhatsAppBtn");
    const tgBtn = document.getElementById("campaignTelegramBtn");
    const xBtn = document.getElementById("campaignXBtn");
    if (!previewEl || !modeSel) return;

    const baseUrl = "https://mustafa-776.github.io/souqmix-app";
    const tag = String(state.config.affiliateTag || "souqmix-21").trim() || "souqmix-21";
    const mode = modeSel.value || "topDeal";
    if (prodSel) prodSel.disabled = mode !== "topDeal";

    const deals = [...state.products]
      .filter((p) => isDealProduct(p))
      .sort((a, b) => {
        const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return db - da;
      });

    let text = "";
    let shareUrl = `${baseUrl}/deals.html`;

    if (mode === "topDeal") {
      const chosenId = prodSel?.value;
      const target =
        state.products.find((p) => p.id === chosenId) || deals[0] || state.products[0];
      if (target) {
        const disc =
          target.originalPrice && target.originalPrice > target.price
            ? Math.round(((target.originalPrice - target.price) / target.originalPrice) * 100)
            : 0;
        shareUrl = `${baseUrl}/p/${encodeURIComponent(target.id)}.html`;
        const amz = `https://www.amazon.sa/-/ar/dp/${encodeURIComponent(target.asin)}?tag=${encodeURIComponent(tag)}`;
        text =
          `🔥 عرض مميز على سوق ميكس (Amazon.sa):\n` +
          `${target.title?.ar || target.title?.en || target.id}\n` +
          `💰 السعر الحالي: ${formatMoney(target.price)}` +
          (disc > 0 ? ` (خصم ${disc}% بدلاً من ${formatMoney(target.originalPrice)})` : "") +
          `\n⭐ التقييم: ${Number(target.rating || 4.5).toFixed(1)}/5\n\n` +
          `📄 التفاصيل والمقارنة: ${shareUrl}\n` +
          `🛒 الشراء المباشر: ${amz}\n` +
          `#عروض_أمازون #تخفيضات #سوق_ميكس`;
      }
    } else if (mode === "latest3") {
      const latest = [...state.products]
        .sort((a, b) => (Date.parse(b.addedAt || 0) || 0) - (Date.parse(a.addedAt || 0) || 0))
        .slice(0, 3);
      shareUrl = `${baseUrl}/deals.html`;
      text =
        `✨ أحدث 3 عروض أُضيفت على تطبيق سوق ميكس (Amazon.sa):\n\n` +
        latest
          .map((p, i) => {
            const disc =
              p.originalPrice && p.originalPrice > p.price
                ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
                : 0;
            return `${i + 1}) ${p.title?.ar || p.id}\n💰 ${formatMoney(p.price)}${disc > 0 ? ` (خصم ${disc}%)` : ""} — ${baseUrl}/p/${encodeURIComponent(p.id)}.html`;
          })
          .join("\n\n") +
        `\n\n🔥 تصفح كل العروض: ${shareUrl}\n#عروض_اليوم #أمازون_السعودية #سوق_ميكس`;
    } else {
      shareUrl = `${baseUrl}/download.html`;
      text =
        `📲 جرّب تطبيق سوق ميكس لمتابعة أفضل عروض Amazon.sa بالريال السعودي!\n` +
        `✅ ${state.products.length} منتجاً وعرضاً محدثة تلقائياً كل 6 ساعات\n` +
        `✅ مقارنة ذكية وحاسبة إجمالي وحفظ للمفضلة\n` +
        `✅ متوفر لـ Android (APK) وiPhone (PWA) مجاناً\n\n` +
        `حمّل التطبيق الآن: ${shareUrl}\n#سوق_ميكس #تطبيقات #عروض_السعودية`;
    }

    previewEl.value = text;
    if (waBtn) waBtn.href = `https://api.whatsapp.com/send/?text=${encodeURIComponent(text)}`;
    if (tgBtn) tgBtn.href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
    if (xBtn) xBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text.slice(0, 240))}&url=${encodeURIComponent(shareUrl)}`;
  }

  function renderGrowthHub() {
    const badge = document.getElementById("autoBotStatusBadge");
    const metaEl = document.getElementById("growthHubMeta");
    const statsEl = document.getElementById("growthStatsRow");
    const prodSel = document.getElementById("campaignProductSelect");
    if (!badge || !statsEl) return;

    const h = healthStatusData;
    const totalProd = state.products.length;
    const seoPages = totalProd + CATEGORIES.length + 3; // home + deals + download + categories + products
    const broken = h && typeof h.brokenImages === "number" ? h.brokenImages : 0;
    const poolRem = h && typeof h.autoPoolRemaining === "number" ? h.autoPoolRemaining : 16;
    const okState = !h || h.status === "healthy";

    badge.className = okState ? "status-pill status-pill--ok" : "status-pill expiry-pill--warn";
    badge.textContent = okState
      ? state.lang === "ar"
        ? `🟢 البوت التلقائي نشط · ${broken === 0 ? "0 صور معطلة" : `${broken} صورة تحتاج مراجعة`}`
        : `🟢 Auto-bot healthy · ${broken} broken imgs`
      : state.lang === "ar"
        ? `⚠️ تنبيه فحص · ${broken} صورة معطلة`
        : `⚠️ Warning · ${broken} broken imgs`;

    if (metaEl && h?.lastCheckedAt) {
      metaEl.textContent =
        state.lang === "ar"
          ? `آخر فحص تلقائي: ${formatDate(h.lastCheckedAt)} · الجدول: كل 6 ساعات (${h.scheduleCron || "0 */6 * * *"}) · الإصدار: v${h.version || BASE_DATA.config.catalogVersion}`
          : `Last check: ${formatDate(h.lastCheckedAt)} · Schedule: every 6h · Version: v${h.version || BASE_DATA.config.catalogVersion}`;
    }

    statsEl.innerHTML = `
      <div class="growth-stat"><span>المنتجات الحية</span><strong>${totalProd}</strong></div>
      <div class="growth-stat"><span>طابور الإضافة التلقائية</span><strong>${poolRem}</strong></div>
      <div class="growth-stat"><span>صفحات SEO المفهرسة</span><strong>${seoPages}+</strong></div>
      <div class="growth-stat"><span>حالة الصور</span><strong>${broken === 0 ? "100% سليمة" : `${broken} معطلة`}</strong></div>
    `;

    if (prodSel) {
      const prevVal = prodSel.value;
      const sorted = [...state.products].sort((a, b) => {
        const da = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const db = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return db - da;
      });
      prodSel.innerHTML = sorted
        .slice(0, 30)
        .map((p) => `<option value="${esc(p.id)}">${esc((p.title?.[state.lang] || p.title?.ar || p.id).slice(0, 52))} (${formatMoney(p.price)})</option>`)
        .join("");
      if (prevVal && sorted.some((p) => p.id === prevVal)) {
        prodSel.value = prevVal;
      }
    }

    updateCampaignPreview();
  }

  function renderAnalytics() {
    renderPurgeBanner();
    renderRecentAdded();
    renderGrowthHub();
    const events = filterEventsByRange(state.events);
    let visits = 0;
    let clicks = 0;
    let views = 0;
    let searches = 0;

    const prodStats = new Map();
    const searchStats = new Map();
    const deviceStats = { iOS: 0, Android: 0, Desktop: 0 };
    const langStats = { ar: 0, en: 0 };
    const dayStats = new Map();

    events.forEach((ev) => {
      const d = ev.day || (ev.createdAt ? String(ev.createdAt).slice(0, 10) : "");
      if (d) {
        if (!dayStats.has(d)) dayStats.set(d, { visits: 0, clicks: 0 });
      }
      if (ev.device && deviceStats[ev.device] !== undefined) deviceStats[ev.device]++;
      if (ev.lang === "en") langStats.en++;
      else langStats.ar++;

      if (ev.type === "visit") {
        visits++;
        if (d) dayStats.get(d).visits++;
      } else if (ev.type === "amazon_click") {
        clicks++;
        if (d) dayStats.get(d).clicks++;
      } else if (ev.type === "product_view") {
        views++;
      } else if (ev.type === "search") {
        searches++;
        const q = String(ev.query || "").trim().toLowerCase();
        if (q) {
          const prev = searchStats.get(q) || { query: ev.query.trim(), count: 0, lastResults: 0 };
          prev.count++;
          prev.lastResults = typeof ev.resultsCount === "number" ? ev.resultsCount : prev.lastResults;
          searchStats.set(q, prev);
        }
      }

      if (ev.productId) {
        const prev = prodStats.get(ev.productId) || {
          id: ev.productId,
          title: ev.title || ev.productId,
          views: 0,
          clicks: 0,
          favorites: 0
        };
        if (ev.type === "product_view") prev.views++;
        if (ev.type === "amazon_click") prev.clicks++;
        if (ev.type === "favorite") prev.favorites++;
        prodStats.set(ev.productId, prev);
      }
    });

    const ctr = visits > 0 ? Math.round((clicks / visits) * 100) : clicks > 0 ? 100 : 0;

    document.getElementById("kpiVisits").textContent = visits.toLocaleString("en-US");
    document.getElementById("kpiClicks").textContent = clicks.toLocaleString("en-US");
    document.getElementById("kpiCtr").textContent = `${ctr}%`;
    document.getElementById("kpiViews").textContent = views.toLocaleString("en-US");
    document.getElementById("kpiSearchesHint").textContent =
      state.lang === "ar" ? `${searches} عملية بحث` : `${searches} searches`;

    // 14-day chart
    const chartEl = document.getElementById("activityChart");
    if (chartEl) {
      const days = [];
      for (let i = 13; i >= 0; i--) {
        const dt = new Date();
        dt.setDate(dt.getDate() - i);
        const key = getRiyadhDay(dt);
        const rec = dayStats.get(key) || { visits: 0, clicks: 0 };
        days.push({ key, label: key.slice(5), visits: rec.visits, clicks: rec.clicks });
      }
      const maxVal = Math.max(1, ...days.flatMap((d) => [d.visits, d.clicks]));
      chartEl.innerHTML = days
        .map((d) => {
          const vh = Math.max(d.visits ? 8 : 2, Math.round((d.visits / maxVal) * 100));
          const ch = Math.max(d.clicks ? 8 : 2, Math.round((d.clicks / maxVal) * 100));
          return `
            <div class="chart-col" title="${esc(d.key)}: ${d.visits} / ${d.clicks}">
              <div class="chart-bars">
                <div class="chart-bar chart-bar--visits" style="height:${vh}%;"></div>
                <div class="chart-bar chart-bar--clicks" style="height:${ch}%;"></div>
              </div>
              <span class="chart-day">${esc(d.label.slice(3))}</span>
            </div>
          `;
        })
        .join("");
    }

    // Top products
    const topProdEl = document.getElementById("topProductsList");
    if (topProdEl) {
      const ranked = Array.from(prodStats.values())
        .sort((a, b) => b.clicks * 3 + b.views - (a.clicks * 3 + a.views))
        .slice(0, 8);
      if (!ranked.length) {
        topProdEl.innerHTML = `<div class="admin-empty">${esc(t("noEvents"))}</div>`;
      } else {
        topProdEl.innerHTML = ranked
          .map((row) => {
            const p = state.products.find((item) => item.id === row.id);
            const title = p?.title?.[state.lang] || p?.title?.ar || row.title;
            const img = p?.image || FALLBACK_IMG;
            const itemCtr = row.views > 0 ? Math.round((row.clicks / row.views) * 100) : row.clicks ? 100 : 0;
            return `
              <div class="ranked-row">
                <img class="ranked-thumb" src="${esc(img)}" alt="" />
                <div class="ranked-info">
                  <div class="ranked-title">${esc(title)}</div>
                  <div class="ranked-meta">${state.lang === "ar" ? `مشاهدات: ${row.views} · نقرات أمازون: ${row.clicks} · مفضلة: ${row.favorites}` : `Views: ${row.views} · Clicks: ${row.clicks} · Favs: ${row.favorites}`}</div>
                </div>
                <span class="status-pill ${row.clicks > 0 ? "status-pill--accent" : "status-pill--muted"}">${itemCtr}% CTR</span>
              </div>
            `;
          })
          .join("");
      }
    }

    // Top searches
    const topSearchEl = document.getElementById("topSearchesList");
    if (topSearchEl) {
      const ranked = Array.from(searchStats.values()).sort((a, b) => b.count - a.count).slice(0, 10);
      if (!ranked.length) {
        topSearchEl.innerHTML = `<div class="admin-empty">${esc(t("noSearches"))}</div>`;
      } else {
        topSearchEl.innerHTML = ranked
          .map((s) => {
            const isGap = s.lastResults === 0;
            return `
              <div class="ranked-row">
                <div class="ranked-info">
                  <div class="ranked-title">${esc(s.query)}</div>
                  <div class="ranked-meta">${state.lang === "ar" ? `${s.count} مرات بحث` : `${s.count} searches`}</div>
                </div>
                <span class="status-pill ${isGap ? "status-pill--accent" : "status-pill--ok"}">${esc(isGap ? t("zeroResults") : t("foundResults")(s.lastResults))}</span>
                ${isGap ? `<button type="button" class="mini-btn mini-btn--accent" data-add-from-query="${esc(s.query)}">${esc(t("addOppProduct"))}</button>` : ""}
              </div>
            `;
          })
          .join("");
      }
    }

    // Devices & Languages
    const barsEl = document.getElementById("devicesLangBars");
    if (barsEl) {
      const totalEv = Math.max(1, events.length);
      const devRows = Object.entries(deviceStats)
        .map(([label, cnt]) => {
          const pct = Math.round((cnt / totalEv) * 100);
          return `
            <div class="bar-row">
              <div class="bar-label-row"><span>${esc(label)}</span><span>${pct}% (${cnt})</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div>
            </div>
          `;
        })
        .join("");

      const langRows = [
        [state.lang === "ar" ? "العربية" : "Arabic", langStats.ar],
        [state.lang === "ar" ? "الإنجليزية" : "English", langStats.en]
      ]
        .map(([label, cnt]) => {
          const pct = Math.round((cnt / totalEv) * 100);
          return `
            <div class="bar-row">
              <div class="bar-label-row"><span>${esc(label)}</span><span>${pct}% (${cnt})</span></div>
              <div class="bar-track"><div class="bar-fill bar-fill--ink" style="width:${pct}%;"></div></div>
            </div>
          `;
        })
        .join("");

      barsEl.innerHTML = `<div>${devRows}</div><div>${langRows}</div>`;
    }
  }

  function renderProducts() {
    const q = (document.getElementById("adminProdSearch")?.value || "").trim().toLowerCase();
    const cat = document.getElementById("adminProdCat")?.value || "all";
    const filter = document.getElementById("adminProdFilter")?.value || "all";
    const sortBy = document.getElementById("adminProdSort")?.value || "newest";
    const nowMs = Date.now();

    const list = state.products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (filter === "deals" && !p.deal) return false;
      if (filter === "expiringSoon") {
        if (!isDealProduct(p) || !p.expiresAt) return false;
        const left = Date.parse(p.expiresAt) - nowMs;
        if (!Number.isFinite(left) || left <= 0 || left > 72 * 3600000) return false;
      }
      if (filter === "featured" && !p.featured) return false;
      if (filter === "hidden" && !p.hidden) return false;
      if (q) {
        const hay = `${p.title?.ar || ""} ${p.title?.en || ""} ${p.asin || ""} ${p.id || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === "expiring") {
        const ea = a.expiresAt && Number.isFinite(Date.parse(a.expiresAt)) ? Date.parse(a.expiresAt) : Infinity;
        const eb = b.expiresAt && Number.isFinite(Date.parse(b.expiresAt)) ? Date.parse(b.expiresAt) : Infinity;
        return ea - eb;
      }
      if (sortBy === "priceAsc") return (Number(a.price) || 0) - (Number(b.price) || 0);
      if (sortBy === "priceDesc") return (Number(b.price) || 0) - (Number(a.price) || 0);
      return (Date.parse(b.addedAt || 0) || 0) - (Date.parse(a.addedAt || 0) || 0);
    });

    const el = document.getElementById("adminProductsList");
    if (!el) return;
    if (!list.length) {
      el.innerHTML = `<div class="admin-empty" style="grid-column:1/-1;">${esc(t("noMatchingProds"))}</div>`;
      return;
    }

    el.innerHTML = list
      .map((p) => {
        const catObj = CATEGORIES.find((c) => c.id === p.category);
        const disc =
          p.originalPrice && p.originalPrice > p.price
            ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
            : 0;
        const expiryInfo = describeDealExpiry(p, nowMs);
        const addedLabel = p.addedAt
          ? `${t("addedPrefix")}: ${formatRelativeTime(p.addedAt, nowMs)} (${formatDate(p.addedAt)})`
          : state.lang === "ar"
            ? `${t("addedPrefix")}: غير محدد`
            : `${t("addedPrefix")}: Unknown`;
        return `
          <article class="admin-prod-card ${p.hidden ? "is-hidden" : ""}">
            <div class="admin-prod-top">
              <img class="admin-prod-thumb" src="${esc(p.image || FALLBACK_IMG)}" alt="" />
              <div class="admin-prod-info">
                <h3 class="admin-prod-title">${esc(p.title?.[state.lang] || p.title?.ar || p.id)}</h3>
                <div class="admin-prod-meta">
                  <strong>${formatMoney(p.price)}</strong>
                  ${p.originalPrice ? `<span style="text-decoration:line-through;">${formatMoney(p.originalPrice)}</span>` : ""}
                  ${disc > 0 ? `<span class="status-pill status-pill--accent">-${disc}%</span>` : ""}
                  <span class="status-pill status-pill--muted">${esc(catObj?.[state.lang] || p.category)}</span>
                  <a class="aff-link-pill" href="${esc(adminAffiliateUrl(p.asin))}" target="_blank" rel="noopener noreferrer" dir="ltr">🔗 ${esc(p.asin)} · ${esc(String(state.config.affiliateTag || "souqmix-21").trim() || "souqmix-21")} ↗</a>
                  ${p.hidden ? `<span class="status-pill status-pill--muted">${esc(t("hide"))}</span>` : ""}
                </div>
                <div class="admin-prod-timestamps">
                  <span class="time-pill">🕒 ${esc(addedLabel)}</span>
                  ${expiryInfo ? `<span class="${expiryInfo.cls}">${esc(expiryInfo.text)}</span>` : ""}
                </div>
              </div>
            </div>
            <div class="admin-prod-actions">
              <button type="button" class="mini-btn" data-edit-prod="${esc(p.id)}">${esc(t("edit"))}</button>
              <button type="button" class="mini-btn" data-toggle-deal="${esc(p.id)}">${esc(t("toggleDeal"))}</button>
              <button type="button" class="mini-btn" data-toggle-hide="${esc(p.id)}">${esc(p.hidden ? t("show") : t("hide"))}</button>
              <button type="button" class="mini-btn mini-btn--danger" data-delete-prod="${esc(p.id)}">${esc(t("delete"))}</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSuggestions() {
    const el = document.getElementById("adminSuggestionsList");
    if (!el) return;
    if (!state.suggestions.length) {
      el.innerHTML = `<div class="admin-empty">${esc(t("noSuggestions"))}</div>`;
      return;
    }

    el.innerHTML = state.suggestions
      .map(
        (s) => `
        <article class="lead-card">
          <div class="lead-main">
            <div class="lead-title">${esc(s.productQuery)}</div>
            <div class="lead-meta">
              ${s.email ? `<span dir="ltr">${esc(s.email)}</span> · ` : ""}
              ${esc(formatDate(s.createdAt))} ·
              <span class="status-pill ${s.status === "added" || s.status === "reviewed" ? "status-pill--ok" : "status-pill--accent"}">${esc(s.status || "new")}</span>
            </div>
          </div>
          <div class="lead-actions">
            <button type="button" class="mini-btn mini-btn--accent" data-convert-sug="${esc(s.id)}">${esc(t("convertToProduct"))}</button>
            <button type="button" class="mini-btn" data-review-sug="${esc(s.id)}">${esc(t("markReviewed"))}</button>
            <button type="button" class="mini-btn mini-btn--danger" data-delete-sug="${esc(s.id)}">${esc(t("delete"))}</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSubscribers() {
    const sub = document.getElementById("subscribersCountSub");
    if (sub) {
      sub.textContent =
        state.lang === "ar"
          ? `إجمالي المشتركين: ${state.subscribers.length}`
          : `Total subscribers: ${state.subscribers.length}`;
    }

    const el = document.getElementById("adminSubscribersList");
    if (!el) return;
    if (!state.subscribers.length) {
      el.innerHTML = `<div class="admin-empty">${esc(t("noSubscribers"))}</div>`;
      return;
    }

    el.innerHTML = state.subscribers
      .map(
        (s) => `
        <article class="lead-card">
          <div class="lead-main">
            <div class="lead-title" dir="ltr">${esc(s.email)}</div>
            <div class="lead-meta">${esc(s.lang === "en" ? "EN" : "AR")} · ${esc(formatDate(s.createdAt))}</div>
          </div>
          <div class="lead-actions">
            <button type="button" class="mini-btn mini-btn--danger" data-delete-sub="${esc(s.id)}">${esc(t("delete"))}</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSettings() {
    document.getElementById("cfgAffiliateTag").value = state.config.affiliateTag || "souqmix-21";
    document.getElementById("cfgContactEmail").value = state.config.contactEmail || "";
    const autoDelEl = document.getElementById("cfgAutoDeleteExpired");
    if (autoDelEl) autoDelEl.checked = state.config.autoDeleteExpiredDeals !== false;
    const defDaysEl = document.getElementById("cfgDefaultDealDays");
    if (defDaysEl) defDaysEl.value = String(Number(state.config.defaultDealDays) || 7);
    document.getElementById("cfgAnnouncementEnabled").checked = Boolean(state.config.announcementEnabled);
    document.getElementById("cfgAnnouncementAr").value = state.config.announcementText?.ar || "";
    document.getElementById("cfgAnnouncementEn").value = state.config.announcementText?.en || "";
    renderAffiliateAudit();
    updateModeBanner();
  }

  function renderAll() {
    updateNavBadges();
    renderAnalytics();
    renderProducts();
    renderSuggestions();
    renderSubscribers();
    renderSettings();
  }

  function computeExpiresAtFromEditor(isDeal, existing = null) {
    if (!isDeal) return null;
    const preset = document.getElementById("editExpiryPreset")?.value || "default";
    if (preset === "never") return null;
    if (preset === "keep") return existing?.expiresAt ?? null;
    if (preset === "custom") {
      const raw = document.getElementById("editExpiresAtInput")?.value || "";
      if (!raw) return null;
      const d = new Date(raw);
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    const presetDays = {
      default: Number(state.config.defaultDealDays) || 7,
      "1d": 1,
      "3d": 3,
      "7d": 7,
      "14d": 14,
      "30d": 30
    };
    const days = presetDays[preset] || Number(state.config.defaultDealDays) || 7;
    return new Date(Date.now() + days * 86400000).toISOString();
  }

  function updateDealExpiryPreview() {
    const box = document.getElementById("dealExpiryBox");
    const customWrap = document.getElementById("customExpiryWrap");
    const preview = document.getElementById("dealExpiryPreview");
    const preset = document.getElementById("editExpiryPreset")?.value || "default";
    const price = Number(document.getElementById("editPrice")?.value || 0);
    const oldPrice = Number(document.getElementById("editOriginalPrice")?.value || 0);
    const disc = oldPrice > price && price > 0 ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
    const isDeal = Boolean(document.getElementById("editDeal")?.checked) || disc >= 10;

    if (box) box.hidden = !isDeal;
    if (customWrap) customWrap.hidden = preset !== "custom";
    if (!preview) return;
    if (!isDeal) {
      preview.textContent = "";
      return;
    }

    const originalId = document.getElementById("editProdOriginalId")?.value || "";
    const existing = originalId ? state.products.find((p) => p.id === originalId) : null;
    const computed = computeExpiresAtFromEditor(isDeal, existing);
    if (!computed) {
      preview.textContent =
        state.lang === "ar"
          ? "♾️ لن يُحذف هذا العرض تلقائياً (دائم حتى توقفه يدوياً)."
          : "♾️ This deal will remain active until manually removed.";
    } else {
      preview.textContent =
        state.lang === "ar"
          ? `📅 موعد الانتهاء والحذف التلقائي: ${formatDate(computed)} (بتوقيت السعودية)`
          : `📅 Auto-expiry date: ${formatDate(computed)} (KSA time)`;
    }
  }

  /* --------------------------------------------------------------------------
     Product Editor Modal Sheet
     -------------------------------------------------------------------------- */
  function openEditor(product = null, prefillQuery = "", suggestionId = null) {
    state.pendingSuggestionId = suggestionId;
    document.getElementById("editorTitle").textContent = product ? t("editorEditTitle") : t("editorAddTitle");
    document.getElementById("editProdOriginalId").value = product ? product.id : "";

    const amzVal = product ? product.asin : prefillQuery;
    document.getElementById("editAmazonInput").value = amzVal || "";
    document.getElementById("editTitleAr").value = product?.title?.ar || (!extractAsin(prefillQuery) ? prefillQuery : "");
    document.getElementById("editTitleEn").value = product?.title?.en || "";
    document.getElementById("editCategory").value = product?.category || "tech";
    document.getElementById("editPrice").value = product?.price ?? "";
    document.getElementById("editOriginalPrice").value = product?.originalPrice || "";
    document.getElementById("editRating").value = product?.rating ?? 4.5;
    document.getElementById("editReviews").value = product?.reviews ?? 100;
    document.getElementById("editProdId").value = product?.id || "";
    document.getElementById("editImageUrl").value = product?.image || "";
    document.getElementById("editImagePreview").src = product?.image || FALLBACK_IMG;
    document.getElementById("editDescAr").value = product?.description?.ar || "";
    document.getElementById("editDescEn").value = product?.description?.en || "";
    document.getElementById("editHighlightsAr").value = (product?.highlights?.ar || []).join("\n");
    document.getElementById("editDeal").checked = Boolean(product?.deal);
    document.getElementById("editFeatured").checked = product ? Boolean(product.featured) : true;
    document.getElementById("editHidden").checked = Boolean(product?.hidden);
    document.getElementById("editorMsg").textContent = "";

    const presetSel = document.getElementById("editExpiryPreset");
    const customInput = document.getElementById("editExpiresAtInput");
    if (presetSel) {
      if (product && isDealProduct(product)) {
        presetSel.value = product.expiresAt ? "keep" : "never";
      } else {
        presetSel.value = "default";
      }
    }
    if (customInput) {
      customInput.value = toLocalDatetimeInputValue(
        product?.expiresAt || new Date(Date.now() + (Number(state.config.defaultDealDays) || 7) * 86400000).toISOString()
      );
    }

    updateAsinPreview();
    updateDealExpiryPreview();

    const sheet = document.getElementById("productEditorSheet");
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeEditor() {
    const sheet = document.getElementById("productEditorSheet");
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.pendingSuggestionId = null;
  }

  function updateAsinPreview() {
    const raw = document.getElementById("editAmazonInput").value;
    const asin = extractAsin(raw);
    const preview = document.getElementById("asinMetaPreview");
    if (!preview) return;
    if (asin) {
      const tag = state.config.affiliateTag || "souqmix-21";
      const url = `https://www.amazon.sa/-/ar/dp/${asin}?tag=${encodeURIComponent(tag)}`;
      preview.innerHTML = `ASIN: <strong dir="ltr">${esc(asin)}</strong> · <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent);text-decoration:underline;">${state.lang === "ar" ? "معاينة الرابط" : "Test link"} ↗</a>`;
      if (!document.getElementById("editProdId").value && !document.getElementById("editProdOriginalId").value) {
        const titleHint = document.getElementById("editTitleEn").value || document.getElementById("editTitleAr").value;
        document.getElementById("editProdId").value = slugify(titleHint, asin);
      }
    } else {
      preview.textContent = raw.trim()
        ? state.lang === "ar"
          ? "أدخل رابط منتج Amazon.sa صحيح أو رمز ASIN مكوّن من 10 أحرف وأرقام."
          : "Enter a valid Amazon.sa URL or 10-character ASIN."
        : "";
    }
  }

  async function saveProductFromEditor(e) {
    e.preventDefault();
    const msgEl = document.getElementById("editorMsg");
    const asin = extractAsin(document.getElementById("editAmazonInput").value);
    const titleAr = document.getElementById("editTitleAr").value.trim();
    const titleEn = document.getElementById("editTitleEn").value.trim() || titleAr;
    const price = Number(document.getElementById("editPrice").value);
    const oldPriceRaw = Number(document.getElementById("editOriginalPrice").value || 0);
    const originalPrice = oldPriceRaw > price ? oldPriceRaw : null;

    if (!asin) {
      msgEl.classList.add("is-error");
      msgEl.textContent = state.lang === "ar" ? "رمز ASIN غير صالح." : "Invalid ASIN.";
      return;
    }
    if (!titleAr || !Number.isFinite(price) || price <= 0) {
      msgEl.classList.add("is-error");
      msgEl.textContent = state.lang === "ar" ? "أدخل اسم المنتج والسعر." : "Enter title and valid price.";
      return;
    }

    const originalId = document.getElementById("editProdOriginalId").value;
    const id = (document.getElementById("editProdId").value.trim() || slugify(titleEn, asin)).replace(/[^a-zA-Z0-9_-]/g, "-");
    const disc = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
    const isDeal = document.getElementById("editDeal").checked || disc >= 10;

    const highlightsAr = document
      .getElementById("editHighlightsAr")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = originalId ? state.products.find((p) => p.id === originalId) : null;
    const addedAt = existing?.addedAt || new Date().toISOString();
    const expiresAt = computeExpiresAtFromEditor(isDeal, existing);
    if (isDeal && expiresAt && state.config.autoDeleteExpiredDeals !== false && Date.parse(expiresAt) <= Date.now()) {
      msgEl.classList.add("is-error");
      msgEl.textContent =
        state.lang === "ar"
          ? "اختر تاريخ انتهاء في المستقبل (الوقت المختار انتهى بالفعل)."
          : "Choose a future expiry date/time.";
      return;
    }

    const productObj = {
      id,
      asin,
      category: document.getElementById("editCategory").value || "tech",
      featured: document.getElementById("editFeatured").checked,
      deal: isDeal,
      hidden: document.getElementById("editHidden").checked,
      price,
      originalPrice,
      rating: Math.min(5, Math.max(1, Number(document.getElementById("editRating").value) || 4.5)),
      reviews: Math.max(0, Math.round(Number(document.getElementById("editReviews").value) || 0)),
      badge:
        disc > 0
          ? { ar: `خصم ${disc}%`, en: `${disc}% off`, tone: "accent" }
          : existing?.badge || { ar: "اختيار جديد", en: "New pick", tone: "success" },
      title: { ar: titleAr, en: titleEn },
      description: {
        ar: document.getElementById("editDescAr").value.trim() || titleAr,
        en: document.getElementById("editDescEn").value.trim() || titleEn
      },
      highlights: {
        ar: highlightsAr.length ? highlightsAr : [titleAr],
        en: existing?.highlights?.en?.length ? existing.highlights.en : [titleEn]
      },
      image: document.getElementById("editImageUrl").value.trim() || FALLBACK_IMG,
      addedAt,
      expiresAt
    };

    if (originalId) {
      const idx = state.products.findIndex((p) => p.id === originalId);
      if (idx !== -1) state.products[idx] = productObj;
      else state.products.unshift(productObj);
    } else {
      state.products.unshift(productObj);
    }

    const ok = await persistCatalog(true);
    if (ok) {
      if (state.pendingSuggestionId) {
        await updateSuggestionStatus(state.pendingSuggestionId, "added");
      }
      closeEditor();
      renderAll();
    }
  }

  /* --------------------------------------------------------------------------
     Lead Mutations (Suggestions & Subscribers)
     -------------------------------------------------------------------------- */
  async function updateSuggestionStatus(id, status) {
    const sug = state.suggestions.find((s) => s.id === id);
    if (!sug) return;
    sug.status = status;

    if (state.mode === "firebase" && state.firebaseCtx) {
      try {
        const { db, fsMod } = state.firebaseCtx;
        await fsMod.updateDoc(fsMod.doc(db, "suggestions", id), { status });
      } catch (err) {
        toast(translateFirebaseError(err));
      }
    } else if (state.mode === "local-api") {
      await fetch("api/admin/suggestions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      }).catch(() => {});
    } else {
      writeJson(KEYS.offlineSuggest, state.suggestions);
    }
    renderSuggestions();
    updateNavBadges();
  }

  async function deleteSuggestion(id) {
    state.suggestions = state.suggestions.filter((s) => s.id !== id);
    if (state.mode === "firebase" && state.firebaseCtx) {
      try {
        const { db, fsMod } = state.firebaseCtx;
        await fsMod.deleteDoc(fsMod.doc(db, "suggestions", id));
      } catch (err) {
        toast(translateFirebaseError(err));
      }
    } else if (state.mode === "local-api") {
      await fetch("api/admin/item", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "suggestions", id })
      }).catch(() => {});
    } else {
      writeJson(KEYS.offlineSuggest, state.suggestions);
    }
    toast(t("toastDeleted"));
    renderSuggestions();
    updateNavBadges();
  }

  async function deleteSubscriber(id) {
    state.subscribers = state.subscribers.filter((s) => s.id !== id);
    if (state.mode === "firebase" && state.firebaseCtx) {
      try {
        const { db, fsMod } = state.firebaseCtx;
        await fsMod.deleteDoc(fsMod.doc(db, "subscribers", id));
      } catch (err) {
        toast(translateFirebaseError(err));
      }
    } else if (state.mode === "local-api") {
      await fetch("api/admin/item", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "subscribers", id })
      }).catch(() => {});
    } else {
      writeJson(KEYS.offlineNews, state.subscribers);
    }
    toast(t("toastDeleted"));
    renderSubscribers();
    updateNavBadges();
  }

  function exportSubscribersCsv() {
    const rows = [["email", "lang", "createdAt"]];
    state.subscribers.forEach((s) => {
      rows.push([
        `"${String(s.email || "").replaceAll('"', '""')}"`,
        `"${String(s.lang || "ar")}"`,
        `"${String(s.createdAt || "")}"`
      ]);
    });
    const csv = "\uFEFF" + rows.map((r) => r.join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "souqmix-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCatalogBackup() {
    const data = {
      config: state.config,
      products: state.products,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "souqmix-catalog-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  /* --------------------------------------------------------------------------
     Preview Mode Entry Helper
     -------------------------------------------------------------------------- */
  async function enterPreviewMode() {
    if (isNodeApiEligible()) {
      try {
        const res = await fetch("api/admin/overview", { cache: "no-cache" });
        if (res.ok) {
          state.mode = "local-api";
          showWorkspace();
          await loadAllData();
          return;
        }
      } catch {
        // Fall back to browser preview
      }
    }
    state.mode = "browser-preview";
    showWorkspace();
    await loadAllData();
  }

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */
  function bindEvents() {
    document.getElementById("adminThemeBtn")?.addEventListener("click", () => {
      state.theme = state.theme === "light" ? "dark" : "light";
      writeJson(KEYS.theme, state.theme);
      applyTheme();
    });

    document.getElementById("adminLangBtn")?.addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      writeJson(KEYS.lang, state.lang);
      applyLocale();
      renderAll();
    });

    document.getElementById("adminLogoutBtn")?.addEventListener("click", async () => {
      if (state.mode === "firebase" && state.firebaseCtx) {
        await state.firebaseCtx.authMod.signOut(state.firebaseCtx.auth);
        showAuthGate();
      } else {
        showSetupGate();
      }
    });

    // Global click delegation
    document.addEventListener("click", async (e) => {
      const tabBtn = e.target.closest("[data-admin-tab]");
      if (tabBtn) {
        switchAdminTab(tabBtn.getAttribute("data-admin-tab"));
        return;
      }

      const rangeBtn = e.target.closest("[data-range]");
      if (rangeBtn) {
        state.rangeDays = rangeBtn.getAttribute("data-range");
        document.querySelectorAll("[data-range]").forEach((b) => b.classList.toggle("is-active", b === rangeBtn));
        renderAnalytics();
        return;
      }

      const editBtn = e.target.closest("[data-edit-prod]");
      if (editBtn) {
        const prod = state.products.find((p) => p.id === editBtn.getAttribute("data-edit-prod"));
        if (prod) openEditor(prod);
        return;
      }

      if (e.target.closest("#dismissPurgeLogBtn")) {
        localStorage.removeItem(KEYS.purgeLog);
        delete state.config.lastPurgeSummary;
        renderPurgeBanner();
        await persistCatalog(false);
        return;
      }

      const dealBtn = e.target.closest("[data-toggle-deal]");
      if (dealBtn) {
        const prod = state.products.find((p) => p.id === dealBtn.getAttribute("data-toggle-deal"));
        if (prod) {
          prod.deal = !prod.deal;
          if (prod.deal && !prod.expiresAt) {
            prod.expiresAt = new Date(Date.now() + (Number(state.config.defaultDealDays) || 7) * 86400000).toISOString();
          } else if (!prod.deal) {
            prod.expiresAt = null;
          }
          await persistCatalog(true);
          renderAll();
        }
        return;
      }

      const hideBtn = e.target.closest("[data-toggle-hide]");
      if (hideBtn) {
        const prod = state.products.find((p) => p.id === hideBtn.getAttribute("data-toggle-hide"));
        if (prod) {
          prod.hidden = !prod.hidden;
          await persistCatalog(true);
          renderProducts();
        }
        return;
      }

      const delBtn = e.target.closest("[data-delete-prod]");
      if (delBtn) {
        const id = delBtn.getAttribute("data-delete-prod");
        state.products = state.products.filter((p) => p.id !== id);
        if (id) {
          state.config.deletedIds = Array.from(
            new Set([...(Array.isArray(state.config.deletedIds) ? state.config.deletedIds : []), id])
          ).slice(-200);
        }
        await persistCatalog(false);
        toast(t("toastDeleted"));
        renderProducts();
        updateNavBadges();
        return;
      }

      const addFromQ = e.target.closest("[data-add-from-query]");
      if (addFromQ) {
        openEditor(null, addFromQ.getAttribute("data-add-from-query"));
        return;
      }

      const convSug = e.target.closest("[data-convert-sug]");
      if (convSug) {
        const sug = state.suggestions.find((s) => s.id === convSug.getAttribute("data-convert-sug"));
        if (sug) openEditor(null, sug.productQuery, sug.id);
        return;
      }

      const revSug = e.target.closest("[data-review-sug]");
      if (revSug) {
        await updateSuggestionStatus(revSug.getAttribute("data-review-sug"), "reviewed");
        return;
      }

      const delSug = e.target.closest("[data-delete-sug]");
      if (delSug) {
        await deleteSuggestion(delSug.getAttribute("data-delete-sug"));
        return;
      }

      const delSub = e.target.closest("[data-delete-sub]");
      if (delSub) {
        await deleteSubscriber(delSub.getAttribute("data-delete-sub"));
        return;
      }

      if (e.target.closest("[data-close-editor]")) {
        closeEditor();
      }
    });

    // Setup Gate Controls
    document.getElementById("setupAdminEmail")?.addEventListener("input", updateRulesPreview);
    document.getElementById("copyRulesBtn")?.addEventListener("click", () => {
      copyText(document.getElementById("firestoreRulesPreview").textContent);
    });

    document.getElementById("saveFirebaseConfigBtn")?.addEventListener("click", async () => {
      const msgEl = document.getElementById("setupMsg");
      const raw = document.getElementById("firebaseConfigInput").value;
      const adminEmail = document.getElementById("setupAdminEmail").value.trim() || "mohammad776@gmail.com";
      const parsed = window.parseSouqmixFirebaseInput?.(raw);

      if (!parsed) {
        msgEl.classList.add("is-error");
        msgEl.textContent =
          state.lang === "ar"
            ? "تعذّر قراءة الكود — تأكد من لصق firebaseConfig كامل يحتوي على apiKey و projectId."
            : "Could not parse config. Make sure apiKey and projectId are included.";
        return;
      }

      parsed.adminEmail = adminEmail;
      window.saveSouqmixFirebaseConfigOverride(parsed);
      msgEl.classList.remove("is-error");
      msgEl.textContent =
        state.lang === "ar"
          ? `تم حفظ إعدادات مشروع ${parsed.projectId} بنجاح!`
          : `Saved Firebase project ${parsed.projectId}!`;

      const copyBtn = document.getElementById("copyConfigSnippetBtn");
      if (copyBtn) {
        copyBtn.hidden = false;
        copyBtn.onclick = () => copyText(JSON.stringify(parsed, null, 2));
      }

      try {
        await initFirebaseSdk();
        state.mode = "firebase";
        showAuthGate();
      } catch (err) {
        msgEl.classList.add("is-error");
        msgEl.textContent = translateFirebaseError(err);
      }
    });

    document.getElementById("enterPreviewBtn")?.addEventListener("click", enterPreviewMode);

    // Auth Gate Controls
    document.getElementById("togglePasswordBtn")?.addEventListener("click", () => {
      const inp = document.getElementById("authPassword");
      const isHidden = inp.type === "password";
      inp.type = isHidden ? "text" : "password";
      document.getElementById("eyeShowIcon")?.toggleAttribute("hidden", isHidden);
      document.getElementById("eyeHideIcon")?.toggleAttribute("hidden", !isHidden);
    });

    document.getElementById("toggleAuthModeBtn")?.addEventListener("click", () => {
      state.authMode = state.authMode === "login" ? "register" : "login";
      document.getElementById("authMsg").textContent = "";
      updateAuthTexts();
    });

    document.getElementById("reconfigureFirebaseBtn")?.addEventListener("click", showSetupGate);
    document.getElementById("authEnterPreviewBtn")?.addEventListener("click", enterPreviewMode);
    document.getElementById("authCopyRulesBtn")?.addEventListener("click", () => {
      const email = window.getSouqmixFirebaseConfig?.()?.adminEmail || "mohammad776@gmail.com";
      copyText(window.buildSouqmixFirestoreRules(email));
    });

    document.getElementById("resetPasswordBtn")?.addEventListener("click", async () => {
      const msgEl = document.getElementById("authMsg");
      const email = document.getElementById("authEmail").value.trim();
      if (!email) {
        msgEl.classList.add("is-error");
        msgEl.textContent = state.lang === "ar" ? "أدخل بريدك الإلكتروني أولاً." : "Enter your email first.";
        return;
      }
      try {
        await state.firebaseCtx.authMod.sendPasswordResetEmail(state.firebaseCtx.auth, email);
        msgEl.classList.remove("is-error");
        msgEl.textContent =
          state.lang === "ar" ? "تم إرسال رابط استعادة كلمة المرور إلى بريدك." : "Password reset email sent.";
      } catch (err) {
        msgEl.classList.add("is-error");
        msgEl.textContent = translateFirebaseError(err);
      }
    });

    document.getElementById("authForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msgEl = document.getElementById("authMsg");
      const email = document.getElementById("authEmail").value.trim();
      const password = document.getElementById("authPassword").value;
      const submitBtn = document.getElementById("authSubmitBtn");

      if (!email || password.length < 6) {
        msgEl.classList.add("is-error");
        msgEl.textContent =
          state.lang === "ar" ? "أدخل بريداً صحيحاً وكلمة مرور من 6 أحرف على الأقل." : "Enter valid email and 6+ char password.";
        return;
      }

      submitBtn.disabled = true;
      msgEl.textContent = "";
      try {
        const ctx = state.firebaseCtx || (await initFirebaseSdk());
        const cred =
          state.authMode === "register"
            ? await ctx.authMod.createUserWithEmailAndPassword(ctx.auth, email, password)
            : await ctx.authMod.signInWithEmailAndPassword(ctx.auth, email, password);
        ctx.user = cred.user;
        state.mode = "firebase";
        showWorkspace();
        await loadAllData();
      } catch (err) {
        msgEl.classList.add("is-error");
        msgEl.textContent = translateFirebaseError(err);
      } finally {
        submitBtn.disabled = false;
      }
    });

    // Workspace Controls
    document.getElementById("refreshAnalyticsBtn")?.addEventListener("click", () => {
      fetchHealthStatus();
      loadAllData();
    });
    document.getElementById("campaignModeSelect")?.addEventListener("change", updateCampaignPreview);
    document.getElementById("campaignProductSelect")?.addEventListener("change", updateCampaignPreview);
    document.getElementById("campaignCopyBtn")?.addEventListener("click", () => {
      const txt = document.getElementById("campaignPostPreview")?.value || "";
      if (txt) copyText(txt);
    });
    document.getElementById("syncCatalogNowBtn")?.addEventListener("click", () => persistCatalog(true));
    document.getElementById("addProductBtn")?.addEventListener("click", () => openEditor(null));
    document.getElementById("recentQuickAddBtn")?.addEventListener("click", () => openEditor(null));
    document.getElementById("adminProdSearch")?.addEventListener("input", renderProducts);
    document.getElementById("adminProdCat")?.addEventListener("change", renderProducts);
    document.getElementById("adminProdFilter")?.addEventListener("change", renderProducts);
    document.getElementById("adminProdSort")?.addEventListener("change", renderProducts);

    document.getElementById("extractAsinBtn")?.addEventListener("click", updateAsinPreview);
    document.getElementById("editAmazonInput")?.addEventListener("input", updateAsinPreview);
    document.getElementById("editImageUrl")?.addEventListener("input", (e) => {
      const url = e.target.value.trim();
      document.getElementById("editImagePreview").src = url || FALLBACK_IMG;
    });
    document.getElementById("editDeal")?.addEventListener("change", updateDealExpiryPreview);
    document.getElementById("editPrice")?.addEventListener("input", updateDealExpiryPreview);
    document.getElementById("editOriginalPrice")?.addEventListener("input", updateDealExpiryPreview);
    document.getElementById("editExpiryPreset")?.addEventListener("change", updateDealExpiryPreview);
    document.getElementById("editExpiresAtInput")?.addEventListener("input", updateDealExpiryPreview);
    document.getElementById("productEditorForm")?.addEventListener("submit", saveProductFromEditor);

    document.getElementById("copyEmailsBtn")?.addEventListener("click", () => {
      const emails = state.subscribers.map((s) => s.email).filter(Boolean).join(", ");
      if (emails) copyText(emails);
    });
    document.getElementById("exportCsvBtn")?.addEventListener("click", exportSubscribersCsv);

    // Settings Form
    document.getElementById("storeSettingsForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      state.config.affiliateTag = document.getElementById("cfgAffiliateTag").value.trim() || "souqmix-21";
      state.config.contactEmail = document.getElementById("cfgContactEmail").value.trim();
      state.config.autoDeleteExpiredDeals = Boolean(document.getElementById("cfgAutoDeleteExpired")?.checked);
      const rawDays = Math.round(Number(document.getElementById("cfgDefaultDealDays")?.value) || 7);
      state.config.defaultDealDays = Math.min(365, Math.max(1, rawDays));
      state.config.announcementEnabled = document.getElementById("cfgAnnouncementEnabled").checked;
      state.config.announcementText = {
        ar: document.getElementById("cfgAnnouncementAr").value.trim(),
        en: document.getElementById("cfgAnnouncementEn").value.trim()
      };
      await purgeExpiredDeals(false);
      const ok = await persistCatalog(true);
      const msgEl = document.getElementById("settingsMsg");
      if (ok && msgEl) {
        msgEl.classList.remove("is-error");
        msgEl.textContent = t("toastSynced");
      }
      renderAll();
    });

    document.getElementById("settingsCopyRulesBtn")?.addEventListener("click", () => {
      const email = window.getSouqmixFirebaseConfig?.()?.adminEmail || "mohammad776@gmail.com";
      copyText(window.buildSouqmixFirestoreRules(email));
    });
    document.getElementById("settingsDownloadBackupBtn")?.addEventListener("click", exportCatalogBackup);
    document.getElementById("settingsOpenSetupBtn")?.addEventListener("click", showSetupGate);
    document.getElementById("settingsResetPreviewBtn")?.addEventListener("click", () => {
      localStorage.removeItem(KEYS.catalogCache);
      localStorage.removeItem(KEYS.localEvents);
      localStorage.removeItem(KEYS.purgeLog);
      window.clearSouqmixFirebaseConfigOverride?.();
      state.config = clone(BASE_DATA.config);
      state.products = normalizeLoadedProducts(clone(BASE_DATA.products), null);
      state.events = [];
      renderAll();
      toast(t("toastDeleted"));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeEditor();
    });
  }

  async function init() {
    applyLocale();
    bindEvents();
    fetchHealthStatus();

    setInterval(async () => {
      const ws = document.getElementById("adminWorkspace");
      if (ws && !ws.hidden) {
        const purged = await purgeExpiredDeals(true);
        if (!purged) {
          renderRecentAdded();
          renderProducts();
        }
      }
    }, 60000);

    if (window.isSouqmixFirebaseConfigured?.()) {
      try {
        const ctx = await initFirebaseSdk();
        state.mode = "firebase";
        ctx.authMod.onAuthStateChanged(ctx.auth, async (user) => {
          ctx.user = user;
          if (user) {
            showWorkspace();
            await loadAllData();
          } else {
            showAuthGate();
          }
        });
        return;
      } catch (err) {
        console.warn("Firebase failed, showing setup:", err);
      }
    }

    showSetupGate();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
