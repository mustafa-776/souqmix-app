#!/usr/bin/env node
/* ==========================================================================
   Souq Mix — Autonomous Catalog Audit, Expired-Deal Purge, Auto-Drip & Health
   Usage:
     node scripts/maintain-catalog.js                        # Audit only
     node scripts/maintain-catalog.js --write                # Purge expired
     node scripts/maintain-catalog.js --write --auto-add --max-add=2 --check-images
     node scripts/maintain-catalog.js --check-images --write-health
   Never uses JSON.stringify on catalog.js so i18n helper functions remain intact.
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const CATALOG_PATH = process.env.CATALOG_PATH_OVERRIDE
  ? path.resolve(process.env.CATALOG_PATH_OVERRIDE)
  : path.resolve(__dirname, "..", "public", "data", "catalog.js");
const POOL_PATH = process.env.POOL_PATH_OVERRIDE
  ? path.resolve(process.env.POOL_PATH_OVERRIDE)
  : path.resolve(__dirname, "discovery-pool.json");
const HEALTH_PATH = process.env.HEALTH_PATH_OVERRIDE
  ? path.resolve(process.env.HEALTH_PATH_OVERRIDE)
  : path.resolve(__dirname, "..", "public", "data", "health-status.json");

const ARGS = process.argv.slice(2);
const SHOULD_WRITE = ARGS.includes("--write");
const AUTO_ADD = ARGS.includes("--auto-add");
const CHECK_IMAGES = ARGS.includes("--check-images");
const WRITE_HEALTH = ARGS.includes("--write-health") || SHOULD_WRITE;
const MAX_ADD_ARG = ARGS.find((a) => a.startsWith("--max-add="));
const MAX_ADD = MAX_ADD_ARG ? Math.max(0, parseInt(MAX_ADD_ARG.split("=")[1], 10) || 2) : 2;
const NOW_MS = Date.now();
const NOW_ISO = new Date(NOW_MS).toISOString().replace(/\.\d{3}Z$/, "Z");

function loadCatalog(code) {
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: "catalog.js" });
  const data = sandbox.window.SOUQMIX_APP_DATA;
  if (!data || !data.config || !Array.isArray(data.products) || !data.i18n) {
    throw new Error("Invalid SOUQMIX_APP_DATA structure in catalog.js");
  }
  return data;
}

function isDeal(p) {
  return Boolean(p && (p.deal || (p.originalPrice && Number(p.originalPrice) > Number(p.price))));
}

function isExpiredDeal(p, cfg, nowMs = NOW_MS) {
  if (!p || cfg.autoDeleteExpiredDeals === false) return false;
  if (!isDeal(p) || !p.expiresAt) return false;
  const exp = Date.parse(p.expiresAt);
  return Number.isFinite(exp) && exp <= nowMs;
}

function bumpPatchVersion(ver) {
  const parts = String(ver || "1.0.0").split(".").map((n) => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  parts[2] += 1;
  return `${parts[0]}.${parts[1]}.${parts[2]}`;
}

function applyVersionBump(src, nextVersion) {
  let out = src;
  out = out.replace(/(appVersion\s*:\s*["'])([^"']+)(["'])/, `$1${nextVersion}$3`);
  out = out.replace(/(catalogVersion\s*:\s*["'])([^"']+)(["'])/, `$1${nextVersion}$3`);
  out = out.replace(/(footerCopyright\s*:\s*["']©\s*\d{4}\s*سوق ميكس\s*·\s*v)([^"']+)(["'])/, `$1${nextVersion}$3`);
  out = out.replace(/(footerCopyright\s*:\s*["']©\s*\d{4}\s*Souq Mix\s*·\s*v)([^"']+)(["'])/, `$1${nextVersion}$3`);
  return out;
}

function updateExploreSubCounts(src, totalProducts) {
  let out = src;
  out = out.replace(
    /(exploreSub\s*:\s*["'])\d+(\s+منتجًا وعرضًا منقّحًا ومرتبطًا مباشرة بصفحات Amazon\.sa\.["'])/,
    `$1${totalProducts}$2`
  );
  out = out.replace(
    /(exploreSub\s*:\s*["'])\d+(\s+curated products and deals linked directly to Amazon\.sa\.["'])/,
    `$1${totalProducts}$2`
  );
  return out;
}

function formatProductLiteral(product) {
  const jsonLines = JSON.stringify(product, null, 2).split("\n");
  return jsonLines
    .map((line) => {
      // Convert double-quoted JS identifier keys to unquoted keys matching catalog.js style
      const unquoted = line.replace(/^(\s*)"([a-zA-Z_][a-zA-Z0-9_]*)"\s*:/, "$1$2:");
      return "    " + unquoted;
    })
    .join("\n");
}

function insertProductsAtStart(src, newProducts) {
  if (!newProducts.length) return src;
  const match = src.match(/products:\s*\[\r?\n/);
  if (!match || match.index === undefined) {
    throw new Error("Could not locate `products: [` in catalog.js");
  }
  const insertAt = match.index + match[0].length;
  const blocks = newProducts.map((p) => `${formatProductLiteral(p)},`).join("\n") + "\n";
  return src.slice(0, insertAt) + blocks + src.slice(insertAt);
}

/**
 * Removes specific product object literals from `products: [ ... ]` textually
 * by tracking brace depth and skipping JS string literals. Preserves all
 * comments, formatting, and arrow functions inside `i18n`.
 */
