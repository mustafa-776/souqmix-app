/* ==========================================================================
   Souq Mix App (سوق ميكس) — Zero-Dependency Production Node.js 22 Server
   Serves the PWA with Gzip + Cache headers + REST API + Android APK download
   Cloud Run ready: binds 0.0.0.0 on process.env.PORT || 8080
   ========================================================================== */

"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const vm = require("node:vm");

const PORT = Number(process.env.PORT) || 8080;
const HOST = "0.0.0.0";
const PUBLIC_DIR = path.resolve(__dirname, "public");
const DIST_DIR = path.resolve(__dirname, "dist");
const DATA_STORE_DIR = process.env.SOUQMIX_DATA_DIR || "/tmp/souqmix-app-data";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".apk": "application/vnd.android.package-archive"
};

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".json", ".xml", ".txt", ".webmanifest", ".svg"]);

function loadCatalogData() {
  const catalogPath = path.join(PUBLIC_DIR, "data", "catalog.js");
  const code = fs.readFileSync(catalogPath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "catalog.js" });
  return sandbox.window.SOUQMIX_APP_DATA;
}

const APP_DATA = loadCatalogData();

function ensureStoreFile(filename) {
  fs.mkdirSync(DATA_STORE_DIR, { recursive: true });
  const filePath = path.join(DATA_STORE_DIR, filename);
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]\n", "utf8");
  return filePath;
}

function readJsonArray(filename) {
  try {
    const filePath = ensureStoreFile(filename);
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeJsonArray(filename, arr) {
  const filePath = ensureStoreFile(filename);
  fs.writeFileSync(filePath, JSON.stringify(arr, null, 2) + "\n", "utf8");
}

function sendJson(res, status, obj) {
  const body = Buffer.from(JSON.stringify(obj), "utf8");
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Content-Length": body.length
  });
  res.end(body);
}

function readBody(req, maxBytes = 16384) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

