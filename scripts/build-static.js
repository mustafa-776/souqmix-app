/* ==========================================================================
   Souq Mix App — Static Build Script
   Copies public/ cleanly into dist/ with .nojekyll and 404.html fallback
   for zero-config hosting on GitHub Pages, Cloudflare Pages, Netlify, Vercel.
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "public");
const DIST = path.join(ROOT, "dist");

fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(SRC, DIST, { recursive: true });
fs.writeFileSync(path.join(DIST, ".nojekyll"), "", "utf8");
fs.copyFileSync(path.join(SRC, "index.html"), path.join(DIST, "404.html"));

console.log(`Built static site into ${DIST}`);
