/* ==========================================================================
   Souq Mix App (تطبيق سوق ميكس) — Firebase Configuration & Helper Parser
   Fill in SOUQMIX_FIREBASE_CONFIG permanently once created in Firebase Console,
   or paste the snippet directly inside admin.html on your device.
   ========================================================================== */

(function () {
  "use strict";

  const OVERRIDE_KEY = "smx_firebase_config_override";

  const FIELDS = [
    "apiKey",
    "authDomain",
    "projectId",
    "storageBucket",
    "messagingSenderId",
    "appId",
    "measurementId",
    "adminEmail"
  ];

  window.SOUQMIX_FIREBASE_CONFIG = {
    apiKey: "AIzaSyAxU0Hz8N51HIKCspS1Sxa-OQ0DWlOcOj0",
    authDomain: "souqmix-21.firebaseapp.com",
    projectId: "souqmix-21",
    storageBucket: "souqmix-21.firebasestorage.app",
    messagingSenderId: "829485163989",
    appId: "1:829485163989:web:072e2087848f85d46a495c",
    measurementId: "G-D28X5G0Q81",
    adminEmail: "mohammad776@gmail.com"
  };

  function sanitizeConfig(obj) {
    if (!obj || typeof obj !== "object") return null;
    const out = {};
    FIELDS.forEach((key) => {
      out[key] = typeof obj[key] === "string" ? obj[key].trim() : "";
    });
    if (!out.adminEmail) {
      out.adminEmail = window.SOUQMIX_FIREBASE_CONFIG.adminEmail || "mohammad776@gmail.com";
    }
    return out;
  }

  /**
   * Parses either a JSON object or the raw JS snippet copied from Firebase Console:
   *   const firebaseConfig = { apiKey: "...", authDomain: "...", ... };
   */
  window.parseSouqmixFirebaseInput = function parseSouqmixFirebaseInput(rawText) {
    const text = String(rawText || "").trim();
    if (!text) return null;

    // 1. Try direct JSON parse
    try {
      const parsed = JSON.parse(text);
      const clean = sanitizeConfig(parsed);
      if (clean && clean.apiKey && clean.projectId) return clean;
    } catch {
      // Fall through to JS object literal extraction
    }

    // 2. Extract fields via safe regex (no eval / new Function)
    const extracted = {};
    FIELDS.forEach((key) => {
      const re = new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']*)["']`);
      const m = text.match(re);
      if (m && m[1]) extracted[key] = m[1].trim();
    });

    if (extracted.apiKey && extracted.projectId) {
      if (!extracted.authDomain) {
        extracted.authDomain = `${extracted.projectId}.firebaseapp.com`;
      }
      return sanitizeConfig(extracted);
    }

    return null;
  };

  window.getSouqmixFirebaseConfig = function getSouqmixFirebaseConfig() {
    const baked = sanitizeConfig(window.SOUQMIX_FIREBASE_CONFIG);
    if (baked && baked.apiKey && baked.projectId) {
      return baked;
    }
    try {
      const raw = localStorage.getItem(OVERRIDE_KEY);
      if (raw) {
        const parsed = sanitizeConfig(JSON.parse(raw));
        if (parsed && parsed.apiKey && parsed.projectId) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return baked || sanitizeConfig({});
  };

  window.saveSouqmixFirebaseConfigOverride = function saveSouqmixFirebaseConfigOverride(cfg) {
    const clean = sanitizeConfig(cfg);
    if (!clean || !clean.apiKey || !clean.projectId) return false;
    try {
      localStorage.setItem(OVERRIDE_KEY, JSON.stringify(clean));
      return true;
    } catch {
      return false;
    }
  };

  window.clearSouqmixFirebaseConfigOverride = function clearSouqmixFirebaseConfigOverride() {
    try {
      localStorage.removeItem(OVERRIDE_KEY);
    } catch {
      // Ignore
    }
  };

  window.isSouqmixFirebaseConfigured = function isSouqmixFirebaseConfigured() {
    const cfg = window.getSouqmixFirebaseConfig();
    return Boolean(cfg && cfg.projectId && cfg.apiKey);
  };

  window.buildSouqmixFirestoreRules = function buildSouqmixFirestoreRules(adminEmail) {
    const safeEmail = String(adminEmail || "mohammad776@gmail.com")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9@._+\-]/g, "");
    return `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null
        && request.auth.token.email == '${safeEmail}';
    }

    // الكتالوج وإعدادات التطبيق: قراءة للجميع، وتعديل للأدمن فقط
    match /souqmix/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    // أحداث التحليلات: تسجيل من الزوار، وقراءة/حذف للأدمن فقط
    match /analytics_events/{eventId} {
      allow create: if request.resource.data.type in [
        'visit', 'product_view', 'amazon_click', 'search',
        'favorite', 'compare', 'share', 'pwa_install'
      ] && request.resource.data.createdAt is string;
      allow read, update, delete: if isAdmin();
    }

    // المشتركون في نشرة العروض
    match /subscribers/{subId} {
      allow create: if request.resource.data.email is string
        && request.resource.data.email.size() > 4
        && request.resource.data.email.size() < 200;
      allow read, update, delete: if isAdmin();
    }

    // اقتراحات المنتجات من الزوار
    match /suggestions/{sugId} {
      allow create: if request.resource.data.productQuery is string
        && request.resource.data.productQuery.size() >= 2
        && request.resource.data.productQuery.size() <= 400;
      allow read, update, delete: if isAdmin();
    }
  }
}`;
  };
})();
