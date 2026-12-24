# TSP state (read this instead of re-discovering anything)

Site: https://www.tsptensile.com · Vercel · repo waseem-abbas12/tsptensile
Owner: Waseem Abbas (replies in Roman Urdu, never Hindi script). Engineer: Engr. Shaukat Rauf.
Facts (only these): phone 0302 4001063 · open 24h · Workshops: Ferozepur Road, Lahore and G-12/4 near Suzuki Stop, Islamabad (owner confirmed 2026-12-10) · international grade PVC fabric · structural warranty up to 15 years · free site survey.
Hard rules: no prices · no invented projects/reviews/facts · no "#1"/guarantee · no other brands/phones · never mention any other website of the owner · Google spam policies (no doorway/templated area pages, no generic "X vs Y", no link buying/exchanges/automation).

## IDs
CrakSEO IndexNow key f30f8ed92baa60ccbfef4b233ec59459 (file in client/public; enables free notify_search_engines_free from cloud) · GA4 G-L5L8JQVT4P (default in client/src/lib/analytics.ts) · Clarity: not set yet · IndexNow key 1cdc39b2d253128a56442371706bc434 · Blogger blog tsptensile-lahore.blogspot.com (id 3566820923659116839, account waseem000094).
Search Console on waseem000094@gmail.com. GSC request-indexing quota ~10/day shared.

## Code map
All routes + page content + static HTML: client/src/seo/site.ts (2k lines — never read whole; grep the path, patch with python). KEYWORD_ROUTES = landing pages, APP_ROUTES = app pages. React pages: client/src/pages/*.tsx; footer links in client/src/components/Layout.tsx.
Install: npx -y pnpm@10.4.1 install --frozen-lockfile · Check: npx tsc --noEmit -p . && npm run build (ends with SEO guard). Fix text, never the guard.
Tools live: /shade-selector. (client/src/pages/Calculator.tsx is an old unrouted price calculator: never route it.)

## Workflow
Branch → commit (git -c user.name="Waseem Abbas" -c user.email="waseem-abbas12@users.noreply.github.com") → push with git -c push.negotiate=true → PR via gh api → wait Vercel status success → squash merge (standing approval). Log every new/refreshed URL in seo/log.md.

## Token rules (every run)
- Read only: this file, the task file, the top 15 open items of seo/queue.md, the last 10 lines of seo/log.md.
- Never print or read whole big files; use grep -n and sed -n ranges; edit with python/str-replace.
- No narration; final message ≤8 lines Roman Urdu.

## Status (update when it changes)
- 2026-12-24 weekly (GSC 25 Nov-22 Dec vs 28 Oct-24 Nov, page-level totals): clicks 47 (prev 25), impressions 4,214 (prev 1,218), avg position 10.2 (prev 7.5; deeper queries gained impressions). Homepage clicks 9 to 5 (CTR 1.3% to 0.7%); /locations/lahore clicks 16 to 11. Top quick wins: 'tensile fabric price in lahore' (11 impr, pos 4.6, 1 click), 'tensile car porch' (5 impr, pos 7, 1 click), 'waterproof marquee' (2 impr, pos 9.5, 1 click). Competitor (aiksow.pk tensile category, checked 2026-12-24): ~600 words, ~35 product listings with photos, one named client, star ratings only, no FAQ, shows prices; it wins on listing volume and visible prices. Query data is capped at 50 rows. Queue items added: 1.
- 2026-12-23 weekly (GSC 24 Nov-21 Dec vs 27 Oct-23 Nov, page-level totals): clicks 44 (prev 24), impressions 4,132 (prev 1,165), avg position 10.2 (prev 7.8; deeper queries gained impressions). Homepage clicks 9 to 5 while its impressions rose 639 to 725. Top quick wins: 'tensile shade' (179 impr, pos 9.3, 0 clicks), 'tensile fabric price in lahore' (11 impr, pos 4.6, 1 click), 'tensile car porch' (5 impr, pos 7, 1 click). Queue items added: 2.
- 2026-12-22 weekly (GSC 23 Nov-20 Dec vs 26 Oct-22 Nov, page-level totals): clicks 39 (prev 25), impressions 3,823 (prev 1,138), avg position 9.9 (prev 7.9, top-page weighted; deeper queries gained impressions). Top quick wins: 'tensile fabric price in lahore' (11 impr, pos 4.6, 1 click), 'tensile car porch' (5 impr, pos 7, 1 click), 'waterproof marquee' (2 impr, pos 9.5, 1 click). Queue items added: 5.
- 2026-12-20 weekly (GSC 21 Nov-18 Dec vs 24 Oct-20 Nov, page-level totals): clicks 36 (prev 23), impressions 3,498 (prev 1,051), avg position 10.0 (prev 8.2; worse as deeper queries gained impressions). Homepage clicks 9 to 6 while its impressions rose 567 to 761. Top quick wins: 'tensile shade' (207 impr, pos 7.5, 1 click), 'car parking shades price in pakistan' (13 impr, pos 20, 0 clicks), 'car parking shade' (16 impr, pos 15.2, 0 clicks). Queue items added: 1.
- 2026-12-19 weekly (GSC 20 Nov-17 Dec vs 23 Oct-19 Nov, page level, fresh pull): clicks 36 (prev 23), impressions 3,222 (prev 1,002), avg position 10.2 (prev 8.3; worse as deeper queries gained impressions). Top quick wins: 'tensile shade' (215 impr, pos 8.1, 1 click), 'tensile fabric price in lahore' (11 impr, pos 4.6, 1 click), 'car parking shade' (16 impr, pos 15.2, 0 clicks). Competitor (frtensileshades.pk/roof-shades, checked 2026-12-19): 6 FAQs, 3 project photos, 10+ years and 100+ projects claimed; no prices or size table. Queue items added: 3.
- 2026-12-13 weekly (GSC 14 Nov-11 Dec vs 17 Oct-13 Nov): clicks 31 (prev 22), impressions 2,232 (prev 783), avg position 11.1 (prev 9.2, worse as impressions grew). Top quick wins: 'tensile shade' (223 impr, pos 8.4), 'tensile fabric price in lahore' (11 impr, pos 4.6), /locations/lahore (pos 7.6, 18 clicks). Competitor check: aiksow.pk (catalog, project photos, no FAQ).
- 2026-12-05 live: #1 car parking shades Lahore, parking sheds in Lahore, car porch shade Lahore; #2 tensile shade Islamabad; not top 10 for Islamabad car parking and tensile shade Lahore. Referring domains ~22.
- Off-page tracker: seo/OFFPAGE.md. GBP "Tensile Shed & PVC Fabric" not in the owner's main account (blocked). Admin password in Vercel must be changed by owner.
