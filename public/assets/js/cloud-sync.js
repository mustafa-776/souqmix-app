/* ==========================================================================
   Souq Mix App (تطبيق سوق ميكس) — Storefront Cloud Sync & Analytics Bridge
   Connects seamlessly to Google Firebase (Firestore Lite) when configured,
   falls back gracefully to the local Node.js API (non-GitHub-Pages), or
   localStorage when running offline / in preview mode without blocking paint.
   ========================================================================== */

(function () {
  "use strict";

  const CACHE_KEY = "smx_cloud_catalog_cache";
  const LOCAL_EVENTS_KEY = "smx_local_demo_events";
  const SESSION_VISIT_KEY = "smx_visit_tracked";
  const FIREBASE_SDK = "10.14.1";

  let fbPromise = null;

  function isGitHubPages() {
    return window.location.hostname.toLowerCase().endsWith("github.io");
  }

  function isNodeApiEligible() {
    return window.location.protocol.startsWith("http") && !isGitHubPages();
  }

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
      // Ignore quota / privacy mode restrictions
    }
  }

  function detectDevice() {
    const ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
      return "iOS";
    }
    if (/Android/i.test(ua)) {
      return "Android";
    }
    return "Desktop";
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

  function getFirebaseLite() {
    if (fbPromise) return fbPromise;
    fbPromise = (async () => {
      const cfg = window.getSouqmixFirebaseConfig?.();
      if (!cfg || !cfg.apiKey || !cfg.projectId) return null;
      const appMod = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/firebase-app.js`);
      const fsMod = await import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK}/firebase-firestore-lite.js`);
      const existing = appMod.getApps().find((a) => a.name === "souqmix-storefront");
      const app = existing || appMod.initializeApp(cfg, "souqmix-storefront");
      const db = fsMod.getFirestore(app);
      return { db, fsMod };
    })().catch((err) => {
      fbPromise = null;
      console.warn("[SouqMix Cloud] Firebase init skipped:", err?.message || err);
      return null;
    });
    return fbPromise;
  }

  function currentCatalogVersion() {
    return window.SOUQMIX_APP_DATA?.config?.catalogVersion || window.SOUQMIX_APP_DATA?.config?.appVersion || "1.0.0";
  }

  function applyAndCacheCatalog(payload, source = "local") {
    if (!payload || !Array.isArray(payload.products) || payload.products.length === 0) return;
    writeJson(CACHE_KEY, {
      config: payload.config || {},
      products: payload.products,
      catalogVersion: payload.catalogVersion || payload.config?.catalogVersion || currentCatalogVersion(),
      source: payload.source || source,
      updatedAt: payload.updatedAt || new Date().toISOString()
    });
    if (typeof window.__souqmixApplyCloudCatalog === "function") {
      window.__souqmixApplyCloudCatalog(payload);
    }
  }

  // 1. Apply cached catalog synchronously on boot for 0ms repeat-visit paint
  function applyCachedCatalogImmediately() {
    const cached = readJson(CACHE_KEY, null);
    if (!cached || !Array.isArray(cached.products) || cached.products.length === 0) return;
    if (cached.source !== "firestore" && cached.catalogVersion !== currentCatalogVersion()) {
      try {
        localStorage.removeItem(CACHE_KEY);
      } catch {
        // Ignore storage errors
      }
      return;
    }
    if (typeof window.__souqmixApplyCloudCatalog === "function") {
      window.__souqmixApplyCloudCatalog(cached);
    }
  }

  // 2. Asynchronously fetch fresh catalog from Firestore or Node API
  async function syncCatalogFromRemote() {
    if (window.isSouqmixFirebaseConfigured?.()) {
      const fb = await getFirebaseLite();
      if (!fb) return;
      try {
        const ref = fb.fsMod.doc(fb.db, "souqmix", "catalog");
        const snap = await fb.fsMod.getDoc(ref);
        if (snap.exists()) {
          applyAndCacheCatalog(snap.data(), "firestore");
        }
      } catch (err) {
        console.warn("[SouqMix Cloud] Catalog fetch skipped:", err?.message || err);
      }
      return;
    }

    if (isNodeApiEligible()) {
      try {
        const res = await fetch("api/catalog", { cache: "no-cache" });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.customized && Array.isArray(data.products)) {
          applyAndCacheCatalog(data);
        }
      } catch {
        // Ignore offline/network errors gracefully
      }
    }
  }

  function recordLocalDemoEvent(ev) {
    const list = readJson(LOCAL_EVENTS_KEY, []);
    list.push(ev);
    if (list.length > 300) {
      list.splice(0, list.length - 300);
    }
    writeJson(LOCAL_EVENTS_KEY, list);
  }

  // 3. Visitor Analytics Tracker (non-blocking)
  window.__souqmixTrack = function trackEvent(type, payload = {}) {
    const allowed = new Set([
      "visit",
      "product_view",
      "amazon_click",
      "search",
      "favorite",
      "compare",
      "share",
      "pwa_install"
    ]);
    if (!allowed.has(type)) return;

    if (type === "visit") {
      try {
        if (sessionStorage.getItem(SESSION_VISIT_KEY) === "1") return;
        sessionStorage.setItem(SESSION_VISIT_KEY, "1");
      } catch {
        // Proceed if sessionStorage unavailable
      }
    }

    const now = new Date();
    const docData = {
      type,
      createdAt: now.toISOString(),
      day: getRiyadhDay(now),
      device: detectDevice(),
      lang: document.documentElement.lang === "en" ? "en" : "ar"
    };

    if (payload.productId) docData.productId = String(payload.productId).slice(0, 100);
    if (payload.asin) docData.asin = String(payload.asin).slice(0, 32);
    if (payload.title) docData.title = String(payload.title).slice(0, 180);
    if (payload.category) docData.category = String(payload.category).slice(0, 60);
    if (typeof payload.query === "string") docData.query = payload.query.trim().slice(0, 120);
    if (typeof payload.resultsCount === "number") docData.resultsCount = payload.resultsCount;
    if (payload.tab) docData.tab = String(payload.tab).slice(0, 40);

    if (typeof window.gtag === "function") {
      try {
        window.gtag("event", type, {
          product_id: docData.productId,
          asin: docData.asin,
          item_name: docData.title,
          item_category: docData.category,
          search_term: docData.query
        });
      } catch {
        // Ignore analytics forwarding errors
      }
    }

    if (window.isSouqmixFirebaseConfigured?.()) {
      getFirebaseLite().then((fb) => {
        if (!fb) return;
        fb.fsMod.addDoc(fb.fsMod.collection(fb.db, "analytics_events"), docData).catch(() => {});
      });
      return;
    }

    if (isNodeApiEligible()) {
      fetch("api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(docData),
        keepalive: true
      }).catch(() => {});
    }

    // Keep local demo preview history when Firebase isn't configured yet
    recordLocalDemoEvent(docData);
  };

  // 4. Cloud Submissions (newsletter & product suggestions)
  window.__souqmixSubmitLead = async function submitLead(kind, payload) {
    const now = new Date().toISOString();

    if (window.isSouqmixFirebaseConfigured?.()) {
      const fb = await getFirebaseLite();
      if (fb) {
        try {
          if (kind === "subscribe") {
            const email = String(payload.email || "").trim().toLowerCase();
            await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, "subscribers"), {
              email,
              lang: payload.lang === "en" ? "en" : "ar",
              createdAt: now
            });
            return { ok: true, mode: "firebase" };
          }
          if (kind === "suggest") {
            await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, "suggestions"), {
              productQuery: String(payload.productQuery || "").trim().slice(0, 400),
              email: String(payload.email || "").trim().toLowerCase().slice(0, 180),
              lang: payload.lang === "en" ? "en" : "ar",
              status: "new",
              createdAt: now
            });
            return { ok: true, mode: "firebase" };
          }
        } catch (err) {
          console.warn("[SouqMix Cloud] Lead submit failed:", err?.message || err);
        }
      }
    }

    if (isNodeApiEligible()) {
      const endpoint = kind === "subscribe" ? "api/subscribe" : "api/suggest";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        if (res.ok) return { ok: true, mode: "api" };
      } catch {
        // Fall through to offline mode
      }
    }

    return { ok: false, mode: "offline" };
  };

  // 5. Non-blocking Google Analytics 4 loader (uses measurementId from firebase-config.js)
  function initGoogleAnalytics() {
    if (!window.location.protocol.startsWith("http")) return;
    const cfg = window.getSouqmixFirebaseConfig?.();
    const mid = cfg && typeof cfg.measurementId === "string" ? cfg.measurementId.trim() : "";
    if (!mid) return;
    if (document.querySelector(`script[data-ga-id="${mid}"]`)) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", mid, { send_page_view: true });

    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(mid)}`;
    s.setAttribute("data-ga-id", mid);
    s.onerror = () => {};
    document.head.appendChild(s);
  }

  applyCachedCatalogImmediately();
  setTimeout(syncCatalogFromRemote, 40);
  setTimeout(initGoogleAnalytics, 150);
})();
