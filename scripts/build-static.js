/* ==========================================================================
   Souq Mix App — Static Build Script
   Copies public/ cleanly into dist/, writes .nojekyll & 404.html, and
   generates SEO product/category/download pages, sitemap, RSS & JSON feeds.
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { generateSeoPages } = require("./generate-seo-pages");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "public");
const DIST = path.join(ROOT, "dist");

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(SRC, DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, ".nojekyll"), "", "utf8");
fs.copyFileSync(path.join(SRC, "index.html"), path.join(DIST, "404.html"));

const seoSummary = generateSeoPages({ srcDir: SRC, distDir: DIST });
console.log(`Built static site into ${DIST}`, JSON.stringify(seoSummary));