function removeProductObjectsById(src, idsToRemove) {
  const marker = "products: [";
  const markerIdx = src.indexOf(marker);
  if (markerIdx === -1) throw new Error("Could not locate `products: [` in catalog.js");

  const arrStart = markerIdx + marker.length - 1;
  let i = arrStart + 1;
  let inStr = null;
  let escape = false;
  let arrDepth = 1;
  const rangesToDrop = [];

  let objStart = -1;
  let braceDepth = 0;

  while (i < src.length && arrDepth > 0) {
    const ch = src[i];
    if (inStr) {
      if (escape) escape = false;
      else if (ch === "\\") escape = true;
      else if (ch === inStr) inStr = null;
      i++;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
      i++;
      continue;
    }
    if (ch === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      continue;
    }

    if (ch === "[") {
      if (braceDepth === 0) arrDepth++;
    } else if (ch === "]") {
      if (braceDepth === 0) arrDepth--;
    } else if (ch === "{") {
      if (braceDepth === 0) objStart = i;
      braceDepth++;
    } else if (ch === "}") {
      braceDepth--;
      if (braceDepth === 0 && objStart !== -1) {
        const objText = src.slice(objStart, i + 1);
        const idMatch = objText.match(/\bid\s*:\s*["']([^"']+)["']/);
        if (idMatch && idsToRemove.has(idMatch[1])) {
          let from = objStart;
          while (from > 0 && (src[from - 1] === " " || src[from - 1] === "\t")) from--;
          let to = i + 1;
          while (to < src.length && (src[to] === " " || src[to] === "\t")) to++;
          if (src[to] === ",") to++;
          if (src[to] === "\r") to++;
          if (src[to] === "\n") to++;
          rangesToDrop.push([from, to]);
        }
        objStart = -1;
      }
    }
    i++;
  }

  let out = src;
  for (let r = rangesToDrop.length - 1; r >= 0; r--) {
    const [from, to] = rangesToDrop[r];
    out = out.slice(0, from) + out.slice(to);
  }
  return { src: out, removedCount: rangesToDrop.length };
}

async function headOk(url, timeoutMs = 6000) {
  if (!url || !/^https?:\/\//i.test(url)) return { ok: true, status: 0, local: true };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "User-Agent": "SouqMixHealthBot/1.5 (+https://mustafa-776.github.io/souqmix-app/)" }
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: 0, error: err?.name === "AbortError" ? "timeout" : String(err?.message || err) };
  } finally {
    clearTimeout(timer);
  }
}

async function checkImagesInBatches(products, batchSize = 8) {
  const broken = [];
  for (let i = 0; i < products.length; i += batchSize) {
    const batch = products.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (p) => {
        const res = await headOk(p.image, 6000);
        return { id: p.id, asin: p.asin, image: p.image, ...res };
      })
    );
    for (const r of results) {
      if (!r.ok) broken.push({ id: r.id, asin: r.asin, status: r.status, error: r.error || `HTTP ${r.status}` });
    }
  }
  return broken;
}

