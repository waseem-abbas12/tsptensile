import { GuideBlock } from "@/components/GuideBlock";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight, FileText, Download } from "lucide-react";
import { useScrollAnimation, staggerContainer, fadeUp } from "@/hooks/useScrollAnimation";
import { TensileCanvas } from "@/components/TensileCanvas";
import { useSEO } from "@/hooks/useSEO";

const values = [
  { num: "01", title: "Site first", desc: "Every decision begins with the specific place and its specific conditions. We do not fit sites to solutions — we fit solutions to sites." },
  { num: "02", title: "Honesty of structure", desc: "We do not hide steel behind cladding or pretend a fabric is weightless. The structure is part of the expression." },
  { num: "03", title: "In-house all the way", desc: "Design, engineering, fabrication and installation are carried out by one team. Handovers multiply error. We eliminate them." },
  { num: "04", title: "Long life, low maintenance", desc: "A structure that requires constant attention is not a solution. We specify materials and details that hold their quality." },
];

const timeline = [
  { year: "2008", event: "Shaukat Rauf begins his international career at Haif Trading & Contracting, Riyadh — 6 years of structural steel erection, fabrication and site supervision across Saudi Arabia." },
  { year: "2016", event: "Returns to Pakistan. Works with Sarwar & Company on the KOTO Hydro Power Project; then leads structural erection at FWO (Frontier Works Organization)." },
  { year: "2019", event: "Joins Descon Engineering Ltd. as Foreman — Pakistan's largest engineering company — bringing 11 years of combined international and local experience." },
  { year: "2021", event: "Landmark institutional project: tensile shade structures for PAF (Pakistan Air Force). Government House and Pakistan Radio – Islamabad projects completed." },
  { year: "2023", event: "Portfolio grows to include Nestlé, KFC, ECS, Emporium Tower, Hamid Latif Hospital, Beaconhouse / BNU and multiple DHA & Bahria Town housing societies." },
  { year: "2025", event: "100+ projects delivered. Clients span housing societies, corporate companies, defence establishments, hospitals, schools and private residences across Pakistan." },
];

export default function AboutPage() {
  useSEO({
    title: "About TSP Tensile | 15+ Years Excellence in Tensile Architecture Pakistan",
    description: "Learn about TSP Tensile's engineering heritage, leadership under CEO Shaukat Rauf, and over 100+ completed tensile membrane and parking shade projects across Pakistan.",
    path: "/about",
    keywords: "about tsp tensile, tensile shade company pakistan, shaukat rauf ceo, tensile architecture manufacturer lahore",
    breadcrumbs: [
      { name: "About", url: "/about" }
    ]
  });

  const { ref: r1, isInView: iv1 } = useScrollAnimation({ amount: 0.15 });
  const { ref: r2, isInView: iv2 } = useScrollAnimation({ amount: 0.1 });
  const { ref: r3, isInView: iv3 } = useScrollAnimation({ amount: 0.1 });

  return (
    <div className="inner-page">
      <section className="page-hero" style={{ background: "var(--ink)" }}>
        <div className="tensile-canvas-wrap"><TensileCanvas /></div>
        <div className="container page-hero-content">
          <motion.p className="eyebrow" style={{ color: "var(--sage)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>About TSP Tensile Structures</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
            We make structures that belong where they are placed.
          </motion.h1>
          <motion.p className="page-hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Led by Shaukat Rauf — 15+ years of structural engineering experience. 100+ projects. One conviction: that the space between a structure and its site is where the real design lives.
          </motion.p>
        </div>
      </section>

      {/* Statement */}
      <section className="about-statement" ref={r1}>
        <div className="container">
          <motion.div className="about-statement-inner" variants={staggerContainer} initial="hidden" animate={iv1 ? "visible" : "hidden"}>
            <motion.p className="eyebrow" variants={fadeUp}>Who we are</motion.p>
            <motion.blockquote variants={fadeUp}>
              "The best shade structure is one you stop noticing — because it has become part of the place."
            </motion.blockquote>
            <motion.p variants={fadeUp}>
              TSP Tensile (Tensile Shed &amp; PVC Fabric) is led by Engr. Shaukat Rauf, with workshops on Ferozepur Road, Lahore and in G-12/4, Islamabad, and is open 24 hours. We design, engineer, fabricate and install custom tensile shade and membrane structures for residential, commercial, hospitality and institutional clients across Pakistan.
            </motion.p>
            <motion.p variants={fadeUp}>
              We are not a shade supplier with a catalogue. Every structure we build begins with a site visit, a conversation and a design that responds to the specific place. Our team carries the idea from the first sketch to the final bolt — without handovers.
            </motion.p>
            <motion.div variants={fadeUp} style={{ marginTop: "24px" }}>
              <a
                href="/contact"
                className="btn btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#0E2A38",
                  color: "#FFFFFF",
                  padding: "13px 26px",
                  borderRadius: "100px",
                  fontWeight: 700,
                  fontSize: "14px",
                  boxShadow: "0 8px 24px rgba(14, 42, 56, 0.25)",
                  textDecoration: "none"
                }}
              >
                <FileText size={18} style={{ color: "#F59E0B" }} />
                <span>Book a Free Site Survey</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values" ref={r2}>
        <div className="container">
          <motion.div variants={staggerContainer} initial="hidden" animate={iv2 ? "visible" : "hidden"}>
            <motion.p className="eyebrow" variants={fadeUp}>What we believe</motion.p>
            <motion.h2 variants={fadeUp}>Four values that shape every project.</motion.h2>
            <div className="values-grid">
              {values.map((v) => (
                <motion.div key={v.num} className="value-card" variants={fadeUp}>
                  <span className="value-num">{v.num}</span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline-section" ref={r3}>
        <div className="container">
          <motion.div variants={staggerContainer} initial="hidden" animate={iv3 ? "visible" : "hidden"}>
            <motion.p className="eyebrow" variants={fadeUp}>Our history</motion.p>
            <motion.h2 variants={fadeUp}>15+ years of engineering excellence.</motion.h2>
            <div className="about-timeline">
              {timeline.map((item, i) => (
                <motion.div key={item.year} className="about-timeline-item" variants={fadeUp} custom={i}>
                  <span className="about-timeline-year">{item.year}</span>
                  <div className="about-timeline-dot" />
                  <p>{item.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CEO link */}
      <section className="page-cta-band">
        <div className="container">
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
            <motion.p className="eyebrow" variants={fadeUp}>Meet the team</motion.p>
            <motion.h2 variants={fadeUp}>The person behind TSP Tensile Structures.</motion.h2>
            <motion.p variants={fadeUp}>Learn about the vision that shaped the practice.</motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 28 }}>
              <Link href="/about/ceo" className="button button-solid" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                About the CEO <ArrowUpRight size={17} />
              </Link>
              <Link href="/contact" className="button button-outline" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                Get in touch <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
      <GuideBlock path="/about" />
    </div>
  );
}
