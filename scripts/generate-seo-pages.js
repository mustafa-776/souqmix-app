#!/usr/bin/env node
/* ==========================================================================
   Souq Mix — Static SEO Pages, Feeds & Download Hub Generator
   Generates into dist/:
     - robots.txt & IndexNow key file
     - p/<id>.html (64+ product landing pages w/ Product + Breadcrumb JSON-LD)
     - category/<cat>.html (7 category hubs w/ CollectionPage + ItemList JSON-LD)
     - deals.html (active deals hub)
     - download.html (public Android APK + PWA download page w/ SHA-256)
     - sitemap.xml, feed.xml (RSS 2.0), deals.json (JSON Feed 1.1)
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");

const BASE_URL = "https://mustafa-776.github.io/souqmix-app";
const INDEXNOW_KEY = "8832357d560f44809121a02168427286";
const RELEASES_URL = "https://github.com/mustafa-776/souqmix-app/releases";

function escHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escXml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replaceAll("<", "\\u003c");
}

function loadCatalog(catalogPath) {
  const code = fs.readFileSync(catalogPath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "catalog.js" });
  const data = sandbox.window.SOUQMIX_APP_DATA;
  if (!data || !data.config || !Array.isArray(data.products)) {
    throw new Error("Invalid catalog.js structure");
  }
  return data;
}

function isDeal(p) {
  return Boolean(p && (p.deal || (p.originalPrice && Number(p.originalPrice) > Number(p.price))));
}

function isExpired(p, cfg, nowMs) {
  if (!p || cfg.autoDeleteExpiredDeals === false) return false;
  if (!isDeal(p) || !p.expiresAt) return false;
  const exp = Date.parse(p.expiresAt);
  return Number.isFinite(exp) && exp <= nowMs;
}

function formatSar(val) {
  const n = Number(val) || 0;
  return Number.isInteger(n)
    ? `${n.toLocaleString("en-US")} ر.س`
    : `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ر.س`;
}

function discountPct(p) {
  if (!p.originalPrice || Number(p.originalPrice) <= Number(p.price)) return 0;
  return Math.round(((Number(p.originalPrice) - Number(p.price)) / Number(p.originalPrice)) * 100);
}

function amazonUrl(asin, tag) {
  return `https://www.amazon.sa/-/ar/dp/${encodeURIComponent(String(asin || "").trim().toUpperCase())}?tag=${encodeURIComponent(tag)}`;
}

function absoluteImage(img) {
  if (!img) return `${BASE_URL}/assets/img/og-banner.jpg`;
  if (/^https?:\/\//i.test(img)) return img;
  return `${BASE_URL}/${String(img).replace(/^\.?\//, "")}`;
}

function relativeAsset(img, prefix) {
  if (!img) return `${prefix}assets/icons/icon-192.png`;
  if (/^https?:\/\//i.test(img)) return img;
  return `${prefix}${String(img).replace(/^\.?\//, "")}`;
}

const SHARED_CSS = `
:root{--bg:#f5f1eb;--card:#fff;--elevated:#faf8f4;--ink:#121f27;--muted:#58656e;--accent:#e0522d;--accent-dark:#c2401f;--accent-soft:rgba(224,82,45,.11);--ok:#19764c;--ok-soft:rgba(25,118,76,.11);--border:rgba(18,31,39,.1);--r:16px}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--ink);font-family:'IBM Plex Sans Arabic','Plus Jakarta Sans',system-ui,-apple-system,sans-serif;line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
.wrap{width:100%;max-width:1100px;margin:0 auto;padding:0 16px}
.hdr{position:sticky;top:0;z-index:20;background:rgba(245,241,235,.94);backdrop-filter:blur(12px);border-bottom:1px solid var(--border)}
.hdr-in{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:62px;padding:8px 0}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.05rem;white-space:nowrap}
.brand img{width:34px;height:34px;border-radius:10px}
.nav{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.nav a{font-size:.82rem;font-weight:700;padding:6px 11px;border-radius:999px;background:var(--card);border:1px solid var(--border);white-space:nowrap}
.nav a.active,.nav a:hover{border-color:var(--accent);color:var(--accent)}
main{padding:20px 0 48px}
.crumbs{display:flex;flex-wrap:wrap;gap:6px;font-size:.8rem;color:var(--muted);margin-bottom:14px}
.crumbs a:hover{color:var(--accent);text-decoration:underline}
.hero-card{background:var(--card);border:1px solid var(--border);border-radius:20px;padding:20px;display:grid;grid-template-columns:1fr;gap:20px;box-shadow:0 8px 28px rgba(18,31,39,.05)}
@media(min-width:780px){.hero-card{grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);padding:28px}}
.p-media{background:#fff;border:1px solid var(--border);border-radius:16px;padding:18px;display:flex;align-items:center;justify-content:center;min-height:260px}
.p-media img{max-height:340px;width:auto;object-fit:contain}
.pill{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;border-radius:999px;font-size:.76rem;font-weight:700;background:var(--accent-soft);color:var(--accent)}
.pill-ok{background:var(--ok-soft);color:var(--ok)}
.pill-muted{background:var(--elevated);color:var(--muted);border:1px solid var(--border)}
h1{margin:10px 0 8px;font-size:clamp(1.3rem,3vw,1.85rem);line-height:1.35;font-weight:800}
h2{margin:28px 0 12px;font-size:1.2rem;font-weight:800}
.en-title{margin:0 0 12px;font-size:.88rem;color:var(--muted);direction:ltr;text-align:right}
.price-row{display:flex;flex-wrap:wrap;align-items:baseline;gap:10px;margin:14px 0}
.price-now{font-size:1.65rem;font-weight:800;color:var(--ink)}
.price-old{font-size:1rem;color:var(--muted);text-decoration:line-through}
.rating{display:inline-flex;align-items:center;gap:6px;font-size:.9rem;font-weight:700;color:var(--muted)}
.star{color:#e09a1e}
.desc{margin:10px 0 14px;color:#2c3a42;font-size:.95rem}
.hl-list{margin:12px 0 18px;padding:14px 18px;background:var(--elevated);border:1px solid var(--border);border-radius:14px}
.hl-list ul{margin:8px 0 0;padding-right:18px;display:grid;gap:6px;font-size:.9rem}
.cta-col{display:flex;flex-direction:column;gap:10px}
.cta-row{display:flex;flex-wrap:wrap;gap:8px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:12px 18px;border-radius:12px;font-weight:800;font-size:.92rem;border:1px solid transparent;cursor:pointer;text-align:center}
.btn-accent{background:var(--accent);color:#fff}
.btn-accent:hover{background:var(--accent-dark)}
.btn-primary{background:var(--ink);color:#fff}
.btn-sec{background:var(--elevated);color:var(--ink);border-color:var(--border)}
.btn-sec:hover{border-color:var(--accent);color:var(--accent)}
.btn-sm{padding:8px 13px;font-size:.82rem;border-radius:10px}
.btn-block{width:100%}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 18px}
.chip{padding:7px 14px;border-radius:999px;background:var(--card);border:1px solid var(--border);font-size:.82rem;font-weight:700;white-space:nowrap}
.chip.active,.chip:hover{background:var(--ink);color:#fff;border-color:var(--ink)}
.grid{display:grid;grid-template-columns:1fr;gap:14px}
@media(min-width:560px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:900px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:14px;display:flex;flex-direction:column;gap:8px;min-width:0}
.card-img{height:165px;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;padding:10px}
.card-img img{max-height:145px;width:auto;object-fit:contain}
.card-title{margin:0;font-size:.92rem;font-weight:800;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card-foot{margin-top:auto;display:flex;flex-direction:column;gap:8px;padding-top:6px}
.dl-grid{display:grid;grid-template-columns:1fr;gap:14px;margin-top:16px}
@media(min-width:740px){.dl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.box{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:18px}
.screens{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}
@media(min-width:780px){.screens{grid-template-columns:repeat(4,minmax(0,1fr))}}
.screens figure{margin:0;background:var(--card);border:1px solid var(--border);border-radius:14px;padding:8px;overflow:hidden}
.screens img{width:100%;height:auto;border-radius:10px;object-fit:cover}
.screens figcaption{font-size:.76rem;color:var(--muted);margin-top:6px;text-align:center;font-weight:600}
.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.75rem;word-break:break-all;background:var(--elevated);padding:8px 10px;border-radius:10px;border:1px solid var(--border);direction:ltr;text-align:left}
.ftr{border-top:1px solid var(--border);padding:20px 0 36px;color:var(--muted);font-size:.8rem;display:flex;flex-direction:column;gap:8px}
.ftr-links{display:flex;flex-wrap:wrap;gap:12px;font-weight:700}
.ftr-links a:hover{color:var(--accent);text-decoration:underline}
`;

function renderShell({ title, desc, canonical, ogImage, ogType = "website", jsonLdItems = [], prefix = "", activeNav = "", version = "1.5.0", body }) {
  const ldTags = jsonLdItems
    .map((obj) => `<script type="application/ld+json">${safeJsonLd(obj)}</script>`)
    .join("\n  ");
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="theme-color" content="#121f27" />
  <link rel="canonical" href="${escHtml(canonical)}" />
  <link rel="alternate" type="application/rss+xml" title="سوق ميكس — أحدث العروض" href="${BASE_URL}/feed.xml" />
  <link rel="manifest" href="${prefix}manifest.webmanifest" />
  <link rel="icon" href="${prefix}assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="${prefix}assets/icons/apple-touch-icon.png" />
  <meta property="og:type" content="${escHtml(ogType)}" />
  <meta property="og:locale" content="ar_SA" />
  <meta property="og:site_name" content="سوق ميكس | Souq Mix" />
  <meta property="og:url" content="${escHtml(canonical)}" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:image" content="${escHtml(ogImage)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${escHtml(ogImage)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
  ${ldTags}
  <style>${SHARED_CSS}</style>
</head>
<body>
  <header class="hdr">
    <div class="wrap hdr-in">
      <a class="brand" href="${prefix}index.html">
        <img src="${prefix}assets/icons/icon-192.png" alt="سوق ميكس" width="34" height="34" />
        <span>سوق ميكس</span>
      </a>
      <nav class="nav" aria-label="التنقل السريع">
        <a href="${prefix}index.html"${activeNav === "home" ? ' class="active"' : ""}>التطبيق</a>
        <a href="${prefix}deals.html"${activeNav === "deals" ? ' class="active"' : ""}>العروض</a>
        <a href="${prefix}download.html"${activeNav === "download" ? ' class="active"' : ""}>تحميل التطبيق</a>
      </nav>
    </div>
  </header>
  <main class="wrap">
    ${body}
  </main>
  <footer class="wrap ftr">
    <div class="ftr-links">
      <a href="${prefix}index.html">الرئيسية</a>
      <a href="${prefix}deals.html">كل العروض</a>
      <a href="${prefix}download.html">تحميل APK &amp; PWA</a>
      <a href="${prefix}feed.xml">RSS</a>
      <a href="${prefix}sitemap.xml">خريطة الموقع</a>
      <a href="${prefix}deals.json">JSON Feed</a>
    </div>
    <div>© 2026 سوق ميكس · v${escHtml(version)} — بصفتنا شريكًا في برنامج أمازون، قد نحقق عمولة من عمليات الشراء المؤهلة دون أي تكلفة إضافية عليك.</div>
  </footer>
</body>
</html>`;
}

function productCardHtml(p, { prefix, tag, linkPrefix }) {
  const disc = discountPct(p);
  const amz = amazonUrl(p.asin, tag);
  const detailHref = `${linkPrefix}p/${encodeURIComponent(p.id)}.html`;
  return `
    <article class="card">
      <a class="card-img" href="${detailHref}">
        <img src="${escHtml(relativeAsset(p.image, prefix))}" alt="${escHtml(p.title.ar)}" loading="lazy" />
      </a>
      <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        ${disc > 0 ? `<span class="pill">خصم ${disc}%</span>` : ""}
        <span class="rating"><span class="star">★</span> ${Number(p.rating || 4.5).toFixed(1)}</span>
      </div>
      <h3 class="card-title"><a href="${detailHref}">${escHtml(p.title.ar)}</a></h3>
      <div class="card-foot">
        <div class="price-row" style="margin:0;">
          <strong style="font-size:1.12rem;">${escHtml(formatSar(p.price))}</strong>
          ${p.originalPrice && p.originalPrice > p.price ? `<span class="price-old" style="font-size:.82rem;">${escHtml(formatSar(p.originalPrice))}</span>` : ""}
        </div>
        <div class="cta-row">
          <a class="btn btn-sec btn-sm" style="flex:1;" href="${detailHref}">التفاصيل</a>
          <a class="btn btn-accent btn-sm" style="flex:1;" href="${escHtml(amz)}" target="_blank" rel="noopener noreferrer sponsored">أمازون</a>
        </div>
      </div>
    </article>`;
}

function generateSeoPages({ srcDir, distDir }) {
  const catalogPath = path.join(srcDir, "data", "catalog.js");
  const data = loadCatalog(catalogPath);
  const cfg = data.config;
  const tag = String(cfg.affiliateTag || "souqmix-21").trim() || "souqmix-21";
  const version = String(cfg.catalogVersion || cfg.appVersion || "1.5.0");
  const nowMs = Date.now();
  const todayDate = new Date(nowMs).toISOString().slice(0, 10);

  const products = data.products.filter((p) => p && p.id && p.asin && !p.hidden && !isExpired(p, cfg, nowMs));
  const categories = data.categories || [];
  const catMap = new Map(categories.map((c) => [c.id, c]));
  const deals = products
    .filter((p) => isDeal(p))
    .sort((a, b) => (Date.parse(b.addedAt || 0) || 0) - (Date.parse(a.addedAt || 0) || 0));

  fs.mkdirSync(path.join(distDir, "p"), { recursive: true });
  fs.mkdirSync(path.join(distDir, "category"), { recursive: true });

  // 1. robots.txt & IndexNow key file
  fs.writeFileSync(
    path.join(distDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`,
    "utf8"
  );
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), `${INDEXNOW_KEY}\n`, "utf8");

  // 2. Product pages (p/<id>.html)
  for (const p of products) {
    const cat = catMap.get(p.category) || { id: p.category, ar: p.category, en: p.category };
    const disc = discountPct(p);
    const saved = p.originalPrice && p.originalPrice > p.price ? p.originalPrice - p.price : 0;
    const pageUrl = `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`;
    const amz = amazonUrl(p.asin, tag);
    const ogImg = absoluteImage(p.image);
    const waShare = `https://api.whatsapp.com/send/?text=${encodeURIComponent(`${p.title.ar} — ${formatSar(p.price)}${disc > 0 ? ` (خصم ${disc}%)` : ""}\n${pageUrl}`)}`;
    const tgShare = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(`${p.title.ar} — ${formatSar(p.price)}`)}`;

    const related = products
      .filter((o) => o.id !== p.id && o.category === p.category)
      .slice(0, 4);

    const productLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.title.ar,
      alternateName: p.title.en,
      image: [ogImg],
      description: p.description?.ar || p.title.ar,
      sku: p.asin,
      brand: { "@type": "Brand", name: p.title.en?.split(" ")[0] || "Amazon" },
      offers: {
        "@type": "Offer",
        url: amz,
        priceCurrency: "SAR",
        price: Number(p.price).toFixed(2),
        availability: "https://schema.org/InStock",
        priceValidUntil: p.expiresAt ? p.expiresAt.slice(0, 10) : new Date(nowMs + 14 * 86400000).toISOString().slice(0, 10),
        seller: { "@type": "Organization", name: "Amazon.sa" }
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(p.rating || 4.5).toFixed(1),
        reviewCount: Math.max(1, Number(p.reviews) || 100)
      }
    };

    const breadcrumbLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "سوق ميكس", item: `${BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: cat.ar, item: `${BASE_URL}/category/${encodeURIComponent(cat.id)}.html` },
        { "@type": "ListItem", position: 3, name: p.title.ar, item: pageUrl }
      ]
    };

    const highlights = Array.isArray(p.highlights?.ar) ? p.highlights.ar : [];
    const body = `
      <nav class="crumbs" aria-label="مسار التنقل">
        <a href="../index.html">الرئيسية</a><span>/</span>
        <a href="../category/${encodeURIComponent(cat.id)}.html">${escHtml(cat.ar)}</a><span>/</span>
        <span>${escHtml(p.title.ar)}</span>
      </nav>
      <section class="hero-card">
        <div class="p-media">
          <img src="${escHtml(relativeAsset(p.image, "../"))}" alt="${escHtml(p.title.ar)}" />
        </div>
        <div style="min-width:0;">
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
            <a class="pill pill-muted" href="../category/${encodeURIComponent(cat.id)}.html">${escHtml(cat.ar)}</a>
            ${disc > 0 ? `<span class="pill">خصم ${disc}%</span>` : ""}
            <span class="pill pill-ok">ASIN: ${escHtml(p.asin)}</span>
          </div>
          <h1>${escHtml(p.title.ar)}</h1>
          <p class="en-title">${escHtml(p.title.en || "")}</p>
          <div class="rating">
            <span class="star">★</span>
            <strong>${Number(p.rating || 4.5).toFixed(1)}</strong>
            <span>(${Number(p.reviews || 0).toLocaleString("en-US")} تقييم)</span>
          </div>
          <div class="price-row">
            <span class="price-now">${escHtml(formatSar(p.price))}</span>
            ${p.originalPrice && p.originalPrice > p.price ? `<span class="price-old">${escHtml(formatSar(p.originalPrice))}</span>` : ""}
            ${saved > 0 ? `<span class="pill">توفير ${escHtml(formatSar(saved))}</span>` : ""}
          </div>
          <p class="desc">${escHtml(p.description?.ar || "")}</p>
          ${highlights.length ? `<div class="hl-list"><strong>لماذا اخترناه؟</strong><ul>${highlights.map((h) => `<li>${escHtml(h)}</li>`).join("")}</ul></div>` : ""}
          <div class="cta-col">
            <a class="btn btn-accent btn-block" href="${escHtml(amz)}" target="_blank" rel="noopener noreferrer sponsored">عرض وشراء من Amazon.sa</a>
            <div class="cta-row">
              <a class="btn btn-primary btn-sm" style="flex:1;" href="../?product=${encodeURIComponent(p.id)}">فتح داخل التطبيق والمقارنة</a>
              <a class="btn btn-sec btn-sm" href="${escHtml(waShare)}" target="_blank" rel="noopener noreferrer">واتساب</a>
              <a class="btn btn-sec btn-sm" href="${escHtml(tgShare)}" target="_blank" rel="noopener noreferrer">تيليجرام</a>
            </div>
          </div>
        </div>
      </section>
      ${
        related.length
          ? `<h2>منتجات مشابهة في قسم ${escHtml(cat.ar)}</h2><div class="grid">${related
              .map((r) => productCardHtml(r, { prefix: "../", tag, linkPrefix: "../" }))
              .join("")}</div>`
          : ""
      }`;

    const html = renderShell({
      title: `${p.title.ar} | ${formatSar(p.price)} — سوق ميكس`,
      desc: `${p.description?.ar || p.title.ar} — السعر الحالي ${formatSar(p.price)} على Amazon.sa.`,
      canonical: pageUrl,
      ogImage: ogImg,
      ogType: "product",
      jsonLdItems: [productLd, breadcrumbLd],
      prefix: "../",
      version,
      body
    });
    fs.writeFileSync(path.join(distDir, "p", `${p.id}.html`), html, "utf8");
  }

  // 3. Category pages (category/<cat>.html)
  const catChips = (activeId, prefix) =>
    `<div class="chips"><a class="chip${activeId === "deals" ? " active" : ""}" href="${prefix}deals.html">كل العروض (${deals.length})</a>${categories
      .map(
        (c) =>
          `<a class="chip${activeId === c.id ? " active" : ""}" href="${prefix}category/${encodeURIComponent(c.id)}.html">${escHtml(c.ar)}</a>`
      )
      .join("")}</div>`;

  for (const cat of categories) {
    const items = products.filter((p) => p.category === cat.id);
    const pageUrl = `${BASE_URL}/category/${encodeURIComponent(cat.id)}.html`;
    const listLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `قسم ${cat.ar} — سوق ميكس`,
      url: pageUrl,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.title.ar,
          url: `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`
        }))
      }
    };
    const body = `
      <nav class="crumbs"><a href="../index.html">الرئيسية</a><span>/</span><span>${escHtml(cat.ar)}</span></nav>
      <h1>قسم ${escHtml(cat.ar)} (${escHtml(cat.en)})</h1>
      <p class="desc">${items.length} منتجًا وعرضًا مختارًا بعناية مع روابط مباشرة إلى Amazon.sa بالريال السعودي.</p>
      ${catChips(cat.id, "../")}
      <div class="grid">${items.map((p) => productCardHtml(p, { prefix: "../", tag, linkPrefix: "../" })).join("")}</div>
      <div style="margin-top:24px;text-align:center;">
        <a class="btn btn-primary" href="../?cat=${encodeURIComponent(cat.id)}">تصفح ${escHtml(cat.ar)} داخل التطبيق التفاعلي</a>
      </div>`;

    const html = renderShell({
      title: `عروض ومنتجات ${cat.ar} في Amazon.sa | سوق ميكس`,
      desc: `أفضل ${items.length} منتج وعرض في قسم ${cat.ar} من أمازون السعودية بالريال السعودي مع مقارنة الأسعار والتقييمات.`,
      canonical: pageUrl,
      ogImage: `${BASE_URL}/assets/img/og-banner.jpg`,
      jsonLdItems: [listLd],
      prefix: "../",
      version,
      body
    });
    fs.writeFileSync(path.join(distDir, "category", `${cat.id}.html`), html, "utf8");
  }

  // 4. Deals hub (deals.html)
  const dealsUrl = `${BASE_URL}/deals.html`;
  const totalSavings = Math.round(
    deals.reduce((sum, p) => sum + (p.originalPrice && p.originalPrice > p.price ? p.originalPrice - p.price : 0), 0)
  );
  const dealsLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "أحدث عروض وتخفيضات Amazon.sa — سوق ميكس",
    url: dealsUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: deals.length,
      itemListElement: deals.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.title.ar,
        url: `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`
      }))
    }
  };
  const dealsBody = `
    <nav class="crumbs"><a href="index.html">الرئيسية</a><span>/</span><span>العروض</span></nav>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <h1>أحدث عروض وتخفيضات Amazon.sa</h1>
        <p class="desc">${deals.length} عرضًا نشطًا بإجمالي توفير يتجاوز <strong>${totalSavings.toLocaleString("en-US")} ر.س</strong> — محدّث تلقائيًا كل 6 ساعات.</p>
      </div>
      <a class="btn btn-sec btn-sm" href="feed.xml">اشتراك RSS</a>
    </div>
    ${catChips("deals", "")}
    <div class="grid">${deals.map((p) => productCardHtml(p, { prefix: "", tag, linkPrefix: "" })).join("")}</div>`;
  fs.writeFileSync(
    path.join(distDir, "deals.html"),
    renderShell({
      title: `عروض وتخفيضات Amazon.sa (${deals.length} عرض) | سوق ميكس`,
      desc: `تصفح ${deals.length} عرضًا نشطًا من أمازون السعودية بإجمالي توفير ${totalSavings.toLocaleString("en-US")} ر.س مع مقارنة الأسعار والتقييمات.`,
      canonical: dealsUrl,
      ogImage: `${BASE_URL}/assets/img/og-banner.jpg`,
      jsonLdItems: [dealsLd],
      prefix: "",
      activeNav: "deals",
      version,
      body: dealsBody
    }),
    "utf8"
  );

  // 5. Public Download page (download.html)
  const apkSrc = path.join(srcDir, "downloads", "souqmix-android.apk");
  let apkSha256 = "غير متوفر";
  let apkSizeMb = "3.2";
  if (fs.existsSync(apkSrc)) {
    const buf = fs.readFileSync(apkSrc);
    apkSha256 = crypto.createHash("sha256").update(buf).digest("hex");
    apkSizeMb = (buf.length / (1024 * 1024)).toFixed(1);
  }
  const downloadUrl = `${BASE_URL}/download.html`;
  const shareDownloadWa = `https://api.whatsapp.com/send/?text=${encodeURIComponent(`حمّل تطبيق سوق ميكس لأفضل عروض Amazon.sa بالريال السعودي (${products.length} منتج وعرض):\n${downloadUrl}`)}`;
  const shareDownloadTg = `https://t.me/share/url?url=${encodeURIComponent(downloadUrl)}&text=${encodeURIComponent("حمّل تطبيق سوق ميكس — عروض Amazon.sa بالريال السعودي")}`;
  const shareDownloadX = `https://twitter.com/intent/tweet?text=${encodeURIComponent("حمّل تطبيق سوق ميكس لأفضل عروض ومقارنات Amazon.sa بالريال السعودي")}&url=${encodeURIComponent(downloadUrl)}`;
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "سوق ميكس | Souq Mix",
    operatingSystem: "Android, iOS, Web (PWA)",
    applicationCategory: "ShoppingApplication",
    softwareVersion: version,
    offers: { "@type": "Offer", price: "0", priceCurrency: "SAR" },
    downloadUrl: `${BASE_URL}/downloads/souqmix-android.apk`,
    url: BASE_URL,
    screenshot: `${BASE_URL}/assets/img/screens/phone-01-home-ar.png`
  };
  const downloadBody = `
    <nav class="crumbs"><a href="index.html">الرئيسية</a><span>/</span><span>تحميل التطبيق</span></nav>
    <section class="hero-card" style="grid-template-columns:1fr;">
      <div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <span class="pill pill-ok">إصدار v${escHtml(version)}</span>
          <span class="pill pill-muted">مجاني تمامًا</span>
          <span class="pill">${products.length} منتج وعرض</span>
        </div>
        <h1>حمّل تطبيق سوق ميكس على جوالك</h1>
        <p class="desc">تصفح أحدث اختيارات وعروض Amazon.sa بالريال السعودي مع المقارنة الذكية والمفضلة والعمل دون اتصال — متاح فورًا لـ Android وiPhone.</p>
        <div class="cta-row">
          <a class="btn btn-accent" href="downloads/souqmix-android.apk" download="souqmix-android.apk">تحميل APK للأندرويد (${apkSizeMb} MB)</a>
          <a class="btn btn-primary" href="./?install=1">تثبيت على iPhone / PWA</a>
          <a class="btn btn-sec" href="${RELEASES_URL}" target="_blank" rel="noopener noreferrer">الإصدارات الرسمية (GitHub) ↗</a>
        </div>
      </div>
    </section>
    <div class="dl-grid">
      <div class="box">
        <h2 style="margin-top:0;">تطبيق أندرويد (APK رسمي موقّع)</h2>
        <p class="desc">يعمل على Android 7.0+ ويدعم زر الرجوع الأصلي والتحديث التلقائي للكتالوج.</p>
        <div style="font-size:.82rem;font-weight:700;margin-bottom:6px;">بصمة التحقق (SHA-256):</div>
        <div class="mono">${escHtml(apkSha256)}</div>
      </div>
      <div class="box">
        <h2 style="margin-top:0;">التثبيت على iPhone / iPad (Safari)</h2>
        <ol style="margin:0;padding-right:18px;font-size:.9rem;display:grid;gap:6px;">
          <li>افتح <a href="./?install=1" style="color:var(--accent);text-decoration:underline;font-weight:700;">التطبيق في Safari</a>.</li>
          <li>اضغط زر المشاركة ثم اختر «إضافة إلى الشاشة الرئيسية».</li>
          <li>يعمل التطبيق فورًا بأيقونة مستقلة ودون الحاجة لمتجر.</li>
        </ol>
        <div class="cta-row" style="margin-top:14px;">
          <a class="btn btn-sec btn-sm" href="${escHtml(shareDownloadWa)}" target="_blank" rel="noopener noreferrer">شارك واتساب</a>
          <a class="btn btn-sec btn-sm" href="${escHtml(shareDownloadTg)}" target="_blank" rel="noopener noreferrer">تيليجرام</a>
          <a class="btn btn-sec btn-sm" href="${escHtml(shareDownloadX)}" target="_blank" rel="noopener noreferrer">𝕏 إكس</a>
        </div>
      </div>
    </div>
    <h2>لقطات من داخل التطبيق</h2>
    <div class="screens">
      <figure><img src="assets/img/screens/phone-01-home-ar.png" alt="الصفحة الرئيسية لتطبيق سوق ميكس" loading="lazy" /><figcaption>الرئيسية ومختارات اليوم</figcaption></figure>
      <figure><img src="assets/img/screens/phone-02-deals-ar.png" alt="قسم العروض والتخفيضات" loading="lazy" /><figcaption>أبرز العروض والتخفيضات</figcaption></figure>
      <figure><img src="assets/img/screens/phone-03-product-sheet-ar.png" alt="صفحة تفاصيل المنتج" loading="lazy" /><figcaption>تفاصيل المنتج والمقارنة</figcaption></figure>
      <figure><img src="assets/img/screens/tablet-01-explore-ar.png" alt="كتالوج سوق ميكس على الأجهزة اللوحية" loading="lazy" /><figcaption>الكتالوج على التابلت والويب</figcaption></figure>
    </div>`;
  fs.writeFileSync(
    path.join(distDir, "download.html"),
    renderShell({
      title: `تحميل تطبيق سوق ميكس (Android APK & iPhone PWA) | v${version}`,
      desc: `حمّل تطبيق سوق ميكس مجانًا لمتابعة ${products.length} منتجًا وعرضًا من Amazon.sa بالريال السعودي. APK مباشر للأندرويد وتثبيت فوري للآيفون.`,
      canonical: downloadUrl,
      ogImage: `${BASE_URL}/assets/img/screens/phone-01-home-ar.png`,
      jsonLdItems: [appLd],
      prefix: "",
      activeNav: "download",
      version,
      body: downloadBody
    }),
    "utf8"
  );

  // 6. sitemap.xml
  const sitemapEntries = [
    { loc: `${BASE_URL}/`, priority: "1.0", changefreq: "daily" },
    { loc: dealsUrl, priority: "0.9", changefreq: "daily" },
    { loc: downloadUrl, priority: "0.9", changefreq: "weekly" },
    ...categories.map((c) => ({
      loc: `${BASE_URL}/category/${encodeURIComponent(c.id)}.html`,
      priority: "0.8",
      changefreq: "daily"
    })),
    ...products.map((p) => ({
      loc: `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`,
      lastmod: (p.addedAt || todayDate).slice(0, 10),
      priority: p.featured ? "0.8" : "0.7",
      changefreq: "weekly"
    }))
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
    .map(
      (e) =>
        `  <url><loc>${escXml(e.loc)}</loc><lastmod>${escXml(e.lastmod || todayDate)}</lastmod><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`
    )
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  // 7. feed.xml (RSS 2.0 — latest 30 deals)
  const latestDeals = deals.slice(0, 30);
  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>سوق ميكس | أحدث عروض Amazon.sa</title>\n    <link>${BASE_URL}/</link>\n    <description>أحدث التخفيضات والعروض المختارة من أمازون السعودية بالريال السعودي.</description>\n    <language>ar</language>\n    <lastBuildDate>${new Date(nowMs).toUTCString()}</lastBuildDate>\n    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml" />\n${latestDeals
    .map((p) => {
      const disc = discountPct(p);
      const url = `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`;
      const pub = new Date(Date.parse(p.addedAt || "") || nowMs).toUTCString();
      return `    <item>\n      <title>${escXml(`${p.title.ar} — ${formatSar(p.price)}${disc > 0 ? ` (خصم ${disc}%)` : ""}`)}</title>\n      <link>${escXml(url)}</link>\n      <guid isPermaLink="true">${escXml(url)}</guid>\n      <pubDate>${pub}</pubDate>\n      <description>${escXml(p.description?.ar || p.title.ar)}</description>\n    </item>`;
    })
    .join("\n")}\n  </channel>\n</rss>\n`;
  fs.writeFileSync(path.join(distDir, "feed.xml"), rssXml, "utf8");

  // 8. deals.json (JSON Feed 1.1)
  const jsonFeed = {
    version: "https://jsonfeed.org/version/1.1",
    title: "سوق ميكس | Souq Mix Deals",
    home_page_url: `${BASE_URL}/`,
    feed_url: `${BASE_URL}/deals.json`,
    description: "Curated Amazon.sa deals priced in SAR.",
    language: "ar",
    items: latestDeals.map((p) => ({
      id: p.id,
      url: `${BASE_URL}/p/${encodeURIComponent(p.id)}.html`,
      external_url: amazonUrl(p.asin, tag),
      title: `${p.title.ar} — ${formatSar(p.price)}`,
      content_text: p.description?.ar || p.title.ar,
      image: absoluteImage(p.image),
      date_published: p.addedAt || new Date(nowMs).toISOString(),
      tags: [p.category, `discount-${discountPct(p)}`],
      _souqmix: {
        asin: p.asin,
        price: p.price,
        originalPrice: p.originalPrice || null,
        currency: "SAR",
        affiliateTag: tag,
        expiresAt: p.expiresAt || null
      }
    }))
  };
  fs.writeFileSync(path.join(distDir, "deals.json"), JSON.stringify(jsonFeed, null, 2) + "\n", "utf8");

  return {
    productPages: products.length,
    categoryPages: categories.length,
    dealsCount: deals.length,
    sitemapUrls: sitemapEntries.length,
    apkSha256
  };
}

if (require.main === module) {
  const ROOT = path.resolve(__dirname, "..");
  const summary = generateSeoPages({
    srcDir: path.join(ROOT, "public"),
    distDir: path.join(ROOT, "dist")
  });
  console.log(JSON.stringify(summary, null, 2));
}

module.exports = { generateSeoPages, BASE_URL, INDEXNOW_KEY };
