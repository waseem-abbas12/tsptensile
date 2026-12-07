import { Link } from "wouter";
import { routeFor } from "@/seo/site";

/** Home page guide: same sections and FAQs as the prerendered HTML and FAQPage schema. */
export function HomeGuideSection() {
  const r = routeFor("/");
  const s = r?.summary;
  if (!s?.sections?.length) return null;
  const h2 = { fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(24px,3vw,34px)", margin: "0 0 14px" } as const;
  const txt = { color: "var(--ink-soft)", lineHeight: 1.75, fontSize: 16 } as const;
  return (
    <section style={{ padding: "70px 0", background: "var(--paper)" }} aria-label="About our shades">
      <div className="container" style={{ maxWidth: 860 }}>
        {s.sections.map((x) => (
          <div key={x.h2} style={{ marginBottom: 36 }}>
            <h2 style={h2}>{x.h2}</h2>
            {x.paras?.map((t) => <p key={t} style={{ ...txt, margin: "0 0 12px" }}>{t}</p>)}
            {x.items && <ul style={{ ...txt, paddingLeft: 20, margin: 0 }}>{x.items.map((i) => <li key={i} style={{ marginBottom: 6 }}>{i}</li>)}</ul>}
          </div>
        ))}
        {r?.faqs?.length ? (
          <div style={{ marginBottom: 28 }}>
            <h2 style={h2}>Quick answers</h2>
            {r.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 16 }}>
                <h3 style={{ fontSize: 17, fontWeight: 600, margin: "0 0 6px" }}>{f.q}</h3>
                <p style={{ ...txt, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </div>
        ) : null}
        <p style={{ ...txt, margin: 0 }}>
          See our <Link href="/tensile-shade-lahore">tensile shade in Lahore</Link> guide, <Link href="/sail-shade">sail shades</Link>, <Link href="/pyramid-and-dome-shades">pyramid and dome shades</Link> or try the <Link href="/shade-selector">shade selector</Link>.
        </p>
      </div>
    </section>
  );
}
