#!/usr/bin/env node
/* ==========================================================================
   Souq Mix — Continuous Catalog Audit & Expired-Deal Maintenance Script
   Usage:
     node scripts/maintain-catalog.js         # Audit only (non-zero on errors)
     node scripts/maintain-catalog.js --write # Also remove expired deals cleanly
   Never uses JSON.stringify on catalog.js so i18n helper functions remain intact.
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const CATALOG_PATH = path.resolve(__dirname, "..", "public", "data", "catalog.js");
const SHOULD_WRITE = process.argv.includes("--write");
const NOW_MS = Date.now();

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
      if (escape) {
        escape = false;
      } else if (ch === "\\") {
        escape = true;
      } else if (ch === inStr) {
        inStr = null;
      }
      i++;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = ch;
      i++;
      continue;
    }

    // Line comment
    if (ch === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    // Block comment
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
          // Extend backward to start of line whitespace and forward past trailing comma/newline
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

  // Drop ranges from end to start
  let out = src;
  for (let r = rangesToDrop.length - 1; r >= 0; r--) {
    const [from, to] = rangesToDrop[r];
    out = out.slice(0, from) + out.slice(to);
  }
  return { src: out, removedCount: rangesToDrop.length };
}

function main() {
  const originalSrc = fs.readFileSync(CATALOG_PATH, "utf8");
  let data = loadCatalog(originalSrc);

  const errors = [];
  const tag = String(data.config.affiliateTag || "").trim();
  if (!tag) {
    errors.push("Missing config.affiliateTag");
  }

  const seenIds = new Set();
  const seenAsins = new Set();
  let validAsins = 0;

  for (const p of data.products) {
    if (!p.id) errors.push("Product missing id");
    else if (seenIds.has(p.id)) errors.push(`Duplicate id: ${p.id}`);
    seenIds.add(p.id);

    const asin = String(p.asin || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{10}$/.test(asin)) {
      errors.push(`Invalid ASIN on ${p.id}: ${p.asin}`);
    } else {
      validAsins++;
      if (seenAsins.has(asin)) errors.push(`Duplicate ASIN: ${asin} (${p.id})`);
      seenAsins.add(asin);
    }

    if (!(Number(p.price) > 0)) {
      errors.push(`Invalid price on ${p.id}: ${p.price}`);
    }
    if (p.deal && (!p.originalPrice || Number(p.originalPrice) <= Number(p.price))) {
      errors.push(`Deal missing higher originalPrice on ${p.id}`);
    }
  }

  if (typeof data.i18n?.ar?.reviewsShort !== "function" || typeof data.i18n?.en?.compareSub !== "function") {
    errors.push("i18n helper functions are missing or invalid");
  }

  const expired = data.products.filter((p) => isExpiredDeal(p, data.config));
  let expiredRemoved = 0;

  if (SHOULD_WRITE && expired.length > 0) {
    const idsToDrop = new Set(expired.map((p) => p.id));
    const res = removeProductObjectsById(originalSrc, idsToDrop);
    // Validate result before writing to disk
    const nextData = loadCatalog(res.src);
    if (nextData.products.length !== data.products.length - res.removedCount) {
      throw new Error("Post-purge product count verification failed");
    }
    fs.writeFileSync(CATALOG_PATH, res.src, "utf8");
    data = nextData;
    expiredRemoved = res.removedCount;
  }

  const totalProducts = data.products.length;
  const activeDeals = data.products.filter((p) => isDeal(p)).length;
  const validAfter = data.products.filter((p) => /^[A-Z0-9]{10}$/i.test(String(p.asin || "").trim())).length;
  const affiliateCoverage = totalProducts > 0 ? `${Math.round((validAfter / totalProducts) * 100)}%` : "0%";

  const report = {
    version: data.config.catalogVersion || data.config.appVersion,
    affiliateTag: tag,
    totalProducts,
    activeDeals,
    affiliateCoverage,
    expiredDetected: expired.length,
    expiredRemoved,
    errors
  };

  console.log(JSON.stringify(report, null, 2));

  if (errors.length > 0) {
    process.exit(1);
  }
}

main();
