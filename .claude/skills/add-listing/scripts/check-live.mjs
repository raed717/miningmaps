#!/usr/bin/env node
// Checks published listings on the live site, in en/es/fr.
//
//   node check-live.mjs <id> [<id>...] [--forbid "Pete,Thompson,ajtbs,614-209"] [--expect "text"]
//
// For each page: HTTP status, <title>, whether the forbidden terms appear anywhere in the HTML
// (including image URLs and the JSON the page embeds), and any email address in the page other than
// chris@miningpropertymaps.com. --expect checks a piece of text appears on the English page.
// Run it after `npm run revalidate -- <ids>`; a 404 right after a first publish usually means the page
// was visited before the row existed (Vercel caches that 404; revalidate again).
const args = process.argv.slice(2);
const ids = [];
let forbid = [];
let expect = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--forbid") forbid = args[++i].split(",").map((s) => s.trim()).filter(Boolean);
  else if (args[i] === "--expect") expect = args[++i];
  else ids.push(args[i]);
}
if (!ids.length) {
  console.error('usage: node check-live.mjs <id>... [--forbid "a,b"] [--expect "text"]');
  process.exit(2);
}
const BASE = "https://www.miningpropertymaps.com";
let bad = 0;
for (const id of ids) {
  for (const prefix of ["", "/es", "/fr"]) {
    const url = `${BASE}${prefix}/projects/${id}`;
    let res, html;
    try {
      res = await fetch(url, { headers: { "user-agent": "listing-check" } });
      html = await res.text();
    } catch (e) {
      console.log(`FAIL ${url}: ${e.message}`);
      bad++;
      continue;
    }
    const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "(no title)";
    const leaks = forbid.filter((t) => html.toLowerCase().includes(t.toLowerCase()));
    const emails = [...new Set((html.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).map((e) => e.toLowerCase()))]
      .filter((e) => e !== "chris@miningpropertymaps.com" && !/\.(png|jpe?g|webp|svg|js|css)$/.test(e) && !e.includes("sentry") && !e.endsWith("@2x"));
    const missing = expect && prefix === "" && !html.includes(expect);
    const ok = res.status === 200 && !leaks.length && !missing;
    if (!ok) bad++;
    console.log(
      `${ok ? "ok  " : "FAIL"} ${res.status} ${url}\n     title: ${title}` +
        (leaks.length ? `\n     LEAK: ${leaks.join(", ")}` : "") +
        (emails.length ? `\n     other emails on page (check): ${emails.join(", ")}` : "") +
        (missing ? `\n     expected text not found: ${expect}` : ""),
    );
  }
}
process.exit(bad ? 1 : 0);
