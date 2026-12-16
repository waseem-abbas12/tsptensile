import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Minus, Plus, Phone } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { SITE, bandAfter, imgDims, updatedLabel, type SeoRoute } from "@/seo/site";

/** Renders a keyword landing page from the SEO registry (same text the prerender writes). */
export default function KeywordPage({ route }: { route: SeoRoute }) {
  const p = route.page!;
  useSEO({
    title: route.title,
    description: route.description,
    path: route.path,
    ogImage: p.image,
    breadcrumbs: [{ name: p.h1, url: route.path }],
  });
  const [open, setOpen] = useState<number | null>(0);
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Assalam o Alaikum TSP Tensile, I would like a free site survey (${p.h1}).`)}`;

  return (
    <div className="inner-page">
      <section className="page-hero" style={{ background: "var(--ink)", position: "relative", overflow: "hidden" }}>
        <img
          src={p.image}
          alt={p.h1}
          width={imgDims(p.image)[0]}
          height={imgDims(p.image)[1]}
          fetchPriority="high"
          decoding="async"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.28 }}
        />
        <div className="container page-hero-content" style={{ position: "relative" }}>
          <p className="eyebrow" style={{ color: "var(--sage)" }}>{p.eyebrow}</p>
          <h1>{p.h1}</h1>
          <p className="page-hero-sub">{p.lead}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <a className="button button-solid" href={`tel:${SITE.phoneIntl}`}>
              <Phone size={15} /> Call {SITE.phone}
            </a>
            <a className="button button-outline" href={wa} target="_blank" rel="noopener noreferrer" style={{ color: "white", border: "1px solid rgba(255,255,255,.5)" }}>
              WhatsApp for a free survey <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: "70px 0", background: "var(--paper)" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          {updatedLabel(route.path) && <p style={{ color: "var(--ink-soft)", fontSize: 14, margin: "0 0 24px" }}>{updatedLabel(route.path)}</p>}
          {p.sections.map((s, si) => (
            <div key={s.h2} style={{ marginBottom: 40 }}>
              <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(24px,3vw,34px)", margin: "0 0 14px" }}>{s.h2}</h2>
              {s.paras?.map((t) => (
                <p key={t} style={{ color: "var(--ink-soft)", lineHeight: 1.75, fontSize: 16, margin: "0 0 12px" }}>{t}</p>
              ))}
              {s.figs?.map((f) => (
                <figure key={f.src} style={{ margin: "16px 0" }}>
                  <img src={f.src} alt={f.alt} width={imgDims(f.src)[0]} height={imgDims(f.src)[1]} loading="lazy" decoding="async" style={{ width: "100%", height: "auto", borderRadius: 8 }} />
                  <figcaption style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 6 }}>{f.caption}</figcaption>
                </figure>
              ))}
              {s.items && (
                <ul style={{ color: "var(--ink-soft)", lineHeight: 1.75, fontSize: 16, paddingLeft: 20, margin: 0 }}>
                  {s.items.map((i) => <li key={i} style={{ marginBottom: 6 }}>{i}</li>)}
                </ul>
              )}
              {bandAfter(si, p.sections.length) && (
                <div style={{ margin: "28px 0 0", padding: "16px 18px", background: "var(--ivory)", border: "1px solid var(--line)", borderRadius: 8, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                  <strong>Free site survey</strong>
                  <a className="button button-solid" href={`tel:${SITE.phoneIntl}`} style={{ padding: "8px 16px", fontSize: 13 }}><Phone size={14} /> Call {SITE.phone}</a>
                  <a className="button button-outline-dark" href={wa} target="_blank" rel="noopener noreferrer" style={{ border: "1px solid var(--ink)", padding: "8px 16px", fontSize: 13 }}>WhatsApp</a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {p.faqs.length > 0 && (
        <section style={{ padding: "70px 0", background: "var(--ivory)", borderTop: "1px solid var(--line)" }}>
          <div className="container" style={{ maxWidth: 860 }}>
            <p className="eyebrow">FAQ</p>
            <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(24px,3vw,34px)", margin: "6px 0 24px" }}>Frequently asked questions</h2>
            {p.faqs.map((f, i) => (
              <div key={f.q} style={{ borderBottom: "1px solid var(--line)" }}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, background: "none", border: 0, padding: "18px 0", textAlign: "left", fontSize: 17, fontWeight: 600, color: "var(--ink)", cursor: "pointer" }}
                >
                  <h3 style={{ font: "inherit", margin: 0 }}>{f.q}</h3>
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <p style={{ display: open === i ? "block" : "none", color: "var(--ink-soft)", lineHeight: 1.7, margin: "0 0 18px" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section style={{ padding: "60px 0", background: "var(--paper)" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 26, margin: "0 0 16px" }}>Related</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {p.links.map(([href, label]) => (
              <Link key={href} href={href} className="button button-outline-dark" style={{ border: "1px solid var(--ink)", padding: "10px 18px", fontSize: 13 }}>
                {label} <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
