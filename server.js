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
const DATA_STORE_DIR = process.env.SOUQMIX_DATA_DIR || "/tmp/souqmix-app-data";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".apk": "application/vnd.android.package-archive"
};

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".json", ".webmanifest", ".svg"]);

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

function handleApi(req, res, url) {
  const pathname = url.pathname;

  if (req.method === "GET" && pathname === "/api/health") {
    return sendJson(res, 200, {
      status: "ok",
      app: "souqmix-app",
      version: APP_DATA.config.appVersion,
      productsCount: APP_DATA.products.length,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === "GET" && pathname === "/api/products") {
    const category = (url.searchParams.get("category") || "").trim().toLowerCase();
    const dealsOnly = url.searchParams.get("deals") === "1";
    const q = (url.searchParams.get("q") || "").trim().toLowerCase();

    let items = APP_DATA.products.slice();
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
      affiliateTag: APP_DATA.config.affiliateTag,
      categories: APP_DATA.categories,
      products: items
    });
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
          subs.push({ email, lang, createdAt: new Date().toISOString() });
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
        suggestions.push({ productQuery, email, lang, createdAt: new Date().toISOString() });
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

  // Strictly block path traversal
  const resolved = path.resolve(PUBLIC_DIR, "." + relPath);
  if (!resolved.startsWith(PUBLIC_DIR + path.sep) && resolved !== path.join(PUBLIC_DIR, "index.html")) {
    return sendJson(res, 403, { ok: false, error: "Forbidden" });
  }

  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    return serveFile(req, res, resolved);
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
