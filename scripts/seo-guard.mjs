// SEO guard: fails the build if any prerendered page breaks the house rules.
// Rules: titles <= 65 chars, descriptions 70-160, no prices, only one phone number,
// no "#1"/"guaranteed" style claims, no fabric brand names, no mention of the sister site.
import fs from "node:fs";
import path from "node:path";

const dist = process.argv[2] || "dist";
const otherBrand = new RegExp(process.argv[3] || "$^", "i");
const ALLOWED_PHONES = new Set(["03024001063", "+923024001063", "923024001063"]);
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== "assets") walk(p); } else if (e.name === "index.html") files.push(p);
  }
})(dist);

const problems = [];
for (const f of files) {
  const page = "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/");
  const html = fs.readFileSync(f, "utf8");
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1]);
  const desc = decode((html.match(/name="description" content="([^"]*)"/) || [, ""])[1]);
  const root = html.slice(html.indexOf('<div id="root">'));
  const text = decode(root.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  const all = `${title} ${desc} ${text}`;
  if (title.length > 65) problems.push(`${page}: title ${title.length} chars (max 65)`);
  if (desc.length < 70 || desc.length > 160) problems.push(`${page}: description ${desc.length} chars (70-160)`);
  if (/\bPKR\s?\d|\bRs\.?\s?\d[\d,]*/i.test(all)) problems.push(`${page}: price found`);
  for (const m of all.matchAll(/(?:\+92|\b0)3\d{2}[\s-]?\d{7}\b/g)) {
    const n = m[0].replace(/[\s-]/g, "");
    if (!ALLOWED_PHONES.has(n)) problems.push(`${page}: other phone number ${m[0]}`);
  }
  if (/#1\b|number one in pakistan|best in pakistan|\bguarantee/i.test(all)) problems.push(`${page}: unverifiable claim (#1/best/guarantee)`);
  if (/mehler|serge ferrari|ferrari pvdf/i.test(all)) problems.push(`${page}: fabric brand name`);
  if (otherBrand.test(all)) problems.push(`${page}: mentions the sister site`);
}
if (problems.length) {
  console.error(`SEO guard failed (${problems.length}):\n- ` + problems.join("\n- "));
  process.exit(1);
}
console.log(`SEO guard passed: ${files.length} pages`);
