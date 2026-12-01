# TSP Tensile SEO daily playbook (read this, not the whole repo)

Site: https://www.tsptensile.com  Repo: waseem-abbas12/tsptensile (Vite + React + wouter, pnpm, prerendered by scripts/prerender.mjs)
Brand: TSP Tensile — "Tensile Shed & PVC Fabric". Owner/engineer Engr. Shaukat Rauf. Phone/WhatsApp 0302 4001063 only. Open 24 hours.
Workshops: Ferozepur Road, Lahore; G-12/4 (near Suzuki Stop), Islamabad. Serves Lahore, Islamabad, Rawalpindi; Karachi on request.
Fabric: international grade PVC coated tensile fabric (PVDF top coat option), heat proof, waterproof, about 20 years life with correct tension and care. Free site survey; written quotation after survey. Structural warranty up to 15 years (confirmed by owner; exact terms in the quotation). Engr. Shaukat Rauf: 18+ years in structural steel and tensile work in Saudi Arabia and Pakistan (Haif Trading & Contracting Riyadh, SAJCO, Sarwar & Company, FWO, Descon) — confirmed by owner.
HARD RULES: no prices anywhere (no PKR, no per sq ft); no invented projects, clients, numbers, reviews or brand names (warranty: only 'up to 15 years structural, terms in quotation'); no "#1"; never mention Muzzayan/MTE or copy text from muzzayantensileengineering.com (separate site — every page here must be written fresh); plain human English with Roman Urdu FAQs; every page links to 2–4 related pages.

## Where things live
- All SEO pages: client/src/seo/site.ts. New landing page = add a SeoRoute object to KEYWORD_ROUTES (copy the shape of '/tensile-shade-lahore': path, title ≤ 65 chars, description ≤ 160 chars, priority, page {eyebrow, h1, lead, image from client/public/images, sections, faqs, links, city?}).
- Routing, prerendered HTML, JSON-LD (Service + FAQPage + Breadcrumb), sitemap.xml and llms.txt are automatic.
- Link new pages from 1–2 related existing pages (their `links`) and, for main keywords, from the footer in client/src/components/Layout.tsx.
- City pages content: client/src/data/locationsData.ts.

## Daily run (4 items)
1. Take the first 4 unchecked lines of seo/queue.md.
2. Write each page: lead 50–80 words, 3–5 sections, 2–3 FAQs (at least one Roman Urdu), 3–4 links. Unique local angle; no copying other pages.
3. Run: npx -y pnpm@10.4.1 install --frozen-lockfile && npx tsc --noEmit -p . && npm run build. Fix errors. Check dist/sitemap.xml has the new URLs.
4. Branch seo/YYYY-MM-DD, commit with git -c user.name="Waseem Abbas" -c user.email="waseem-abbas12@users.noreply.github.com", push (git -c push.negotiate=true), open PR with gh api (REST), wait for Vercel status success, squash-merge.
5. Mark queue lines [x] with date; add 1 line to seo/log.md. Same PR.
6. If the queue has < 10 open items, append 10 new long-tail items (Lahore/Islamabad/Rawalpindi areas, shade types, OLX words like "car roof shade", "waterproof shade", "pvc car porch", "double side parking").
Token rules: read only site.ts and the queue; no browsing unless a fact must be checked; finish with a 3-line Roman Urdu summary.


## SEO guard (automatic)
`npm run build` ends with scripts/seo-guard.mjs. It fails the build on: title > 65 chars, description outside 70–160, any price, any phone other than 0302 4001063, '#1'/'best in Pakistan'/'guarantee', fabric brand names, or any mention of Muzzayan/MTE. If it fails, fix the text and rebuild — never weaken the guard.
