// Build-time prerender for TSP Tensile: writes real HTML (head + content) for every
// registered route, plus sitemap.xml, llms.txt and a real 404.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const tmp = path.join(root, "node_modules", ".cache", "seo-site.mjs");

await build({ entryPoints: [path.join(root, "client/src/seo/site.ts")], bundle: true, format: "esm", platform: "node", outfile: tmp, logLevel: "error" });
const { ROUTES, headHtml, bodyHtml, sitemapXml, llmsTxt } = await import(pathToFileURL(tmp).href + "?t=" + Date.now());

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo-start-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing <!--seo-start--> markers or the empty #root div");
}

for (const route of ROUTES) {
  const html = template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, headHtml(route))
    .replace('<div id="root"></div>', `<div id="root">${bodyHtml(route)}</div>`);
  const out = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path.slice(1), "index.html");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerendered ${route.path.padEnd(34)} ${(html.length / 1024).toFixed(0)} KB`);
}

// SPA shell for client-only routes (admin): no SEO content, noindex
const shell = template.replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, '<title>TSP Tensile</title>\n    <meta name="robots" content="noindex" />');
fs.writeFileSync(path.join(dist, "app-shell.html"), shell);

const notFound = template
  .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, '<title>Page not found | TSP Tensile</title>\n    <meta name="robots" content="noindex" />')
  .replace(/<script type="module"[^>]*><\/script>/g, "")
  .replace('<div id="root"></div>', `<div id="root"><main style="font-family:system-ui,sans-serif;max-width:640px;margin:15vh auto;padding:0 24px;text-align:center">
    <h1 style="font-size:28px;margin:0 0 12px">Page not found</h1>
    <p style="color:#475569;line-height:1.6">The page you are looking for does not exist or has moved.</p>
    <p style="margin-top:24px"><a href="/">Home</a> &middot; <a href="/car-parking-shades">Car parking shades</a> &middot; <a href="/contact">Contact</a></p>
  </main></div>`);
fs.writeFileSync(path.join(dist, "404.html"), notFound);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemapXml(today));
fs.writeFileSync(path.join(dist, "llms.txt"), llmsTxt());
console.log(`sitemap.xml (${ROUTES.length} URLs) + llms.txt + 404.html written`);
