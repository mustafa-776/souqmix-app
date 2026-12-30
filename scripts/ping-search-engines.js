#!/usr/bin/env node
/* ==========================================================================
   Souq Mix — Search Engine Indexing Ping (IndexNow API)
   Reads dist/sitemap.xml and submits all canonical URLs to api.indexnow.org.
   Gracefully exits 0 on network errors so CI deploys never fail.
   ========================================================================== */

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const BASE_URL = "https://mustafa-776.github.io/souqmix-app";
const HOST = "mustafa-776.github.io";
const INDEXNOW_KEY = "8832357d560f44809121a02168427286";
const KEY_LOCATION = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
const SITEMAP_PATH = path.resolve(__dirname, "..", "dist", "sitemap.xml");

function extractUrls(xml) {
  const urls = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let m;
  while ((m = re.exec(xml)) !== null) {
    const u = m[1].trim();
    if (u.startsWith(`${BASE_URL}/`) || u === BASE_URL) {
      urls.push(u);
    }
  }
  return Array.from(new Set(urls));
}

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.log(JSON.stringify({ ok: false, skipped: true, reason: "dist/sitemap.xml not found" }));
    return;
  }

  const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const urlList = extractUrls(xml);
  if (!urlList.length) {
    console.log(JSON.stringify({ ok: false, skipped: true, reason: "No URLs found in sitemap.xml" }));
    return;
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList.slice(0, 10000)
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "User-Agent": "SouqMixIndexNowBot/1.5"
      },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    });
    const text = await res.text().catch(() => "");
    console.log(
      JSON.stringify({
        ok: res.status === 200 || res.status === 202,
        status: res.status,
        submitted: payload.urlList.length,
        keyLocation: KEY_LOCATION,
        response: text.slice(0, 200)
      })
    );
  } catch (err) {
    console.log(
      JSON.stringify({
        ok: false,
        submitted: payload.urlList.length,
        error: err?.name === "AbortError" ? "timeout" : String(err?.message || err)
      })
    );
  } finally {
    clearTimeout(timer);
  }
}

main().catch((err) => {
  console.log(JSON.stringify({ ok: false, error: String(err?.message || err) }));
});
