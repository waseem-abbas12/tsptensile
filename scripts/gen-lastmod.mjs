// Builds client/src/seo/lastmod.json (path -> last real update date) from the dated entries in seo/log.md.
// Only full https://www.tsptensile.com/<path> URLs on dated lines count; pages never logged get no date.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const map = {};
for (const line of fs.readFileSync(path.join(root, "seo/log.md"), "utf8").split("\n")) {
  const d = line.match(/(?:^|\s)(20\d\d-\d\d-\d\d)\b/);
  if (!d) continue;
  for (const m of line.matchAll(/https:\/\/www\.tsptensile\.com(\/[A-Za-z0-9\-\/]*)?/g)) {
    const p = (m[1] || "/").replace(/\/$/, "") || "/";
    if (!map[p] || map[p] < d[1]) map[p] = d[1];
  }
}
const sorted = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(path.join(root, "client/src/seo/lastmod.json"), JSON.stringify(sorted, null, 1) + "\n");
console.log(`lastmod.json: ${Object.keys(sorted).length} pages`);