function readJsonFile(filename, fallback) {
  try {
    fs.mkdirSync(DATA_STORE_DIR, { recursive: true });
    const filePath = path.join(DATA_STORE_DIR, filename);
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJsonFile(filename, value) {
  fs.mkdirSync(DATA_STORE_DIR, { recursive: true });
  const filePath = path.join(DATA_STORE_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2) + "\n", "utf8");
}

function isExpiredDeal(p, cfg, nowMs = Date.now()) {
  if (!p || (cfg && cfg.autoDeleteExpiredDeals === false)) return false;
  const isDeal = Boolean(p.deal || (p.originalPrice && Number(p.originalPrice) > Number(p.price)));
  if (!isDeal || !p.expiresAt) return false;
  const exp = Date.parse(p.expiresAt);
  return Number.isFinite(exp) && exp <= nowMs;
}

function getEffectiveCatalog() {
  const override = readJsonFile("catalog-override.json", null);
  if (override && Array.isArray(override.products)) {
    const effConfig = { ...APP_DATA.config, ...(override.config || {}) };
    let products = override.products;
    if (effConfig.autoDeleteExpiredDeals !== false) {
      const cleaned = products.filter((p) => !isExpiredDeal(p, effConfig));
      if (cleaned.length !== products.length) {
        const purgedCount = products.length - cleaned.length;
        const expiredTitles = products
          .filter((p) => isExpiredDeal(p, effConfig))
          .slice(0, 4)
          .map((p) => p.title?.ar || p.title?.en || p.id);
        effConfig.lastPurgeSummary = {
          count: purgedCount,
          titles: expiredTitles,
          purgedAt: new Date().toISOString()
        };
        products = cleaned;
        writeJsonFile("catalog-override.json", {
          config: effConfig,
          products,
          updatedAt: new Date().toISOString()
        });
      }
    }
    return {
      customized: true,
      config: effConfig,
      categories: APP_DATA.categories,
      products,
      updatedAt: override.updatedAt || null
    };
  }
  return {
    customized: false,
    config: APP_DATA.config,
    categories: APP_DATA.categories,
    products: APP_DATA.products.filter((p) => !isExpiredDeal(p, APP_DATA.config)),
    updatedAt: null
  };
}

function handleApi(req, res, url) {
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/health") {
    const cat = getEffectiveCatalog();
    return sendJson(res, 200, {
      status: "ok",
      app: "souqmix-app",
      version: cat.config.appVersion,
      productsCount: cat.products.length,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === "GET" && pathname === "/api/catalog") {
    return sendJson(res, 200, getEffectiveCatalog());
  }

  if (req.method === "GET" && pathname === "/api/products") {
    const cat = getEffectiveCatalog();
    const category = (url.searchParams.get("category") || "").trim().toLowerCase();
    const dealsOnly = url.searchParams.get("deals") === "1";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();

    let items = cat.products.filter((p) => !p.hidden && !isExpiredDeal(p, cat.config));
    if (category && category !== "all") {
      items = items.filter((p) => p.category === category);
    }
    if (dealsOnly) {
      items = items.filter((p) => p.deal || (p.originalPrice && p.originalPrice > p.price));
    }
    if (q) {
      items = items.filter((p) =>
        [p.title.ar, p.title.en, p.description.ar, p.description.en, p.category]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    return sendJson(res, 200, {
      count: items.length,
      currency: "SAR",
      affiliateTag: cat.config.affiliateTag,
      categories: cat.categories,
      products: items
    });
  }

  if (req.method === "POST" && pathname === "/api/analytics/event") {
    const allowedTypes = new Set([
      "visit", "product_view", "amazon_click", "search",
      "favorite", "compare", "share", "pwa_install"
    ]);
    return readBody(req)
      .then((body) => {
        const type = String(body.type || "").trim();
        if (!allowedTypes.has(type)) {
          return sendJson(res, 400, { ok: false, error: "Unsupported event type" });
        }
        const events = readJsonArray("analytics-events.json");
        const ev = {
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type,
          createdAt: typeof body.createdAt === "string" ? body.createdAt : new Date().toISOString(),
          day: typeof body.day === "string" ? body.day.slice(0, 10) : new Date().toISOString().slice(0, 10),
          device: ["iOS", "Android", "Desktop"].includes(body.device) ? body.device : "Desktop",
          lang: body.lang === "en" ? "en" : "ar"
        };
        if (body.productId) ev.productId = String(body.productId).slice(0, 100);
        if (body.asin) ev.asin = String(body.asin).slice(0, 32);
        if (body.title) ev.title = String(body.title).slice(0, 180);
        if (body.category) ev.category = String(body.category).slice(0, 60);
        if (typeof body.query === "string") ev.query = body.query.trim().slice(0, 120);
        if (typeof body.resultsCount === "number") ev.resultsCount = body.resultsCount;
        events.push(ev);
        if (events.length > 2000) events.splice(0, events.length - 2000);
        writeJsonArray("analytics-events.json", events);
        return sendJson(res, 200, { ok: true, id: ev.id });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  if (req.method === "GET" && pathname === "/api/admin/overview") {
    const cat = getEffectiveCatalog();
    const events = readJsonArray("analytics-events.json").slice().reverse();
    const suggestions = readJsonArray("suggestions.json")
      .map((s, idx) => ({ id: s.id || `sug-${idx}`, status: s.status || "new", ...s }))
      .reverse();
    const subscribers = readJsonArray("subscribers.json")
      .map((s, idx) => ({ id: s.id || `sub-${idx}`, ...s }))
      .reverse();
    return sendJson(res, 200, {
      ok: true,
      customized: cat.customized,
      config: cat.config,
      products: cat.products,
      updatedAt: cat.updatedAt,
      events,
      suggestions,
      subscribers
    });
  }

  if (req.method === "PUT" && pathname === "/api/admin/catalog") {
    return readBody(req, 2 * 1024 * 1024)
      .then((body) => {
        if (!Array.isArray(body.products)) {
          return sendJson(res, 400, { ok: false, error: "Products array required" });
        }
        const saved = {
          config: { ...APP_DATA.config, ...(body.config || {}) },
          products: body.products,
          updatedAt: new Date().toISOString()
        };
        writeJsonFile("catalog-override.json", saved);
        return sendJson(res, 200, { ok: true, count: saved.products.length, updatedAt: saved.updatedAt });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  if (req.method === "PATCH" && pathname === "/api/admin/suggestions") {
    return readBody(req)
      .then((body) => {
        const id = String(body.id || "");
        const status = String(body.status || "reviewed");
        const list = readJsonArray("suggestions.json").map((s, idx) => ({
          id: s.id || `sug-${idx}`,
          status: s.status || "new",
          ...s
        }));
        const target = list.find((s) => s.id === id);
        if (!target) return sendJson(res, 404, { ok: false, error: "Suggestion not found" });
        target.status = status;
        writeJsonArray("suggestions.json", list);
        return sendJson(res, 200, { ok: true });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  if (req.method === "DELETE" && pathname === "/api/admin/item") {
    return readBody(req)
      .then((body) => {
        const col = body.collection === "subscribers" ? "subscribers" : "suggestions";
        const filename = col === "subscribers" ? "subscribers.json" : "suggestions.json";
        const prefix = col === "subscribers" ? "sub" : "sug";
        const id = String(body.id || "");
        const list = readJsonArray(filename).map((item, idx) => ({
          id: item.id || `${prefix}-${idx}`,
          ...item
        }));
        const filtered = list.filter((item) => item.id !== id);
        writeJsonArray(filename, filtered);
        return sendJson(res, 200, { ok: true, remaining: filtered.length });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  if (req.method === "POST" && pathname === "/api/subscribe") {
    return readBody(req)
      .then((body) => {
        const email = String(body.email || "").trim().toLowerCase();
        const lang = body.lang === "en" ? "en" : "ar";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return sendJson(res, 400, { ok: false, error: "Invalid email address" });
        }
        const subs = readJsonArray("subscribers.json");
        if (!subs.some((s) => s.email === email)) {
          subs.push({
            id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            email,
            lang,
            createdAt: new Date().toISOString()
          });
          writeJsonArray("subscribers.json", subs);
        }
        return sendJson(res, 200, { ok: true, email, totalSubscribers: subs.length });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  if (req.method === "POST" && pathname === "/api/suggest") {
    return readBody(req)
      .then((body) => {
        const productQuery = String(body.productQuery || "").trim().slice(0, 300);
        const email = String(body.email || "").trim().toLowerCase().slice(0, 160);
        const lang = body.lang === "en" ? "en" : "ar";
        if (productQuery.length < 2) {
          return sendJson(res, 400, { ok: false, error: "Product query is required" });
        }
        const suggestions = readJsonArray("suggestions.json");
        suggestions.push({
          id: `sug-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          productQuery,
          email,
          lang,
          status: "new",
          createdAt: new Date().toISOString()
        });
        writeJsonArray("suggestions.json", suggestions);
        return sendJson(res, 200, { ok: true, totalSuggestions: suggestions.length });
      })
      .catch((err) => sendJson(res, 400, { ok: false, error: err.message }));
  }

  return sendJson(res, 404, { ok: false, error: "Not found" });
}

function serveFile(req, res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || "application/octet-stream";

  const headers = {
    "Content-Type": mime,
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  };

  if (ext === ".apk") {
    headers["Content-Disposition"] = `attachment; filename="${path.basename(filePath)}"`;
    headers["Cache-Control"] = "public, max-age=3600";
  } else if (ext === ".html" || path.basename(filePath) === "sw.js") {
    headers["Cache-Control"] = "no-cache";
  } else {
    headers["Cache-Control"] = "public, max-age=86400";
  }

  const stat = fs.statSync(filePath);
  if (req.method === "HEAD") {
    headers["Content-Length"] = stat.size;
    res.writeHead(200, headers);
    return res.end();
  }

  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  if (COMPRESSIBLE.has(ext) && acceptEncoding.includes("gzip")) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(200, headers);
    return fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
  }

  headers["Content-Length"] = stat.size;
  res.writeHead(200, headers);
  return fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (url.pathname.startsWith("/api/")) {
    return handleApi(req, res, url);
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  let relPath = decodeURIComponent(url.pathname);
  if (relPath === "/") relPath = "/index.html";

  // Strictly block path traversal in PUBLIC_DIR
  const resolved = path.resolve(PUBLIC_DIR, "." + relPath);
  if (!resolved.startsWith(PUBLIC_DIR + path.sep) && resolved !== path.join(PUBLIC_DIR, "index.html")) {
    return sendJson(res, 403, { ok: false, error: "Forbidden" });
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    return serveFile(req, res, resolved);
  }

  // Fallback to built dist/ for generated SEO pages, sitemap, RSS, JSON feeds
  const resolvedDist = path.resolve(DIST_DIR, "." + relPath);
  if (resolvedDist.startsWith(DIST_DIR + path.sep) && fs.existsSync(resolvedDist) && fs.statSync(resolvedDist).isFile()) {
    return serveFile(req, res, resolvedDist);
  }

  // Missing explicit assets / downloads return real 404
  if (relPath.startsWith("/assets/") || relPath.startsWith("/downloads/") || path.extname(relPath)) {
    return sendJson(res, 404, { ok: false, error: "File not found" });
  }

  // SPA fallback for client routes
  return serveFile(req, res, path.join(PUBLIC_DIR, "index.html"));
});

server.listen(PORT, HOST, () => {
  console.log(`Souq Mix App server running at http://${HOST}:${PORT} (products=${APP_DATA.products.length})`);
});
