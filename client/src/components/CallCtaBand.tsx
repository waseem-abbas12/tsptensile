import { Phone, MessageCircle, ClipboardList, Clock, ShieldCheck, MapPin } from "lucide-react";
import { Link } from "wouter";
import { SITE } from "@/seo/site";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

function track(kind: "call" | "whatsapp" | "form") {
  try {
    window.gtag?.("event", kind === "form" ? "generate_lead" : `${kind}_click`, { method: kind, link: "cta-band" });
    window.fbq?.("track", kind === "form" ? "Lead" : "Contact", { method: kind });
  } catch {
    /* analytics is optional */
  }
}

/** Hard conversion block above the footer on every page except /contact. */
export function CallCtaBand({ topic }: { topic?: string }) {
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
    `Hello TSP Tensile, I need a free site visit and quotation${topic ? ` for: ${topic}` : ""}.`
  )}`;
  return (
    <section className="cta-band" aria-label="Call TSP Tensile">
      <div className="container cta-band-inner">
        <div>
          <p className="cta-band-eyebrow">Free site visit · Written quotation</p>
          <h2 className="cta-band-title">Want a shade that fits your space? Call us now.</h2>
          <p className="cta-band-text">
            Car porch shades, car parking shades, tensile sheds and PVC fabric canopies — measured on site and made to fit.
            Tell us your space and we will come and see it.
          </p>
          <ul className="cta-band-points">
            <li><Clock size={16} /> Open 24 hours</li>
            <li><ShieldCheck size={16} /> Structural warranty up to 15 years</li>
            <li><MapPin size={16} /> Ferozepur Road, Lahore</li>
          </ul>
        </div>
        <div className="cta-band-actions">
          <a className="cta-btn cta-btn-call" href={`tel:${SITE.phoneIntl}`} onClick={() => track("call")}>
            <Phone size={22} /> Call now: {SITE.phone}
          </a>
          <a className="cta-btn cta-btn-wa" href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp")}>
            <MessageCircle size={22} /> WhatsApp for a quotation
          </a>
          <Link href="/contact" className="cta-btn cta-btn-ghost" onClick={() => track("form")}>
            <ClipboardList size={18} /> Book a free site visit
          </Link>
        </div>
      </div>
    </section>
  );
}
