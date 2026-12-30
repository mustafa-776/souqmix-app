/* ==========================================================================
   Souq Mix App (تطبيق سوق ميكس) — Full Interactive PWA + WebView App Logic
   5-tab shell · AR/EN & RTL/LTR · Dark/Light · Compare · Saved bundle & share
   Product Detail Sheet · Offline Service Worker · Native Android Back Hook
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.SOUQMIX_APP_DATA;
  const CFG = DATA.config;
  const CATEGORIES = DATA.categories;
  const PRODUCTS = DATA.products;
  const I18N = DATA.i18n;

  const FALLBACK_IMG_DATA_URI =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">` +
        `<rect width="400" height="300" fill="#f7f4ef"/>` +
        `<circle cx="200" cy="132" r="44" fill="#ece5da"/>` +
        `<path d="M180 146l14-18 11 13 9-11 12 16z" fill="#c9beb0"/>` +
        `<circle cx="187" cy="118" r="5" fill="#c9beb0"/>` +
        `<text x="200" y="206" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="700" fill="#6c7780">Souq Mix</text>` +
        `</svg>`
    );

  const KEYS = {
    lang: "smx_app_lang",
    theme: "smx_app_theme",
    favorites: "smx_app_favorites",
    compare: "smx_app_compare",
    offlineSuggest: "smx_app_offline_suggest",
    offlineNews: "smx_app_offline_news"
  };

  const BUNDLED_VER = String(CFG.catalogVersion || CFG.appVersion || "1.4.0");
  const BUNDLED_PRODUCTS = PRODUCTS.map((p) => JSON.parse(JSON.stringify(p)));
  const BUNDLED_META = new Map(
    BUNDLED_PRODUCTS.map((p) => [p.id, { addedAt: p.addedAt || null, expiresAt: p.expiresAt ?? null }])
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

  function isDealItem(p) {
    return Boolean(p && (p.deal || (p.originalPrice && Number(p.originalPrice) > Number(p.price))));
  }

  function isExpiredDeal(p, nowMs = Date.now()) {
    if (!p || CFG.autoDeleteExpiredDeals === false) return false;
    if (!isDealItem(p) || !p.expiresAt) return false;
    const exp = Date.parse(p.expiresAt);
    return Number.isFinite(exp) && exp <= nowMs;
  }

  function formatDealRemaining(expiresAt) {
    if (!expiresAt) return "";
    const msLeft = Date.parse(expiresAt) - Date.now();
    if (!Number.isFinite(msLeft) || msLeft <= 0) return "";
    const hours = Math.floor(msLeft / 3600000);
    if (hours < 1) {
      return state.lang === "ar" ? "ينتهي خلال أقل من ساعة" : "Ends in <1h";
    }
    if (hours < 24) {
      if (state.lang === "ar") {
        if (hours === 1) return "ينتهي خلال ساعة";
        if (hours === 2) return "ينتهي خلال ساعتين";
        if (hours <= 10) return `ينتهي خلال ${hours} ساعات`;
        return `ينتهي خلال ${hours} ساعة`;
      }
      return `Ends in ${hours}h`;
    }
    const days = Math.ceil(msLeft / 86400000);
    if (state.lang === "ar") {
      if (days === 1) return "ينتهي خلال يوم";
      if (days === 2) return "ينتهي خلال يومين";
      if (days <= 10) return `ينتهي خلال ${days} أيام`;
      return `ينتهي خلال ${days} يوماً`;
    }
    return `Ends in ${days}d`;
  }

  function computeMaxPrice() {
    if (!PRODUCTS.length) return 2000;
    return Math.ceil(Math.max(...PRODUCTS.map((p) => Number(p.price) || 0), 2000) / 100) * 100;
  }

  function pruneVisibleProductsInPlace(syncState = true) {
    const before = PRODUCTS.length;
    const visible = PRODUCTS.filter((p) => p && !p.hidden && p.id && p.asin && !isExpiredDeal(p));
    if (visible.length === before) return false;
    PRODUCTS.splice(0, PRODUCTS.length, ...visible);
    if (syncState) {
      const wasAtCeiling = state.maxPrice >= maxPriceCeiling;
      maxPriceCeiling = computeMaxPrice();
      if (wasAtCeiling || state.maxPrice > maxPriceCeiling) {
        state.maxPrice = maxPriceCeiling;
      }
      state.compare = state.compare.filter((id) => PRODUCTS.some((p) => p.id === id));
    }
    return true;
  }

  pruneVisibleProductsInPlace(false);
  let maxPriceCeiling = computeMaxPrice();
  const VALID_TABS = new Set(["home", "deals", "explore", "compare", "saved"]);

  const urlParams = new URLSearchParams(window.location.search);
  const initialLangParam = urlParams.get("lang");
  const initialTabParam = urlParams.get("tab");
  const sharedListParam = urlParams.get("list");
  const initialProductParam = urlParams.get("product");
  const initialCatParam = urlParams.get("cat");
  const initialQueryParam = urlParams.get("q");
  const initialInstallParam = urlParams.get("install");
  let pendingDeepProductId = initialProductParam ? initialProductParam.trim() : null;

  const storedFavs = readStore(KEYS.favorites, []).filter((id) => PRODUCTS.some((p) => p.id === id));
  const favSet = new Set(storedFavs);
  let sharedListImported = false;

  if (sharedListParam) {
    const incoming = sharedListParam
      .split(",")
      .map((s) => s.trim())
      .filter((id) => PRODUCTS.some((p) => p.id === id));
    if (incoming.length > 0) {
      incoming.forEach((id) => favSet.add(id));
      writeStore(KEYS.favorites, Array.from(favSet));
      sharedListImported = true;
    }
  }

  const validCatParam =
    initialCatParam && (initialCatParam === "all" || initialCatParam === "favorites" || CATEGORIES.some((c) => c.id === initialCatParam))
      ? initialCatParam
      : null;

  const state = {
    lang: initialLangParam === "en" || initialLangParam === "ar"
      ? initialLangParam
      : readStore(KEYS.lang, "ar") === "en"
        ? "en"
        : "ar",
    theme: readStore(KEYS.theme, "light") === "dark" ? "dark" : "light",
    tab: sharedListImported || initialInstallParam === "1"
      ? "saved"
      : validCatParam || initialQueryParam
        ? "explore"
        : VALID_TABS.has(initialTabParam)
          ? initialTabParam
          : "home",
    dealFilter: "all", // all | pct35 | under100
    category: validCatParam || "all",   // all | favorites | categoryId
    search: initialQueryParam ? initialQueryParam.trim() : "",
    sort: "featured",
    minRating: 0,
    maxPrice: maxPriceCeiling,
    favorites: favSet,
    compare: readStore(KEYS.compare, []).filter((id) => PRODUCTS.some((p) => p.id === id)),
    openSheetId: null,
    activeProductId: null
  };

  let deferredInstallPrompt = null;
  let lastFocusedEl = null;
  let toastTimer = null;

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota/privacy restrictions gracefully
    }
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function esc(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function formatMoney(value) {
    const num = Number.isInteger(value)
      ? value.toLocaleString("en-US")
      : value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${num} ${t("currency")}`;
  }

  function amazonUrl(asin) {
    const locale = state.lang === "ar" ? "/-/ar" : "/-/en";
    const cleanAsin = String(asin || "").trim().toUpperCase();
    const tag = String(CFG.affiliateTag || "souqmix-21").trim() || "souqmix-21";
    return `https://www.amazon.sa${locale}/dp/${encodeURIComponent(cleanAsin)}?tag=${encodeURIComponent(tag)}`;
  }

  function categoryName(id) {
    const found = CATEGORIES.find((c) => c.id === id);
    return found ? found[state.lang] : id;
  }

  function discountPct(item) {
    if (!item.originalPrice || item.originalPrice <= item.price) return 0;
    return Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
  }

  function toast(msg) {
    const el = document.getElementById("appToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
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

  function attachFallbackHandlers(root) {
    root.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function handleErr() {
        if (this.src !== FALLBACK_IMG_DATA_URI) {
          this.src = FALLBACK_IMG_DATA_URI;
        }
      }, { once: true });
    });
  }

  /* --------------------------------------------------------------------------
     Theme & Locale Sync
     -------------------------------------------------------------------------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const isDark = state.theme === "dark";
    const moon = document.getElementById("themeIconMoon");
    const sun = document.getElementById("themeIconSun");
    if (moon) moon.toggleAttribute("hidden", isDark);
    if (sun) sun.toggleAttribute("hidden", !isDark);

    const prefBtn = document.getElementById("prefThemeBtn");
    if (prefBtn) prefBtn.textContent = isDark ? t("themeToLight") : t("themeToDark");

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#0e171d" : "#121f27");
  }

  function applyLocale() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (typeof dict[k] === "string") el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[k] === "string") el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const k = el.getAttribute("data-i18n-aria");
      if (typeof dict[k] === "string") el.setAttribute("aria-label", dict[k]);
    });
    document.querySelectorAll(".lang-toggle-btn").forEach((btn) => {
      btn.textContent = dict.langToggle;
      btn.setAttribute("aria-label", dict.langToggleAria);
    });

    const compareSub = document.getElementById("compareSubText");
    if (compareSub) compareSub.textContent = t("compareSub")(CFG.maxCompare);

    const exploreSub = document.querySelector('#view-explore .view-sub');
    if (exploreSub) {
      exploreSub.textContent =
        state.lang === "ar"
          ? `${PRODUCTS.length} منتجًا منقّحًا ومرتبطًا مباشرة بصفحات Amazon.sa.`
          : `${PRODUCTS.length} curated products linked directly to Amazon.sa.`;
    }

    renderAnnouncementBar();
    applyTheme();
  }

  let announcementDismissed = false;
  function renderAnnouncementBar() {
    const bar = document.getElementById("announcementBar");
    if (!bar) return;
    const textObj = CFG.announcementText;
    const text =
      typeof textObj === "string"
        ? textObj.trim()
        : String(textObj?.[state.lang] || textObj?.ar || textObj?.en || "").trim();

    if (!CFG.announcementEnabled || !text || announcementDismissed) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }

    bar.hidden = false;
    bar.innerHTML = `
      <div class="announcement-bar-inner">
        <span class="announcement-bar-text">${esc(text)}</span>
        <button type="button" class="announcement-close-btn" id="announcementCloseBtn" aria-label="${esc(t("closeText"))}">×</button>
      </div>
    `;
    document.getElementById("announcementCloseBtn")?.addEventListener("click", () => {
      announcementDismissed = true;
      bar.hidden = true;
    });
  }

  function updateBadges() {
    document.querySelectorAll(".compare-badge").forEach((el) => {
      el.textContent = String(state.compare.length);
      el.classList.toggle("is-zero", state.compare.length === 0);
    });
    document.querySelectorAll(".saved-badge").forEach((el) => {
      el.textContent = String(state.favorites.size);
      el.classList.toggle("is-zero", state.favorites.size === 0);
    });
  }

  function switchTab(tab, opts = {}) {
    if (!VALID_TABS.has(tab)) return;
    state.tab = tab;

    document.querySelectorAll(".app-view").forEach((v) => {
      v.classList.toggle("is-active", v.getAttribute("data-view") === tab);
    });
    document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      const match = btn.getAttribute("data-nav-tab") === tab;
      if (btn.classList.contains("desktop-tab-btn") || btn.classList.contains("bottom-tab-btn")) {
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-current", match ? "page" : "false");
      }
    });

    if (opts.scrollToInstall) {
      setTimeout(() => {
        document.getElementById("installCenter")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else if (!opts.preserveScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    renderActiveView();
  }

  /* --------------------------------------------------------------------------
     Shared Product Card Renderer
     -------------------------------------------------------------------------- */
  function productCardHtml(item, showSavingsTag = false) {
    const isFav = state.favorites.has(item.id);
    const isComp = state.compare.includes(item.id);
    const saved = item.originalPrice && item.originalPrice > item.price ? item.originalPrice - item.price : 0;
    const url = amazonUrl(item.asin);
    const badgeCls =
      item.badge?.tone === "accent"
        ? "badge--accent"
        : item.badge?.tone === "success"
          ? "badge--success"
          : "";

    return `
      <article class="product-card" data-product-id="${esc(item.id)}">
        <div class="product-media" data-open-product="${esc(item.id)}" role="button" tabindex="0" aria-label="${esc(item.title[state.lang])}">
          ${item.badge ? `<span class="badge ${badgeCls}">${esc(item.badge[state.lang])}</span>` : ""}
          <button
            type="button"
            class="fav-btn"
            data-fav-toggle="${esc(item.id)}"
            aria-pressed="${isFav ? "true" : "false"}"
            aria-label="${esc(isFav ? t("cardFavRemoveAria") : t("cardFavAddAria"))}"
          >
            <svg viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
          <img src="${esc(item.image)}" alt="${esc(item.title[state.lang])}" loading="lazy" data-fallback="1" />
        </div>
        <div class="product-body">
          <span class="product-cat">${esc(categoryName(item.category))}</span>
          <h3 class="product-title" data-open-product="${esc(item.id)}">${esc(item.title[state.lang])}</h3>
          <p class="product-desc">${esc(item.description[state.lang])}</p>
          <div class="product-rating">
            <span class="star-glyph" aria-hidden="true">★</span>
            <span class="rating-val">${item.rating.toFixed(1)}</span>
            <span>· ${esc(t("reviewsShort")(item.reviews))}</span>
            ${showSavingsTag && saved > 0 ? `<span class="savings-pill" style="margin-inline-start:auto;">${esc(t("dealsSavedTag")(formatMoney(saved)))}</span>` : ""}
          </div>
          ${showSavingsTag && isDealItem(item) && item.expiresAt && formatDealRemaining(item.expiresAt) ? `<div style="margin-top:4px;"><span class="savings-pill" style="background:var(--accent-soft);color:var(--accent);font-size:0.72rem;padding:2px 8px;">⏳ ${esc(formatDealRemaining(item.expiresAt))}</span></div>` : ""}
          <div class="product-footer">
            <div class="price-col">
              <span class="price-now">${formatMoney(item.price)}</span>
              ${item.originalPrice ? `<span class="price-old">${formatMoney(item.originalPrice)}</span>` : ""}
            </div>
            <div class="card-btns">
              <button type="button" class="mini-btn" data-compare-toggle="${esc(item.id)}" aria-pressed="${isComp ? "true" : "false"}">${esc(isComp ? t("cardCompared") : t("cardCompare"))}</button>
              <a class="mini-btn mini-btn--accent" href="${url}" target="_blank" rel="noopener noreferrer sponsored" data-amazon-product="${esc(item.id)}">${esc(t("cardBuy"))}</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
     VIEW 1: HOME
     -------------------------------------------------------------------------- */
  function renderHome() {
    const spotlightEl = document.getElementById("homeSpotlight");
    if (spotlightEl) {
      const topDeal = PRODUCTS.filter((p) => p.originalPrice && p.originalPrice > p.price).sort(
        (a, b) => (b.originalPrice - b.price) - (a.originalPrice - a.price)
      )[0];
      if (topDeal) {
        const saved = topDeal.originalPrice - topDeal.price;
        spotlightEl.innerHTML = `
          <div class="spotlight-card">
            <div class="spotlight-img-wrap" data-open-product="${esc(topDeal.id)}" style="cursor:pointer;">
              <img src="${esc(topDeal.image)}" alt="${esc(topDeal.title[state.lang])}" data-fallback="1" />
            </div>
            <div>
              <span class="eyebrow">${esc(t("spotlightKicker"))} · ${esc(topDeal.badge[state.lang])}</span>
              <h2 class="spotlight-title">${esc(topDeal.title[state.lang])}</h2>
              <p class="view-sub" style="margin-bottom:10px;">${esc(topDeal.description[state.lang])}</p>
              <div class="spotlight-price-row">
                <span class="price-now" style="font-size:1.3rem;">${formatMoney(topDeal.price)}</span>
                <span class="price-old" style="font-size:0.9rem;">${formatMoney(topDeal.originalPrice)}</span>
                <span class="savings-pill">${esc(t("spotlightSavings")(formatMoney(saved)))}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <button type="button" class="btn btn-primary btn-sm" data-open-product="${esc(topDeal.id)}">${esc(t("cardDetails"))}</button>
                <a class="btn btn-accent btn-sm" href="${amazonUrl(topDeal.asin)}" target="_blank" rel="noopener noreferrer sponsored" data-amazon-product="${esc(topDeal.id)}">${esc(t("compareOpenAmazon"))}</a>
              </div>
            </div>
          </div>
        `;
        attachFallbackHandlers(spotlightEl);
      } else {
        spotlightEl.innerHTML = "";
      }
    }

    const catStrip = document.getElementById("homeCategoryStrip");
    if (catStrip) {
      catStrip.innerHTML = [
        `<button type="button" class="chip-btn" data-jump-category="all"><span>${esc(t("categoriesAllBtn"))}</span><span class="chip-count">${PRODUCTS.length}</span></button>`,
        ...CATEGORIES.map((c) => {
          const cnt = PRODUCTS.filter((p) => p.category === c.id).length;
          return `<button type="button" class="chip-btn" data-jump-category="${esc(c.id)}"><span>${esc(c[state.lang])}</span><span class="chip-count">${cnt}</span></button>`;
        })
      ].join("");
    }

    const trendingEl = document.getElementById("homeTrendingGrid");
    if (trendingEl) {
      const trending = [...PRODUCTS]
        .filter((p) => p.featured && !p.deal)
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, 6);
      trendingEl.innerHTML = trending.map((p) => productCardHtml(p, false)).join("");
      attachFallbackHandlers(trendingEl);
    }

    const budgetEl = document.getElementById("homeBudgetGrid");
    if (budgetEl) {
      const budget = [...PRODUCTS]
        .filter((p) => p.price < 50)
        .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
        .slice(0, 3);
      budgetEl.innerHTML = budget.map((p) => productCardHtml(p, false)).join("");
      attachFallbackHandlers(budgetEl);
    }
  }

  /* --------------------------------------------------------------------------
     VIEW 2: DEALS
     -------------------------------------------------------------------------- */
  function renderDeals() {
    document.querySelectorAll("[data-deal-filter]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-deal-filter") === state.dealFilter);
    });

    const allDeals = PRODUCTS.filter((p) => p.deal || discountPct(p) > 0);
    const totalSaved = allDeals.reduce((sum, p) => sum + (p.originalPrice ? p.originalPrice - p.price : 0), 0);
    const totalEl = document.getElementById("dealsTotalSavings");
    if (totalEl) totalEl.textContent = formatMoney(totalSaved);

    const filtered = allDeals.filter((p) => {
      if (state.dealFilter === "pct35") return discountPct(p) >= 35;
      if (state.dealFilter === "under100") return p.price < 100;
      return true;
    });

    const grid = document.getElementById("dealsGrid");
    if (grid) {
      grid.innerHTML = filtered.length
        ? filtered.map((p) => productCardHtml(p, true)).join("")
        : `<div class="empty-card"><h3>${esc(t("emptyTitle"))}</h3><p>${esc(t("emptySub"))}</p></div>`;
      attachFallbackHandlers(grid);
    }
  }

  /* --------------------------------------------------------------------------
     VIEW 3: EXPLORE
     -------------------------------------------------------------------------- */
  let lastExploreResultsCount = PRODUCTS.length;

  function syncExploreControls() {
    const search = document.getElementById("exploreSearch");
    const sort = document.getElementById("exploreSort");
    const rating = document.getElementById("exploreRating");
    const slider = document.getElementById("explorePriceSlider");
    const val = document.getElementById("explorePriceValue");

    if (search && search.value !== state.search) search.value = state.search;
    if (sort) sort.value = state.sort;
    if (rating) rating.value = String(state.minRating);
    if (slider) {
      slider.max = String(maxPriceCeiling);
      slider.value = String(state.maxPrice);
    }
    if (val) val.textContent = formatMoney(state.maxPrice);
  }

  function renderExplore() {
    syncExploreControls();

    const strip = document.getElementById("exploreCategoryStrip");
    if (strip) {
      const pills = [
        { id: "all", label: t("categoriesAllBtn"), count: PRODUCTS.length },
        { id: "favorites", label: t("categoryFavs"), count: state.favorites.size },
        ...CATEGORIES.map((c) => ({
          id: c.id,
          label: c[state.lang],
          count: PRODUCTS.filter((p) => p.category === c.id).length
        }))
      ];
      strip.innerHTML = pills
        .map((pill) => {
          const active = state.category === pill.id;
          return `<button type="button" class="chip-btn ${active ? "is-active" : ""}" data-explore-cat="${esc(pill.id)}" aria-pressed="${active ? "true" : "false"}"><span>${esc(pill.label)}</span><span class="chip-count">${pill.count}</span></button>`;
        })
        .join("");
    }

    const normalizeText = (s) =>
      String(s || "")
        .toLowerCase()
        .replace(/[أإآ]/g, "ا")
        .replace(/ى/g, "ي")
        .replace(/ة/g, "ه")
        .replace(/سماعات/g, "سماعه")
        .replace(/سماعه/g, "سماعه")
        .replace(/مناشف/g, "منشفه")
        .replace(/جوارب/g, "جورب")
        .replace(/ملابس/g, "ملابس")
        .replace(/كاميرات/g, "كاميرا")
        .replace(/شاشات/g, "شاشه")
        .replace(/قلايات/g, "قلايه")
        .replace(/كراسي/g, "كرسي")
        .replace(/حقائب/g, "حقيبه")
        .replace(/شنط/g, "شنطه");

    const q = normalizeText(state.search.trim());
    let list = PRODUCTS.filter((p) => {
      if (state.category === "favorites" && !state.favorites.has(p.id)) return false;
      if (state.category !== "all" && state.category !== "favorites" && p.category !== state.category) return false;
      if (p.price > state.maxPrice) return false;
      if (p.rating < state.minRating) return false;
      if (q) {
        const hay = normalizeText(
          [p.title.ar, p.title.en, p.description.ar, p.description.en, categoryName(p.category), p.category].join(" ")
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (state.sort === "reviews") list.sort((a, b) => b.reviews - a.reviews);
    else if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.deal) - Number(a.deal) || b.reviews - a.reviews);

    lastExploreResultsCount = list.length;

    const countEl = document.getElementById("exploreCount");
    if (countEl) countEl.textContent = t("resultsCount")(list.length);

    const grid = document.getElementById("exploreGrid");
    if (!grid) return;

    if (list.length === 0) {
      const favEmpty = state.category === "favorites" && state.favorites.size === 0;
      grid.innerHTML = `
        <div class="empty-card">
          <h3>${esc(favEmpty ? t("emptyFavTitle") : t("emptyTitle"))}</h3>
          <p>${esc(favEmpty ? t("emptyFavSub") : t("emptySub"))}</p>
          <button type="button" class="btn btn-primary btn-sm" id="exploreEmptyResetBtn">${esc(t("resetAll"))}</button>
        </div>
      `;
      document.getElementById("exploreEmptyResetBtn")?.addEventListener("click", resetExploreFilters);
      return;
    }

    grid.innerHTML = list.map((p) => productCardHtml(p, true)).join("");
    attachFallbackHandlers(grid);
  }

  function resetExploreFilters() {
    state.category = "all";
    state.search = "";
    state.sort = "featured";
    state.minRating = 0;
    state.maxPrice = maxPriceCeiling;
    renderExplore();
    toast(t("toastReset"));
  }

  /* --------------------------------------------------------------------------
     VIEW 4: COMPARE
     -------------------------------------------------------------------------- */
  function renderCompare() {
    const ws = document.getElementById("compareWorkspace");
    const clearBtn = document.getElementById("compareClearBtn");
    if (!ws) return;

    const selected = state.compare.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
    if (clearBtn) clearBtn.hidden = selected.length === 0;

    let html = "";

    if (selected.length > 0) {
      const minPrice = Math.min(...selected.map((p) => p.price));
      const maxRating = Math.max(...selected.map((p) => p.rating));
      html += `
        ${selected.length > 1 ? `<p class="compare-scroll-hint">${esc(t("compareSwipeHint"))}</p>` : ""}
        <div class="compare-scroll">
          <table class="compare-table">
            <tbody>
              <tr>
                <th>${esc(t("compareRowProduct"))}</th>
                ${selected
                  .map(
                    (p) => `
                  <td>
                    <img class="compare-thumb" src="${esc(p.image)}" alt="${esc(p.title[state.lang])}" data-fallback="1" />
                    <div style="font-weight:800;font-size:0.9rem;margin-bottom:8px;">${esc(p.title[state.lang])}</div>
                    <button type="button" class="mini-btn" data-compare-toggle="${esc(p.id)}">${esc(t("compareRemove"))}</button>
                  </td>`
                  )
                  .join("")}
              </tr>
              <tr>
                <th>${esc(t("compareRowCategory"))}</th>
                ${selected.map((p) => `<td>${esc(categoryName(p.category))}</td>`).join("")}
              </tr>
              <tr>
                <th>${esc(t("compareRowPrice"))}</th>
                ${selected
                  .map(
                    (p) => `
                  <td>
                    <div style="font-weight:800;font-size:1.05rem;">${formatMoney(p.price)}</div>
                    ${selected.length > 1 && p.price === minPrice ? `<span class="best-pill">${esc(t("compareBestPrice"))}</span>` : ""}
                  </td>`
                  )
                  .join("")}
              </tr>
              <tr>
                <th>${esc(t("compareRowRating"))}</th>
                ${selected
                  .map(
                    (p) => `
                  <td>
                    <div><span class="star-glyph">★</span> <strong>${p.rating.toFixed(1)}</strong> · ${esc(t("reviewsShort")(p.reviews))}</div>
                    ${selected.length > 1 && p.rating === maxRating ? `<span class="best-pill">${esc(t("compareBestRating"))}</span>` : ""}
                  </td>`
                  )
                  .join("")}
              </tr>
              <tr>
                <th>${esc(t("compareRowHighlights"))}</th>
                ${selected
                  .map(
                    (p) => `
                  <td>
                    <ul class="compare-bullets">
                      ${p.highlights[state.lang].map((b) => `<li>${esc(b)}</li>`).join("")}
                    </ul>
                  </td>`
                  )
                  .join("")}
              </tr>
              <tr>
                <th>${esc(t("compareRowAction"))}</th>
                ${selected
                  .map(
                    (p) => `
                  <td>
                    <a class="btn btn-accent btn-sm" href="${amazonUrl(p.asin)}" target="_blank" rel="noopener noreferrer sponsored" data-amazon-product="${esc(p.id)}">${esc(t("compareOpenAmazon"))}</a>
                  </td>`
                  )
                  .join("")}
              </tr>
            </tbody>
          </table>
        </div>
      `;
    } else {
      html += `
        <div class="empty-card">
          <h3>${esc(t("compareEmptyTitle"))}</h3>
          <p>${esc(t("compareEmptySub"))}</p>
        </div>
      `;
    }

    if (selected.length < 2) {
      const suggestions = PRODUCTS.filter((p) => !state.compare.includes(p.id) && p.featured).slice(0, 4);
      html += `
        <h3 class="section-title" style="margin-top:22px;">${esc(t("compareQuickAdd"))}</h3>
        <div class="quick-add-grid">
          ${suggestions
            .map(
              (p) => `
            <div class="quick-add-row">
              <img src="${esc(p.image)}" alt="${esc(p.title[state.lang])}" data-fallback="1" />
              <div class="quick-add-info">
                <strong>${esc(p.title[state.lang])}</strong>
                <span>${formatMoney(p.price)} · ★ ${p.rating.toFixed(1)}</span>
              </div>
              <button type="button" class="mini-btn mini-btn--accent" data-compare-toggle="${esc(p.id)}">+ ${esc(t("cardCompare"))}</button>
            </div>`
            )
            .join("")}
        </div>
      `;
    }

    ws.innerHTML = html;
    attachFallbackHandlers(ws);
  }

  /* --------------------------------------------------------------------------
     VIEW 5: SAVED & APP HUB
     -------------------------------------------------------------------------- */
  function buildShareListUrl() {
    const base = window.location.href.split("?")[0].split("#")[0];
    const ids = Array.from(state.favorites).join(",");
    return `${base}?tab=saved&list=${encodeURIComponent(ids)}`;
  }

  function renderSaved() {
    const banner = document.getElementById("sharedListBanner");
    if (banner) banner.hidden = !sharedListImported;

    const savedItems = Array.from(state.favorites)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);

    const summaryEl = document.getElementById("savedBundleSummary");
    const gridEl = document.getElementById("savedGrid");

    if (savedItems.length === 0) {
      if (summaryEl) summaryEl.innerHTML = "";
      if (gridEl) {
        gridEl.innerHTML = `
          <div class="empty-card">
            <h3>${esc(t("savedEmptyTitle"))}</h3>
            <p>${esc(t("savedEmptySub"))}</p>
            <button type="button" class="btn btn-primary btn-sm" data-nav-tab="explore">${esc(t("homeExploreBtn"))}</button>
          </div>
        `;
      }
      return;
    }

    const total = savedItems.reduce((sum, p) => sum + p.price, 0);
    const shareUrl = buildShareListUrl();
    const waHref = `https://api.whatsapp.com/send/?text=${encodeURIComponent(`${t("shareListMessage")}\n${shareUrl}`)}`;

    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="bundle-summary-card">
          <div>
            <div style="font-size:0.84rem;font-weight:700;color:var(--ink-secondary);">${esc(t("bundleTotalLabel"))} · ${esc(t("bundleItemsLabel")(savedItems.length))}</div>
            <div class="bundle-total-val">${formatMoney(total)}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <a class="btn btn-secondary btn-sm" href="${waHref}" target="_blank" rel="noopener noreferrer">${esc(t("shareListWhatsApp"))}</a>
            <button type="button" class="btn btn-primary btn-sm" id="copySavedListBtn">${esc(t("copyListLink"))}</button>
          </div>
        </div>
      `;
      document.getElementById("copySavedListBtn")?.addEventListener("click", () => copyText(shareUrl));
    }

    if (gridEl) {
      gridEl.innerHTML = savedItems.map((p) => productCardHtml(p, true)).join("");
      attachFallbackHandlers(gridEl);
    }
  }

  function renderActiveView() {
    updateBadges();
    if (state.tab === "home") renderHome();
    else if (state.tab === "deals") renderDeals();
    else if (state.tab === "explore") renderExplore();
    else if (state.tab === "compare") renderCompare();
    else if (state.tab === "saved") renderSaved();
  }

  /* --------------------------------------------------------------------------
     Sheets (Product Detail + Legal)
     -------------------------------------------------------------------------- */
  function openProductSheet(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    if (state.activeProductId !== id) {
      window.__souqmixTrack?.("product_view", {
        productId: item.id,
        asin: item.asin,
        title: item.title?.ar || item.title?.en || item.id,
        category: item.category
      });
    }
    state.activeProductId = id;
    state.openSheetId = "productSheet";
    lastFocusedEl = document.activeElement;

    const catEl = document.getElementById("productSheetCat");
    const bodyEl = document.getElementById("productSheetBody");
    if (catEl) catEl.textContent = categoryName(item.category);

    const isFav = state.favorites.has(item.id);
    const isComp = state.compare.includes(item.id);
    const saved = item.originalPrice && item.originalPrice > item.price ? item.originalPrice - item.price : 0;
    const url = amazonUrl(item.asin);
    const publicBase = window.location.origin.includes("github.io")
      ? "https://mustafa-776.github.io/souqmix-app"
      : window.location.href.split("?")[0].split("#")[0].replace(/\/index\.html$/, "").replace(/\/$/, "");
    const productPageUrl = `${publicBase}/p/${encodeURIComponent(item.id)}.html`;
    const shareText = `${item.title[state.lang]} — ${formatMoney(item.price)}`;
    const waProductHref = `https://api.whatsapp.com/send/?text=${encodeURIComponent(`${shareText}\n${productPageUrl}`)}`;

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="sheet-hero-img">
          <img src="${esc(item.image)}" alt="${esc(item.title[state.lang])}" data-fallback="1" />
        </div>
        ${item.badge ? `<span class="savings-pill" style="margin-bottom:6px;">${esc(item.badge[state.lang])}</span>` : ""}
        <h2 class="sheet-title" id="productSheetTitle">${esc(item.title[state.lang])}</h2>
        <div class="product-rating" style="margin-bottom:10px;">
          <span class="star-glyph">★</span>
          <span class="rating-val">${item.rating.toFixed(1)}</span>
          <span>· ${esc(t("reviewsShort")(item.reviews))}</span>
        </div>
        <div class="spotlight-price-row">
          <span class="price-now" style="font-size:1.35rem;">${formatMoney(item.price)}</span>
          ${item.originalPrice ? `<span class="price-old" style="font-size:0.92rem;">${formatMoney(item.originalPrice)}</span>` : ""}
          ${saved > 0 ? `<span class="savings-pill">${esc(t("spotlightSavings")(formatMoney(saved)))}</span>` : ""}
          ${isDealItem(item) && item.expiresAt && formatDealRemaining(item.expiresAt) ? `<span class="savings-pill" style="background:var(--accent-soft);color:var(--accent);">⏳ ${esc(formatDealRemaining(item.expiresAt))}</span>` : ""}
        </div>
        <p style="margin:0;color:var(--ink-secondary);font-size:0.92rem;">${esc(item.description[state.lang])}</p>
        <div class="sheet-highlights">
          <h4>${esc(t("sheetHighlightsTitle"))}</h4>
          <ul>${item.highlights[state.lang].map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
        <div class="sheet-action-grid">
          <button type="button" class="btn btn-secondary btn-sm" data-fav-toggle="${esc(item.id)}" aria-pressed="${isFav ? "true" : "false"}">${esc(isFav ? t("sheetSavedFav") : t("sheetAddFav"))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-compare-toggle="${esc(item.id)}" aria-pressed="${isComp ? "true" : "false"}">${esc(isComp ? t("sheetInCompare") : t("sheetAddCompare"))}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="sheetShareProductBtn">${esc(t("sheetShare"))}</button>
        </div>
        <div style="display:flex;gap:8px;margin-bottom:8px;">
          <a class="btn btn-secondary btn-sm" style="flex:1;" href="${esc(waProductHref)}" target="_blank" rel="noopener noreferrer" id="sheetWhatsAppShareBtn">${esc(t("whatsAppText"))}</a>
          <a class="btn btn-secondary btn-sm" style="flex:1;" href="p/${encodeURIComponent(item.id)}.html">${state.lang === "ar" ? "رابط الصفحة ↗" : "Product page ↗"}</a>
        </div>
        <a class="btn btn-accent btn-block" href="${url}" target="_blank" rel="noopener noreferrer sponsored" data-amazon-product="${esc(item.id)}">${esc(t("sheetBuyAmazon"))}</a>
      `;
      attachFallbackHandlers(bodyEl);
      document.getElementById("sheetWhatsAppShareBtn")?.addEventListener("click", () => {
        window.__souqmixTrack?.("share", {
          productId: item.id,
          asin: item.asin,
          channel: "whatsapp",
          title: item.title?.ar || item.title?.en || item.id,
          category: item.category
        });
      });
      document.getElementById("sheetShareProductBtn")?.addEventListener("click", async () => {
        window.__souqmixTrack?.("share", {
          productId: item.id,
          asin: item.asin,
          channel: "native_or_copy",
          title: item.title?.ar || item.title?.en || item.id,
          category: item.category
        });
        if (navigator.share) {
          try {
            await navigator.share({ title: item.title[state.lang], text: shareText, url: productPageUrl });
            return;
          } catch {}
        }
        copyText(`${shareText}\n${productPageUrl}`);
      });
    }

    const modal = document.getElementById("productSheet");
    modal?.classList.add("is-open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal?.querySelector("[data-close-sheet]")?.focus();
  }

  function openLegalSheet(topic) {
    const entry = t("legal")[topic];
    if (!entry) return;
    state.openSheetId = "legalSheet";
    lastFocusedEl = document.activeElement;

    const titleEl = document.getElementById("legalSheetTitle");
    const bodyEl = document.getElementById("legalSheetBody");
    if (titleEl) titleEl.textContent = entry.title;
    if (bodyEl) bodyEl.innerHTML = entry.body;

    const modal = document.getElementById("legalSheet");
    modal?.classList.add("is-open");
    modal?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal?.querySelector("[data-close-sheet]")?.focus();
  }

  function closeSheet(sheetId) {
    const target = sheetId || state.openSheetId;
    if (!target) return;
    const modal = document.getElementById(target);
    modal?.classList.remove("is-open");
    modal?.setAttribute("aria-hidden", "true");
    state.openSheetId = null;
    if (target === "productSheet") state.activeProductId = null;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  // Native Android hardware Back button hook (invoked by MainActivity.java)
  window.__souqmixHandleBack = () => {
    if (state.openSheetId) {
      closeSheet(state.openSheetId);
      return "handled";
    }
    if (state.tab !== "home") {
      switchTab("home");
      return "handled";
    }
    return "exit";
  };

  /* --------------------------------------------------------------------------
     State Mutations
     -------------------------------------------------------------------------- */
  function toggleFavorite(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      toast(t("toastFavRemoved"));
    } else {
      state.favorites.add(id);
      toast(t("toastFavAdded"));
      if (item) {
        window.__souqmixTrack?.("favorite", {
          productId: item.id,
          asin: item.asin,
          title: item.title?.ar || item.title?.en || item.id,
          category: item.category
        });
      }
    }
    writeStore(KEYS.favorites, Array.from(state.favorites));
    renderActiveView();
    if (state.openSheetId === "productSheet" && state.activeProductId === id) {
      openProductSheet(id);
    }
  }

  function toggleCompare(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    const idx = state.compare.indexOf(id);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
      toast(t("toastCompRemoved"));
    } else {
      if (state.compare.length >= CFG.maxCompare) {
        toast(t("toastCompMax")(CFG.maxCompare));
        return;
      }
      state.compare.push(id);
      toast(t("toastCompAdded"));
      if (item) {
        window.__souqmixTrack?.("compare", {
          productId: item.id,
          asin: item.asin,
          title: item.title?.ar || item.title?.en || item.id,
          category: item.category
        });
      }
    }
    writeStore(KEYS.compare, state.compare);
    renderActiveView();
    if (state.openSheetId === "productSheet" && state.activeProductId === id) {
      openProductSheet(id);
    }
  }

  function toggleLanguage() {
    state.lang = state.lang === "ar" ? "en" : "ar";
    writeStore(KEYS.lang, state.lang);
    const suggestMsg = document.getElementById("suggestMsg");
    const newsMsg = document.getElementById("newsMsg");
    if (suggestMsg) suggestMsg.textContent = "";
    if (newsMsg) newsMsg.textContent = "";
    applyLocale();
    renderActiveView();
    if (state.openSheetId === "productSheet" && state.activeProductId) {
      openProductSheet(state.activeProductId);
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "light" ? "dark" : "light";
    writeStore(KEYS.theme, state.theme);
    applyTheme();
  }

  /* --------------------------------------------------------------------------
     API / Cloud Submissions with Graceful Offline Fallback
     -------------------------------------------------------------------------- */
  async function submitJsonWithFallback(kind, endpoint, payload, offlineKey, msgEl, okText, offlineText) {
    if (typeof window.__souqmixSubmitLead === "function") {
      const result = await window.__souqmixSubmitLead(kind, payload);
      if (result && result.ok) {
        msgEl.classList.remove("is-error");
        msgEl.textContent = okText;
        return true;
      }
      const list = readStore(offlineKey, []);
      list.push({ ...payload, savedAt: new Date().toISOString() });
      writeStore(offlineKey, list);
      msgEl.classList.remove("is-error");
      msgEl.textContent = offlineText;
      return true;
    }
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      msgEl.classList.remove("is-error");
      msgEl.textContent = okText;
      return true;
    } catch {
      const list = readStore(offlineKey, []);
      list.push({ ...payload, savedAt: new Date().toISOString() });
      writeStore(offlineKey, list);
      msgEl.classList.remove("is-error");
      msgEl.textContent = offlineText;
      return true;
    }
  }

  /* --------------------------------------------------------------------------
     Live Cloud Catalog Synchronization Hook (invoked by cloud-sync.js)
     -------------------------------------------------------------------------- */
  window.__souqmixApplyCloudCatalog = function applyCloudCatalog(cloudData) {
    if (!cloudData || typeof cloudData !== "object") return;
    if (cloudData.config && typeof cloudData.config === "object") {
      if (typeof cloudData.config.affiliateTag === "string" && cloudData.config.affiliateTag.trim()) {
        CFG.affiliateTag = cloudData.config.affiliateTag.trim();
      }
      if (typeof cloudData.config.contactEmail === "string" && cloudData.config.contactEmail.trim()) {
        CFG.contactEmail = cloudData.config.contactEmail.trim();
      }
      if (typeof cloudData.config.announcementEnabled === "boolean") {
        CFG.announcementEnabled = cloudData.config.announcementEnabled;
        announcementDismissed = false;
      }
      if (typeof cloudData.config.autoDeleteExpiredDeals === "boolean") {
        CFG.autoDeleteExpiredDeals = cloudData.config.autoDeleteExpiredDeals;
      }
      if (Number.isFinite(Number(cloudData.config.defaultDealDays)) && Number(cloudData.config.defaultDealDays) > 0) {
        CFG.defaultDealDays = Number(cloudData.config.defaultDealDays);
      }
      if (cloudData.config.announcementText && typeof cloudData.config.announcementText === "object") {
        CFG.announcementText = {
          ar: String(cloudData.config.announcementText.ar || ""),
          en: String(cloudData.config.announcementText.en || "")
        };
      }
    }

    if (Array.isArray(cloudData.products)) {
      const remoteVer = cloudData.catalogVersion || cloudData.config?.catalogVersion || "1.0.0";
      const deletedSet = new Set(Array.isArray(cloudData.config?.deletedIds) ? cloudData.config.deletedIds : []);
      let normalized = cloudData.products
        .filter((p) => p && p.id && p.asin)
        .map((p) => {
          const bundled = BUNDLED_META.get(p.id);
          return {
            ...p,
            addedAt: p.addedAt !== undefined ? p.addedAt : bundled?.addedAt || null,
            expiresAt: p.expiresAt !== undefined ? p.expiresAt : bundled?.expiresAt ?? null
          };
        });

      if (compareVersions(BUNDLED_VER, remoteVer) > 0) {
        const existingIds = new Set(normalized.map((p) => p.id));
        const existingAsins = new Set(normalized.map((p) => String(p.asin || "").trim().toUpperCase()));
        const newFromBundle = BUNDLED_PRODUCTS.filter(
          (bp) =>
            !existingIds.has(bp.id) &&
            !existingAsins.has(String(bp.asin || "").trim().toUpperCase()) &&
            !deletedSet.has(bp.id)
        );
        if (newFromBundle.length > 0) {
          normalized = [...newFromBundle.map((bp) => JSON.parse(JSON.stringify(bp))), ...normalized];
        }
      }

      const visibleProducts = normalized.filter((p) => !p.hidden && !isExpiredDeal(p));
      const wasAtCeiling = state.maxPrice >= maxPriceCeiling;
      PRODUCTS.splice(0, PRODUCTS.length, ...visibleProducts);
      maxPriceCeiling = computeMaxPrice();
      if (wasAtCeiling || state.maxPrice > maxPriceCeiling) {
        state.maxPrice = maxPriceCeiling;
      }
      // Remove deleted/hidden/expired IDs from compare safely without erasing saved cache needlessly
      state.compare = state.compare.filter((id) => PRODUCTS.some((p) => p.id === id));
    }

    applyLocale();
    renderActiveView();
    if (pendingDeepProductId && PRODUCTS.some((p) => p.id === pendingDeepProductId)) {
      const targetId = pendingDeepProductId;
      pendingDeepProductId = null;
      openProductSheet(targetId);
    } else if (state.openSheetId === "productSheet" && state.activeProductId) {
      if (PRODUCTS.some((p) => p.id === state.activeProductId)) {
        openProductSheet(state.activeProductId);
      } else {
        closeSheet("productSheet");
      }
    }
  };

  /* --------------------------------------------------------------------------
     Event Wiring
     -------------------------------------------------------------------------- */
  let searchTrackTimer = null;

  function scheduleSearchTrack(rawQuery) {
    const clean = String(rawQuery || "").trim();
    clearTimeout(searchTrackTimer);
    if (clean.length < 2) return;
    searchTrackTimer = setTimeout(() => {
      window.__souqmixTrack?.("search", {
        query: clean,
        resultsCount: lastExploreResultsCount
      });
    }, 900);
  }

  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", (e) => {
      const amzLink = e.target.closest("a[data-amazon-product]");
      if (amzLink) {
        const pid = amzLink.getAttribute("data-amazon-product");
        const item = PRODUCTS.find((p) => p.id === pid);
        if (item) {
          window.__souqmixTrack?.("amazon_click", {
            productId: item.id,
            asin: item.asin,
            title: item.title?.ar || item.title?.en || item.id,
            category: item.category
          });
        }
        return;
      }

      const navBtn = e.target.closest("[data-nav-tab]");
      if (navBtn) {
        switchTab(navBtn.getAttribute("data-nav-tab"));
        return;
      }

      const jumpCat = e.target.closest("[data-jump-category]");
      if (jumpCat) {
        state.category = jumpCat.getAttribute("data-jump-category");
        state.search = "";
        switchTab("explore");
        return;
      }

      const exploreCat = e.target.closest("[data-explore-cat]");
      if (exploreCat) {
        state.category = exploreCat.getAttribute("data-explore-cat");
        renderExplore();
        return;
      }

      const dealFilter = e.target.closest("[data-deal-filter]");
      if (dealFilter) {
        state.dealFilter = dealFilter.getAttribute("data-deal-filter");
        renderDeals();
        return;
      }

      const favBtn = e.target.closest("[data-fav-toggle]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.getAttribute("data-fav-toggle"));
        return;
      }

      const compBtn = e.target.closest("[data-compare-toggle]");
      if (compBtn) {
        e.stopPropagation();
        toggleCompare(compBtn.getAttribute("data-compare-toggle"));
        return;
      }

      const openProd = e.target.closest("[data-open-product]");
      if (openProd) {
        openProductSheet(openProd.getAttribute("data-open-product"));
        return;
      }

      const legalBtn = e.target.closest("[data-open-legal]");
      if (legalBtn) {
        openLegalSheet(legalBtn.getAttribute("data-open-legal"));
        return;
      }

      const closeBtn = e.target.closest("[data-close-sheet]");
      if (closeBtn) {
        closeSheet(closeBtn.getAttribute("data-close-sheet"));
        return;
      }

      if (e.target.closest(".lang-toggle-btn")) {
        toggleLanguage();
      }
    });

    // Keyboard activation for product media cards + Escape to close sheets
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.openSheetId) {
        closeSheet(state.openSheetId);
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-open-product]")) {
        e.preventDefault();
        openProductSheet(e.target.getAttribute("data-open-product"));
      }
    });

    document.getElementById("themeToggleBtn")?.addEventListener("click", toggleTheme);
    document.getElementById("prefThemeBtn")?.addEventListener("click", toggleTheme);

    document.getElementById("quickSearchBtn")?.addEventListener("click", () => {
      switchTab("explore");
      setTimeout(() => document.getElementById("exploreSearch")?.focus(), 140);
    });

    document.getElementById("homeSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.search = document.getElementById("homeSearchInput")?.value || "";
      state.category = "all";
      switchTab("explore");
      const clean = state.search.trim();
      if (clean.length >= 2) {
        window.__souqmixTrack?.("search", {
          query: clean,
          resultsCount: lastExploreResultsCount
        });
      }
    });

    document.getElementById("budgetSeeAllBtn")?.addEventListener("click", () => {
      state.category = "all";
      state.maxPrice = 50;
      state.search = "";
      switchTab("explore");
    });

    document.getElementById("homeInstallCta")?.addEventListener("click", () => {
      switchTab("saved", { scrollToInstall: true });
    });

    // Explore controls
    document.getElementById("exploreSearch")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderExplore();
      scheduleSearchTrack(state.search);
    });
    document.getElementById("exploreSort")?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderExplore();
    });
    document.getElementById("exploreRating")?.addEventListener("change", (e) => {
      state.minRating = Number(e.target.value);
      renderExplore();
    });
    document.getElementById("explorePriceSlider")?.addEventListener("input", (e) => {
      state.maxPrice = Number(e.target.value);
      const val = document.getElementById("explorePriceValue");
      if (val) val.textContent = formatMoney(state.maxPrice);
      renderExplore();
    });
    document.getElementById("exploreResetBtn")?.addEventListener("click", resetExploreFilters);

    // Compare clear
    document.getElementById("compareClearBtn")?.addEventListener("click", () => {
      state.compare = [];
      writeStore(KEYS.compare, []);
      renderCompare();
      updateBadges();
    });

    // Install PWA button
    const installBtn = document.getElementById("installPwaBtn");
    if (window.matchMedia?.("(display-mode: standalone)").matches) {
      if (installBtn) {
        installBtn.textContent = t("installPwaInstalled");
        installBtn.disabled = true;
      }
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
    installBtn?.addEventListener("click", async () => {
      window.__souqmixTrack?.("pwa_install", { tab: "saved" });
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        toast(t("toastInstallIos"));
      }
    });

    // Suggest a Product form
    document.getElementById("suggestForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const prodInput = document.getElementById("suggestProductInput");
      const emailInput = document.getElementById("suggestEmailInput");
      const msgEl = document.getElementById("suggestMsg");
      const query = (prodInput?.value || "").trim();
      const email = (emailInput?.value || "").trim();

      if (query.length < 2) {
        msgEl.classList.add("is-error");
        msgEl.textContent = t("suggestError");
        prodInput?.focus();
        return;
      }
      await submitJsonWithFallback(
        "suggest",
        "api/suggest",
        { productQuery: query, email, lang: state.lang },
        KEYS.offlineSuggest,
        msgEl,
        t("suggestSuccess"),
        t("suggestOffline")
      );
      e.target.reset();
    });

    // Newsletter form
    document.getElementById("newsForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsEmailInput");
      const msgEl = document.getElementById("newsMsg");
      const email = (emailInput?.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msgEl.classList.add("is-error");
        msgEl.textContent = t("newsError");
        emailInput?.focus();
        return;
      }
      await submitJsonWithFallback(
        "subscribe",
        "api/subscribe",
        { email, lang: state.lang },
        KEYS.offlineNews,
        msgEl,
        t("newsSuccess"),
        t("newsOffline")
      );
      e.target.reset();
    });
    // Viral share links (deals hub + share app card)
    const publicBaseUrl = window.location.origin.includes("github.io")
      ? "https://mustafa-776.github.io/souqmix-app"
      : window.location.href.split("?")[0].split("#")[0].replace(/\/index\.html$/, "").replace(/\/$/, "");
    const updateShareLinks = () => {
      const dealsUrl = `${publicBaseUrl}/deals.html`;
      const appUrl = `${publicBaseUrl}/download.html`;
      const appShareMsg =
        state.lang === "ar"
          ? `تطبيق سوق ميكس — أفضل ${PRODUCTS.length} منتج وعرض من Amazon.sa بالريال السعودي مع مقارنة ذكية:`
          : `Souq Mix App — ${PRODUCTS.length} curated Amazon.sa picks & deals in SAR:`;
      const waBtn = document.getElementById("shareAppWhatsAppBtn");
      const tgBtn = document.getElementById("shareAppTelegramBtn");
      const xBtn = document.getElementById("shareAppXBtn");
      if (waBtn) waBtn.href = `https://api.whatsapp.com/send/?text=${encodeURIComponent(`${appShareMsg}\n${appUrl}`)}`;
      if (tgBtn) tgBtn.href = `https://t.me/share/url?url=${encodeURIComponent(appUrl)}&text=${encodeURIComponent(appShareMsg)}`;
      if (xBtn) xBtn.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(appShareMsg)}&url=${encodeURIComponent(appUrl)}`;
      return { dealsUrl, appUrl, appShareMsg };
    };
    updateShareLinks();
    document.getElementById("shareDealsBtn")?.addEventListener("click", async () => {
      const { dealsUrl } = updateShareLinks();
      const text =
        state.lang === "ar"
          ? "تصفح أحدث عروض وتخفيضات Amazon.sa بالريال السعودي على سوق ميكس"
          : "Browse the latest curated Amazon.sa deals in SAR on Souq Mix";
      window.__souqmixTrack?.("share", { channel: "deals_hub" });
      if (navigator.share) {
        try {
          await navigator.share({ title: "سوق ميكس | العروض", text, url: dealsUrl });
          return;
        } catch {}
      }
      copyText(`${text}\n${dealsUrl}`);
    });
    document.getElementById("shareAppWhatsAppBtn")?.addEventListener("click", () => {
      window.__souqmixTrack?.("share", { channel: "app_whatsapp" });
    });
    document.getElementById("shareAppTelegramBtn")?.addEventListener("click", () => {
      window.__souqmixTrack?.("share", { channel: "app_telegram" });
    });
    document.getElementById("shareAppXBtn")?.addEventListener("click", () => {
      window.__souqmixTrack?.("share", { channel: "app_x" });
    });
    document.getElementById("copyAppLinkBtn")?.addEventListener("click", () => {
      const { appUrl } = updateShareLinks();
      window.__souqmixTrack?.("share", { channel: "app_copy" });
      copyText(appUrl);
    });
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  function init() {
    applyLocale();
    if (state.search) {
      const exploreInp = document.getElementById("exploreSearch");
      if (exploreInp) exploreInp.value = state.search;
    }
    switchTab(state.tab, {
      preserveScroll: true,
      scrollToInstall: initialInstallParam === "1"
    });
    bindEvents();
    registerServiceWorker();
    if (pendingDeepProductId && PRODUCTS.some((p) => p.id === pendingDeepProductId)) {
      const targetId = pendingDeepProductId;
      pendingDeepProductId = null;
      openProductSheet(targetId);
    }
    setTimeout(() => {
      window.__souqmixTrack?.("visit", { tab: state.tab });
    }, 120);
    setInterval(() => {
      if (pruneVisibleProductsInPlace(true)) {
        applyLocale();
        renderActiveView();
        if (
          state.openSheetId === "productSheet" &&
          state.activeProductId &&
          !PRODUCTS.some((p) => p.id === state.activeProductId)
        ) {
          closeSheet("productSheet");
        }
      }
    }, 60000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
