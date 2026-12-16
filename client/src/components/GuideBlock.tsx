import { Link } from "wouter";
import type { GuideSection } from "@/seo/homeGuide";
import { TRUST_SECTIONS } from "@/seo/trustPages";

/** Visible copy of the trust-page sections that the prerender also writes (same text, same links). */
export function GuideBlock({ path, sections }: { path?: string; sections?: GuideSection[] }) {
  const list = sections ?? (path ? TRUST_SECTIONS[path] : undefined) ?? [];
  if (!list.length) return null;
  return (
    <section className="container" style={{ padding: "64px 0", maxWidth: 860 }} aria-label="More about TSP Tensile">
      {list.map((s) => (
        <div key={s.h2} style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(24px,3vw,32px)", margin: "0 0 12px" }}>{s.h2}</h2>
          {s.paras.map((p) => <p key={p} style={{ lineHeight: 1.75, margin: "0 0 12px" }}>{p}</p>)}
          {s.links && (
            <ul style={{ lineHeight: 1.9, paddingLeft: 20, margin: 0 }}>
              {s.links.map(([href, label]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