function readPool() {
  if (!fs.existsSync(POOL_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(POOL_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function makeExpiryIso(days) {
  const dt = new Date(NOW_MS + days * 86400000);
  return `${dt.toISOString().slice(0, 10)}T20:59:59Z`;
}

async function main() {
  const originalSrc = fs.readFileSync(CATALOG_PATH, "utf8");
  let workingSrc = originalSrc;
  let data = loadCatalog(originalSrc);

  const errors = [];
  const tag = String(data.config.affiliateTag || "").trim();
  if (!tag) errors.push("Missing config.affiliateTag");

  const seenIds = new Set();
  const seenAsins = new Set();

  for (const p of data.products) {
    if (!p.id) errors.push("Product missing id");
    else if (seenIds.has(p.id)) errors.push(`Duplicate id: ${p.id}`);
    seenIds.add(p.id);

    const asin = String(p.asin || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{10}$/.test(asin)) {
      errors.push(`Invalid ASIN on ${p.id}: ${p.asin}`);
    } else {
      if (seenAsins.has(asin)) errors.push(`Duplicate ASIN: ${asin} (${p.id})`);
      seenAsins.add(asin);
    }

    if (!(Number(p.price) > 0)) errors.push(`Invalid price on ${p.id}: ${p.price}`);
    if (p.deal && (!p.originalPrice || Number(p.originalPrice) <= Number(p.price))) {
      errors.push(`Deal missing higher originalPrice on ${p.id}`);
    }
  }

  if (typeof data.i18n?.ar?.reviewsShort !== "function" || typeof data.i18n?.en?.compareSub !== "function") {
    errors.push("i18n helper functions are missing or invalid");
  }

  const expired = data.products.filter((p) => isExpiredDeal(p, data.config));
  let expiredRemoved = 0;
  let catalogMutated = false;

  if (SHOULD_WRITE && expired.length > 0) {
    const idsToDrop = new Set(expired.map((p) => p.id));
    const res = removeProductObjectsById(workingSrc, idsToDrop);
    const nextData = loadCatalog(res.src);
    if (nextData.products.length !== data.products.length - res.removedCount) {
      throw new Error("Post-purge product count verification failed");
    }
    workingSrc = res.src;
    data = nextData;
    expiredRemoved = res.removedCount;
    catalogMutated = true;
  }

  // Autonomous drip-add from discovery pool
  let pool = readPool();
  const autoAddedItems = [];
  const remainingPool = [];
  const deletedSet = new Set(Array.isArray(data.config.deletedIds) ? data.config.deletedIds : []);
  const liveIds = new Set(data.products.map((p) => p.id));
  const liveAsins = new Set(data.products.map((p) => String(p.asin || "").trim().toUpperCase()));
  const defaultDays = Number(data.config.defaultDealDays) > 0 ? Number(data.config.defaultDealDays) : 10;
  const dealDays = Math.max(defaultDays, 10);

  if (AUTO_ADD && MAX_ADD > 0 && pool.length > 0) {
    for (let idx = 0; idx < pool.length; idx++) {
      const candidate = pool[idx];
      if (!candidate || !candidate.id || !candidate.asin) continue;
      const candAsin = String(candidate.asin).trim().toUpperCase();

      // Already live or explicitly deleted — drop duplicate cleanly from queue
      if (liveIds.has(candidate.id) || liveAsins.has(candAsin) || deletedSet.has(candidate.id)) {
        continue;
      }

      if (autoAddedItems.length < MAX_ADD && /^[A-Z0-9]{10}$/.test(candAsin) && Number(candidate.price) > 0) {
        const imgCheck = await headOk(candidate.image, 6000);
        if (imgCheck.ok) {
          const stamped = {
            ...candidate,
            asin: candAsin,
            addedAt: new Date(NOW_MS + autoAddedItems.length * 1000).toISOString().replace(/\.\d{3}Z$/, "Z"),
            expiresAt: makeExpiryIso(dealDays + autoAddedItems.length)
          };
          autoAddedItems.push(stamped);
          liveIds.add(stamped.id);
          liveAsins.add(candAsin);
          continue;
        }
      }
      remainingPool.push(candidate);
    }

    if (SHOULD_WRITE && autoAddedItems.length > 0) {
      workingSrc = insertProductsAtStart(workingSrc, autoAddedItems);
      catalogMutated = true;
    }
  } else {
    remainingPool.push(...pool);
  }

  let nextVersion = String(data.config.catalogVersion || data.config.appVersion || "1.5.0");
  if (SHOULD_WRITE && catalogMutated) {
    nextVersion = bumpPatchVersion(nextVersion);
    workingSrc = applyVersionBump(workingSrc, nextVersion);
    const interimData = loadCatalog(workingSrc);
    workingSrc = updateExploreSubCounts(workingSrc, interimData.products.length);

    // Final validation before touching disk
    const verified = loadCatalog(workingSrc);
    if (
      typeof verified.i18n?.ar?.reviewsShort !== "function" ||
      typeof verified.i18n?.en?.compareSub !== "function" ||
      typeof verified.i18n?.ar?.dealsSavedTag !== "function" ||
      typeof verified.i18n?.en?.spotlightSavings !== "function"
    ) {
      throw new Error("i18n arrow functions corrupted during catalog mutation — aborting write");
    }

    fs.writeFileSync(CATALOG_PATH, workingSrc, "utf8");
    data = verified;

    if (AUTO_ADD && pool.length > 0) {
      fs.writeFileSync(POOL_PATH, JSON.stringify(remainingPool, null, 2) + "\n", "utf8");
    }
    pool = remainingPool;
  }

  let brokenImageItems = [];
  if (CHECK_IMAGES) {
    brokenImageItems = await checkImagesInBatches(data.products, 8);
  }

  const totalProducts = data.products.length;
  const activeDeals = data.products.filter((p) => isDeal(p)).length;
  const validAfter = data.products.filter((p) => /^[A-Z0-9]{10}$/i.test(String(p.asin || "").trim())).length;
  const affiliateCoverage = totalProducts > 0 ? `${Math.round((validAfter / totalProducts) * 100)}%` : "0%";
  const status =
    errors.length > 0
      ? "error"
      : brokenImageItems.length > 0
        ? "warning"
        : "healthy";

  const report = {
    status,
    lastCheckedAt: NOW_ISO,
    scheduleCron: "0 */6 * * *",
    version: data.config.catalogVersion || data.config.appVersion,
    affiliateTag: tag,
    totalProducts,
    activeDeals,
    affiliateCoverage,
    expiredDetected: expired.length,
    expiredRemovedLastRun: expiredRemoved,
    autoAddedLastRun: SHOULD_WRITE ? autoAddedItems.length : 0,
    autoAddedCandidates: !SHOULD_WRITE && AUTO_ADD ? autoAddedItems.map((p) => p.id) : undefined,
    autoPoolRemaining: pool.length,
    brokenImages: brokenImageItems.length,
    brokenImageItems,
    errors
  };

  if (WRITE_HEALTH) {
    fs.mkdirSync(path.dirname(HEALTH_PATH), { recursive: true });
    const healthPayload = {
      status: report.status,
      lastCheckedAt: report.lastCheckedAt,
      scheduleCron: report.scheduleCron,
      version: report.version,
      affiliateTag: report.affiliateTag,
      totalProducts: report.totalProducts,
      activeDeals: report.activeDeals,
      affiliateCoverage: report.affiliateCoverage,
      expiredRemovedLastRun: report.expiredRemovedLastRun,
      autoAddedLastRun: report.autoAddedLastRun,
      autoPoolRemaining: report.autoPoolRemaining,
      brokenImages: report.brokenImages,
      brokenImageItems: report.brokenImageItems
    };
    fs.writeFileSync(HEALTH_PATH, JSON.stringify(healthPayload, null, 2) + "\n", "utf8");
  }

  console.log(JSON.stringify(report, null, 2));

  if (errors.length > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
