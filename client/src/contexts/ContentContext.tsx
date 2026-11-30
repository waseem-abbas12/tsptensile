import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

// ── Default data (same as what's hardcoded in pages) ──────────────────────

export interface Project {
  id: string;
  title: string;
  type: string;
  city: string;
  system: string;
  image: string;
  year: string;
  area: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  designation: string;
  project: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  name: string;
  faqs: FaqItem[];
}

export interface Office {
  city: string;
  address: string;
  phone: string;
  email: string;
}

export interface CeoData {
  name: string;
  title: string;
  intro: string;
  years: string;
  projects: string;
  teamSize: string;
  quotes: string[];
}

export interface CompanyData {
  name: string;
  tagline: string;
  heroHeading: string;
  heroSub: string;
  phone: string;
  email: string;
  whatsapp: string;
  workingHours: string;
}

export interface FabricRate {
  id: string;
  name: string;
  origin: string;
  gsm: string;
  ratePerSqFt: number;
  warranty: string;
  lifespan: string;
  desc: string;
  recommended?: boolean;
}

export interface StructureTypeOption {
  id: string;
  name: string;
  multiplier: number;
  defaultLengthFt: number;
  defaultWidthFt: number;
  desc: string;
}

export interface SteelFinishOption {
  id: string;
  name: string;
  rateAddonPerSqFt: number;
  desc: string;
}

export interface CityOption {
  id: string;
  name: string;
  multiplier: number;
  desc: string;
}

export interface AppSettings {
  announcementEnabled: boolean;
  announcementTextUrdu: string;
  announcementTextEn: string;
  announcementBadge: string;
  bannerDiscountText: string;
  showAppFloatingBanner: boolean;
  appDirectApkUrl: string;
  appPlayStoreUrl: string;
  customWhatsAppQuoteNumber: string;
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  announcementEnabled: true,
  announcementTextUrdu: "موبائل ایپ لائیو: ریئل ٹائم تخمینہ کیلکولیٹر اور 2.4x ایچ ڈی زوم فیچر کے ساتھ",
  announcementTextEn: "Open 24 hours — call or WhatsApp 0302 4001063 for a free site survey.",
  announcementBadge: "OFFICIAL APP",
  bannerDiscountText: "Get Free 3D Renders & Turnkey Site Survey Booking via App",
  showAppFloatingBanner: true,
  appDirectApkUrl: "",
  appPlayStoreUrl: "",
  customWhatsAppQuoteNumber: "923024001063",
};

export interface CalculatorConfig {
  minOrderSqFt: number;
  minOrderAmountPkr: number;
  whatsappRecipient: string;
  disclaimer: string;
  discountPercent?: number;
  fabrics: FabricRate[];
  structures: StructureTypeOption[];
  steelFinishes: SteelFinishOption[];
  cities: CityOption[];
}

export interface SiteContent {
  company: CompanyData;
  ceo: CeoData;
  projects: Project[];
  testimonials: Testimonial[];
  faqCategories: FaqCategory[];
  offices: Office[];
  calculator: CalculatorConfig;
  appSettings: AppSettings;
}

const DEFAULT_IMAGES = {
  hero: "/images/hero.jpg",
  pool: "/images/commercial.jpg",
  walkway: "/images/walkway.jpg",
  detail: "/images/detail.jpg",
};

export const DEFAULT_CALCULATOR_CONFIG: CalculatorConfig = {
  minOrderSqFt: 120,
  minOrderAmountPkr: 65000,
  whatsappRecipient: "923024001063",
  disclaimer: "Exact pricing is given in writing after a free site survey.",
  fabrics: [
    {
      id: "german_pvdf_900",
      name: "international grade Valmex PVDF (900 GSM)",
      origin: "internationaly",
      gsm: "900 GSM",
      ratePerSqFt: 680,
      warranty: "As per written quotation",
      lifespan: "20–25 Years",
      desc: "Premium international tensile fabric with self-cleaning PVDF lacquer and UV deflection.",
      recommended: true
    },
    {
      id: "french_ferrari_1050",
      name: "international grade PVDF (1050 GSM)",
      origin: "France",
      gsm: "1050 GSM",
      ratePerSqFt: 890,
      warranty: "As per written quotation",
      lifespan: "25–30 Years",
      desc: "Heavy-duty Précontraint architectural membrane for extreme wind and storm stability."
    },
    {
      id: "ptfe_glass",
      name: "Architectural PTFE / Woven Glass Fibre",
      origin: "Japan / internationaly",
      gsm: "1250 GSM",
      ratePerSqFt: 1650,
      warranty: "As per written quotation",
      lifespan: "35+ Years",
      desc: "Permanent Class A1 non-combustible landmark membrane with diffused natural daylight."
    },
    {
      id: "commercial_hdpe",
      name: "Heavy-Duty UV Knitted HDPE Shade Cloth",
      origin: "Korea / UAE",
      gsm: "340 GSM",
      ratePerSqFt: 340,
      warranty: "As per written quotation",
      lifespan: "10–12 Years",
      desc: "95% shade density, micro-perforated breathable mesh for rapid air circulation."
    },
    {
      id: "korean_pvdf_750",
      name: "Korean Commercial PVDF Membrane (750 GSM)",
      origin: "South Korea",
      gsm: "750 GSM",
      ratePerSqFt: 490,
      warranty: "As per written quotation",
      lifespan: "12–15 Years",
      desc: "Economical 100% waterproof lacquer membrane for residential car porches and plazas."
    }
  ],
  structures: [
    {
      id: "cantilever_car",
      name: "Cantilever Car Parking Shade (Single / Double Post)",
      multiplier: 1.0,
      defaultLengthFt: 18,
      defaultWidthFt: 10,
      desc: "Zero front column obstruction. Seamless vehicle parking for 1, 2, 3 or more bays."
    },
    {
      id: "conical_umbrella",
      name: "Conical Gazebo / High-Peak Umbrella Shade",
      multiplier: 1.15,
      defaultLengthFt: 16,
      defaultWidthFt: 16,
      desc: "Central mast cone structure, ideal for courtyard dining, rooftop terraces, cafes and pool pavilions."
    },
    {
      id: "hypar_sail",
      name: "Hyperbolic Paraboloid (Hypar) Tension Sail",
      multiplier: 1.20,
      defaultLengthFt: 20,
      defaultWidthFt: 15,
      desc: "Sculptural 3D twisted surface with opposite opposing curvatures. Spectacular modern architectural visual."
    },
    {
      id: "covered_walkway",
      name: "Curved Arch Covered Walkway / Pathway Canopy",
      multiplier: 1.10,
      defaultLengthFt: 40,
      defaultWidthFt: 8,
      desc: "Linear continuous covered canopy with integrated rainwater drainage channels for hospital/hotel corridors."
    },
    {
      id: "rooftop_pergola",
      name: "Rooftop / Terrace Tensile Pergola",
      multiplier: 1.12,
      defaultLengthFt: 20,
      defaultWidthFt: 15,
      desc: "High wind-load rated roof frame with chemical anchor tie-ins to concrete slab."
    },
    {
      id: "industrial_shed",
      name: "Industrial PEB Tensile Roof / Factory Shed",
      multiplier: 0.95,
      defaultLengthFt: 50,
      defaultWidthFt: 30,
      desc: "Large clear-span structural steel truss coverage with lightweight tensioned fabric roof."
    }
  ],
  steelFinishes: [
    {
      id: "ms_powder_coated",
      name: "Grade-50 Structural Steel + Oven-Baked Powder Coating",
      rateAddonPerSqFt: 0,
      desc: "Heavy circular/tubular mild steel posts with zinc chromate epoxy primer and polyurethane powder coating (Standard)."
    },
    {
      id: "hot_dip_galv",
      name: "Hot-Dip Galvanized (80 Microns) + Dual Coat",
      rateAddonPerSqFt: 120,
      desc: "Extreme anti-rust protection for humid areas, chemical atmospheres and zero-maintenance rooftop setups."
    },
    {
      id: "ss_316_marine",
      name: "Marine-Grade Stainless Steel (SS-316) Hardware & Wire Ropes",
      rateAddonPerSqFt: 280,
      desc: "Architectural grade stainless steel tensioners, turnbuckles, wire cables & plates for coastal and luxury villas."
    }
  ],
  cities: [
    {
      id: "lahore",
      name: "Lahore (Head Office & Yard)",
      multiplier: 1.0,
      desc: "Free on-site laser survey, zero intercity mobilization cost."
    },
    {
      id: "islamabad",
      name: "Islamabad & Rawalpindi Desk",
      multiplier: 1.04,
      desc: "Dedicated Northern engineering team, 24-hour site survey turnaround."
    },
    {
      id: "peshawar",
      name: "Peshawar & KPK Region",
      multiplier: 1.07,
      desc: "Engineered for high wind pressures and valley weather extremes."
    },
    {
      id: "faisalabad",
      name: "Faisalabad, Sialkot & Gujranwala",
      multiplier: 1.04,
      desc: "Rapid delivery across central Punjab industrial belt."
    },
    {
      id: "karachi",
      name: "Karachi & Coastal Area",
      multiplier: 1.12,
      desc: "Special marine coastal rust-proofing and coastal wind engineering."
    },
    {
      id: "multan",
      name: "Multan, Bahawalpur & South Punjab",
      multiplier: 1.05,
      desc: "High solar radiation deflection and extreme summer heat resistance."
    }
  ]
};

export const DEFAULT_CONTENT: SiteContent = {
  company: {
    name: "TSP Tensile Structures",
    tagline: "Tensile Membrane Structures & Cantilever Car Parking Shades",
    heroHeading: "Pakistan's Premier Tensile Architecture & Cantilever Car Parking Shades",
    heroSub: "Custom-engineered cantilever parking shades, tensile membrane roofs, and commercial canopies in Lahore, Islamabad, Rawalpindi & Karachi. In-house fabrication, international grade PVDF fabric.",
    phone: "0302 4001063",
    email: "info@tsptensile.pk",
    whatsapp: "923024001063",
    workingHours: "Open 24 hours, 7 days a week",
  },
  ceo: {
    name: "Shaukat Rauf",
    title: "Founder & Chief Executive",
    intro: "Shaukat Rauf is a Mechanical & Architectural Engineering professional with 18+ years of experience spanning Saudi Arabia and Pakistan. After a distinguished career with companies including Haif Trading & Contracting (Riyadh), SAJCO, Sarwar & Company, FWO and Descon Engineering, he channelled his deep expertise in structural steel fabrication, tensile structures and PVC fabric systems into building TSP Tensile Structures — Pakistan's premier design-led tensile architecture practice.",
    years: "18+",
    projects: "120+",
    teamSize: "24",
    quotes: [
      "Eighteen years of steel and fabric have taught me one thing: precision at the connection is where every great structure begins.",
      "We do not sell shade. We engineer solutions — from site measurement and structural design through to PVC hot-air welding and final tensioning.",
      "Pakistan's climate is demanding. That is why we specify materials and details built to last, not to impress on day one and fail by year three.",
    ],
  },
  projects: [
    {
      id: "01",
      title: "Executive Cantilever Car Parking Bays",
      type: "Commercial",
      city: "Lahore",
      system: "Heavy Steel Cantilever · Architectural PVDF",
      image: "/images/hero.jpg",
      year: "2025",
      area: "850 m²",
      description: "Flagship luxury cantilevered tensile canopy sheltering executive fleet parking with zero front-column obstruction, 316 marine-grade stainless rigging, and 15-year weatherproofing."
    },
    {
      id: "02",
      title: "Arch Cantilever Luxury Driveway Canopy",
      type: "Residential",
      city: "Islamabad",
      system: "Tubular Steel Arches · Curved PVC/PVDF",
      image: "/images/project_cantilever_parking.jpg",
      year: "2025",
      area: "420 m²",
      description: "Custom-engineered arched cantilever tensile car parking structure for high-end residential estates, combining sleek white tubular framing with high UV-reflective membrane."
    },
    {
      id: "03",
      title: "The Grand Arrival Canopy",
      type: "Commercial",
      city: "Lahore",
      system: "PTFE Membrane · Steel Mast Tensioning",
      image: "/images/hero_luxury.jpg",
      year: "2024",
      area: "560 m²",
      description: "Double-curved hyperbolic paraboloid white PTFE architectural membrane canopy suspended by tapered steel masts over a prestigious corporate campus entrance."
    },
    {
      id: "04",
      title: "National EV Fast-Charging Station Canopy",
      type: "Commercial",
      city: "Lahore",
      system: "Cantilever Wing · EV Infrastructure Shade",
      image: "/images/project_ev_charging_canopy.jpg",
      year: "2024",
      area: "350 m²",
      description: "Custom-fabricated architectural cantilever tensile canopy sheltering electric vehicle (EV) fast-charging infrastructure at an elite colonial heritage landmark estate in Lahore."
    },
    {
      id: "05",
      title: "Radio Pakistan Executive Parking Canopy",
      type: "Government",
      city: "Islamabad",
      system: "Cantilever Arch · Tensile Membrane",
      image: "/images/project_radio_pakistan.jpg",
      year: "2024",
      area: "650 m²",
      description: "Custom-engineered double cantilever arch tensile car parking structure for the national broadcasting headquarters (Radio Pakistan), sheltering executive vehicles with high UV-reflective membrane."
    },
    {
      id: "06",
      title: "DHA Luxury Villa Row Gate & Driveway Shades",
      type: "Residential",
      city: "Lahore",
      system: "Modular Cantilever · Architectural Awning",
      image: "/images/project_dha_street_villas.jpg",
      year: "2024",
      area: "480 m²",
      description: "Continuous custom cantilever tensile driveway canopies designed for modern luxury townhouses in DHA Phase 6, featuring sleek minimal steel frames and high-tension membrane."
    },
    {
      id: "07",
      title: "Padel & Multi-Sport Arena Long-Span Roof",
      type: "Commercial",
      city: "Lahore",
      system: "Barrel Vault Arch · Tensile Roof",
      image: "/images/project_sports_arena.jpg",
      year: "2024",
      area: "1,800 m²",
      description: "Massive clear-span structural steel arched truss framework covered with weatherproof tensile membrane for professional indoor padel courts and sports facilities."
    },
    {
      id: "08",
      title: "Villa Pool Terrace Tensile Membrane",
      type: "Residential",
      city: "Islamabad",
      system: "Hyperbolic Paraboloid · Tension Cable",
      image: "/images/luxury_pool.jpg",
      year: "2023",
      area: "180 m²",
      description: "Sculptural sail shade structure spanning private villa swimming pool and travertine deck in F-7 Islamabad, engineered for optimal seasonal sun protection."
    },
    {
      id: "09",
      title: "Garden Link Covered Walkway",
      type: "Hospitality",
      city: "Rawalpindi",
      system: "PTFE Tensioned · Timber & Steel",
      image: "/images/luxury_walkway.jpg",
      year: "2024",
      area: "95 m × 3.2 m",
      description: "Undulating covered tensile walkway connecting hotel suites with lush landscaped pavilions, filtering soft natural daylight while deflecting rain."
    },
    {
      id: "10",
      title: "PAF Base Shade & Canopy Structures",
      type: "Government",
      city: "Lahore",
      system: "Heavy Steel · PVC Membrane",
      image: "/images/hero.jpg",
      year: "2023",
      area: "900 m²",
      description: "Custom tensile shade and cantilever canopy structures fabricated and installed at Pakistan Air Force base — engineered to defence-grade standards with heavy-duty galvanised steel frames and high-UV-resistant fabric."
    },
    {
      id: "11",
      title: "Hamid Latif Hospital Entrance Canopy",
      type: "Healthcare",
      city: "Lahore",
      system: "Cantilever Arch · Architectural Canopy",
      image: "/images/commercial.jpg",
      year: "2023",
      area: "320 m²",
      description: "Patient-facing entrance canopy structure for Hamid Latif Hospital — providing full rain and sun protection at the main drop-off point, engineered for high foot-traffic and 24/7 operational durability."
    },
    {
      id: "12",
      title: "Governor House Shading & Landscape Structures",
      type: "Government",
      city: "Lahore",
      system: "Bespoke Steel · Tensile & Fabric",
      image: "/images/walkway.jpg",
      year: "2022",
      area: "Confidential",
      description: "Custom-designed shading and architectural tensile structures installed at Governor House, Lahore — fabricated and installed to exacting government specifications with premium-grade materials."
    },
  ],
  testimonials: [
    { quote: "We'd used other shade contractors before. The difference with TSP Tensile was immediate — they came to site, asked questions nobody else had asked, and came back with something that genuinely fitted the space.", author: "Tariq Mahmood", designation: "Director, Gulberg Commercial Properties", project: "Corporate Canopy · Lahore 2024" },
    { quote: "The pool canopy has changed how we use the house. We're outside from morning to evening now. The fact that it looks considered — not like an afterthought — is what I'm most pleased about.", author: "Sana Mirza", designation: "Homeowner", project: "Residential Pool Shade · Islamabad 2023" },
    { quote: "From the first site visit to handover, I knew exactly what was happening and why. The team stayed on site until the tensioning was right. That level of care is rare in Pakistan.", author: "Usman Farooqi", designation: "Managing Director, The Jasmine Hotel", project: "Terrace Walkway · Rawalpindi 2024" },
    { quote: "They solved a drainage problem three other contractors had ignored for two years. The membrane channels water exactly where we needed it. No complaints since day one.", author: "Rabia Chaudhry", designation: "Estate Manager, DHA Villa Complex", project: "Entry Canopy · Lahore 2023" },
  ],
  faqCategories: [
    {
      name: "Getting started",
      faqs: [
        { question: "How do I get a quote?", answer: "Share your city, project type and a few photos or dimensions via our contact page or WhatsApp. Our team reviews every brief personally and comes back with the right next step — usually a follow-up call or a site visit." },
        { question: "Do you visit the site before quoting?", answer: "For projects above a certain scale, a site visit is essential. For smaller residential projects, good photos and dimensions are often enough to prepare a preliminary estimate." },
        { question: "What information do I need to provide?", answer: "City and specific location, approximate dimensions or area required, intended use (parking, garden, pool, commercial, etc.), any budget range you have in mind, and photos of the space if available." },
        { question: "How long does it take to get a quote?", answer: "A preliminary estimate is usually ready within 1–2 working days. A detailed quotation with material specifications and structural parameters typically takes 3–5 days." },
      ],
    },
    {
      name: "Materials & Design",
      faqs: [
        { question: "What materials do you use?", answer: "We work with PVC-coated polyester, HDPE shade cloth, PTFE-coated glass fibre, ETFE foil and polycarbonate. The right material depends on your climate, budget, lifespan requirement and aesthetic intent." },
        { question: "Can the design be custom?", answer: "Every project we do is custom. We do not work from a fixed catalogue. The geometry, material, colour and structural system are all designed for the specific site." },
        { question: "Can you match an existing colour or finish?", answer: "Yes. PVC and HDPE fabrics are available in a wide range of standard colours. Custom colour matching is possible for PVC at a minimum order quantity." },
        { question: "How do I choose between HDPE and PVC?", answer: "HDPE is lighter, breathable and more affordable — suited for residential and recreational use. PVC is heavier, fully waterproof and longer-lasting — suited for commercial and institutional use. We will recommend the right one for your project." },
      ],
    },
    {
      name: "Installation & Timeline",
      faqs: [
        { question: "How long does installation take?", answer: "A residential shade typically takes 2–3 days on site. A larger commercial structure with multiple masts may take 1–2 weeks. We confirm a timeline after scoping your project." },
        { question: "Do you handle everything — design, fabrication and installation?", answer: "Yes. Our service is designed as one joined-up process from concept through installation and aftercare. You do not manage separate contractors." },
        { question: "What happens if weather delays the installation?", answer: "We account for weather windows in our scheduling, particularly for tensioning operations. Delays due to weather are communicated immediately and rescheduled at no additional cost." },
      ],
    },
    {
      name: "Maintenance & Warranty",
      faqs: [
        { question: "What maintenance does a tensile structure require?", answer: "PVC and PTFE membranes are largely self-cleaning with rainfall. An annual inspection of cable tensions, connection hardware and drainage is recommended. HDPE shade cloth should be checked annually for UV degradation." },
        { question: "Do you offer a warranty?", answer: "Yes. Warranty terms are written into your quotation, so you know exactly what is covered before work starts." },
        { question: "Can you repair an existing structure?", answer: "We assess existing structures from other installers on a case-by-case basis. Repairs, re-tensioning and fabric replacement are all services we offer." },
      ],
    },
  ],
  offices: [
    { city: "Lahore", address: "Ferozepur Road, Lahore, Punjab", phone: "0302 4001063", email: "info@tsptensile.pk" },
    { city: "Islamabad", address: "F-8 Markaz, Islamabad, ICT", phone: "0302 4001063", email: "info@tsptensile.pk" },
    { city: "Rawalpindi", address: "Saddar, Rawalpindi, Punjab", phone: "0302 4001063", email: "info@tsptensile.pk" },
  ],
  calculator: DEFAULT_CALCULATOR_CONFIG,
  appSettings: DEFAULT_APP_SETTINGS,
};

// ── Context ────────────────────────────────────────────────────────────────

const STORAGE_KEY = "ff_site_content";

interface ContentContextType {
  content: SiteContent;
  updateContent: (patch: Partial<SiteContent>) => void;
  updateCompany: (patch: Partial<CompanyData>) => void;
  updateCeo: (patch: Partial<CeoData>) => void;
  updateCalculator: (patch: Partial<CalculatorConfig>) => void;
  updateAppSettings: (patch: Partial<AppSettings>) => void;
  setProjects: (projects: Project[]) => void;
  setTestimonials: (testimonials: Testimonial[]) => void;
  setFaqCategories: (cats: FaqCategory[]) => void;
  setOffices: (offices: Office[]) => void;
  resetToDefaults: () => void;
  exportData: () => void;
  importData: (json: string) => boolean;
}

const ContentContext = createContext<ContentContextType | null>(null);

// House rules applied to any saved/admin content as well as the defaults:
// no prices, no unverifiable brand or "#1" claims, correct hours and Lahore location.
function cleanText(t: string): string {
  let out = t
    .replace(/Pakistan's #1 /g, "")
    .replace(/German Mehler[^,.;)"]*|French Serge Ferrari|Serge Ferrari|German PVDF|German PVC/g, "international grade fabric")
    .replace(/DHA Phase 5,? (Commercial, )?Lahore/g, "Ferozepur Road, Lahore")
    .replace(/Monday\s*[–-]\s*Saturday,?\s*9:00\s*am\s*[–-]\s*6:00\s*pm/gi, "Open 24 hours, 7 days a week");
  if (/(PKR|Rs\.?)\s?\d/.test(out)) {
    const kept = out.split(/(?<=[.!?])\s+/).filter((sent) => !/(PKR|Rs\.?)\s?\d/.test(sent));
    out = kept.length ? kept.join(" ") : "Pricing is given in writing after a free site survey.";
  }
  return out;
}
export function sanitizeContent<T>(v: T): T {
  if (typeof v === "string") return cleanText(v) as unknown as T;
  if (Array.isArray(v)) return v.map((x) => sanitizeContent(x)) as unknown as T;
  if (v && typeof v === "object") {
    const o: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) o[k] = sanitizeContent(val);
    return o as T;
  }
  return v;
}

function loadFromStorage(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw);
    
    // --- AUTO-FIX SCRIPT ---
    // Automatically fix any old broken unsplash or manus-storage image links in user's saved data
    if (parsed.projects && Array.isArray(parsed.projects)) {
      const defaultImgs = [DEFAULT_IMAGES.hero, DEFAULT_IMAGES.pool, DEFAULT_IMAGES.walkway, DEFAULT_IMAGES.detail];
      parsed.projects = parsed.projects.map((p: any, index: number) => {
        if (p.image && (p.image.includes('unsplash.com') || p.image.includes('manus-storage'))) {
          p.image = defaultImgs[index % defaultImgs.length];
        }
        return p;
      });
    }
    // CEO auto-fix: update old placeholder names to Shaukat Rauf
    if (parsed.ceo && (parsed.ceo.name === "Khalid Ahmed" || parsed.ceo.name === "Shaukat Bhullar" || !parsed.ceo.name)) {
      parsed.ceo.name = "Shaukat Rauf";
      if (parsed.ceo.intro) {
        parsed.ceo.intro = parsed.ceo.intro.replace(/Khalid Ahmed|Khalid|Shaukat Bhullar/g, "Shaukat Rauf");
      }
    }
    // Phone & WhatsApp auto-fix: update old dummy numbers to 0302 4001063
    if (parsed.company) {
      if (parsed.company.phone === "+92 300 1234567" || parsed.company.phone === "0348 1816618" || !parsed.company.phone) {
        parsed.company.phone = "0302 4001063";
      }
      if (!parsed.company.whatsapp || parsed.company.whatsapp === "923001234567" || parsed.company.whatsapp === "923481816618") {
        parsed.company.whatsapp = "923024001063";
      }
    }
    // --- END AUTO-FIX ---

    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      company: { ...DEFAULT_CONTENT.company, ...parsed.company },
      ceo: { ...DEFAULT_CONTENT.ceo, ...parsed.ceo },
      calculator: { ...DEFAULT_CALCULATOR_CONFIG, ...(parsed.calculator || {}) },
      appSettings: { ...DEFAULT_APP_SETTINGS, ...(parsed.appSettings || {}) },
    };
  } catch (err) {
    console.error("Failed to load from storage", err);
    return DEFAULT_CONTENT;
  }
}

async function saveToGlobal(data: SiteContent) {
  try {
    // Save to local storage for immediate offline/cache fallback
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    
    // Also push to the global Vercel KV via API
    await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        password: "formfield2026", // Admin token
        content: data 
      })
    });
  } catch (err) {
    console.error("Failed to save to global database:", err);
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => sanitizeContent(loadFromStorage()));
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    fetch("/api/content")
      .then(res => {
        const ct = res.headers.get("content-type");
        if (res.ok && ct && ct.includes("application/json")) {
          return res.json();
        }
        return null;
      })
      .then(json => {
        if (json && json.success && json.data) {
          const parsed = json.data;
          if (parsed.ceo && (parsed.ceo.name === "Khalid Ahmed" || parsed.ceo.name === "Shaukat Bhullar" || !parsed.ceo.name)) {
            parsed.ceo.name = "Shaukat Rauf";
            if (parsed.ceo.intro) {
              parsed.ceo.intro = parsed.ceo.intro.replace(/Khalid Ahmed|Khalid|Shaukat Bhullar/g, "Shaukat Rauf");
            }
          }
          if (parsed.company) {
            if (parsed.company.phone === "+92 300 1234567" || parsed.company.phone === "0348 1816618" || !parsed.company.phone) {
              parsed.company.phone = "0302 4001063";
            }
            if (!parsed.company.whatsapp || parsed.company.whatsapp === "923001234567" || parsed.company.whatsapp === "923481816618") {
              parsed.company.whatsapp = "923024001063";
            }
          }
          const merged = {
            ...DEFAULT_CONTENT,
            ...parsed,
            company: { ...DEFAULT_CONTENT.company, ...parsed?.company },
            ceo: { ...DEFAULT_CONTENT.ceo, ...parsed?.ceo },
            calculator: { ...DEFAULT_CALCULATOR_CONFIG, ...(parsed?.calculator || {}) },
            appSettings: { ...DEFAULT_APP_SETTINGS, ...(parsed?.appSettings || {}) },
          };
          setContent(sanitizeContent(merged));
          // Sync cache
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        }
      })
      .catch(err => console.error("Could not fetch global content", err))
      .finally(() => setIsLoaded(true));
  }, []);

  const save = (updated: SiteContent) => {
    setContent(updated);
    saveToGlobal(updated);
  };

  const updateContent = (patch: Partial<SiteContent>) => save({ ...content, ...patch });
  const updateCompany = (patch: Partial<CompanyData>) => save({ ...content, company: { ...content.company, ...patch } });
  const updateCeo = (patch: Partial<CeoData>) => save({ ...content, ceo: { ...content.ceo, ...patch } });
  const updateCalculator = (patch: Partial<CalculatorConfig>) => save({ ...content, calculator: { ...content.calculator, ...patch } });
  const updateAppSettings = (patch: Partial<AppSettings>) => save({ ...content, appSettings: { ...(content.appSettings || DEFAULT_APP_SETTINGS), ...patch } });
  const setProjects = (projects: Project[]) => save({ ...content, projects });
  const setTestimonials = (testimonials: Testimonial[]) => save({ ...content, testimonials });
  const setFaqCategories = (faqCategories: FaqCategory[]) => save({ ...content, faqCategories });
  const setOffices = (offices: Office[]) => save({ ...content, offices });
  const resetToDefaults = () => { 
    localStorage.removeItem(STORAGE_KEY); 
    setContent(DEFAULT_CONTENT);
    saveToGlobal(DEFAULT_CONTENT);
  };

  const exportData = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "tsptensile-master-content.json"; a.click();
    URL.revokeObjectURL(url);
  };

  const importData = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json);
      const merged = { 
        ...DEFAULT_CONTENT, 
        ...parsed, 
        company: { ...DEFAULT_CONTENT.company, ...parsed.company }, 
        ceo: { ...DEFAULT_CONTENT.ceo, ...parsed.ceo },
        calculator: { ...DEFAULT_CALCULATOR_CONFIG, ...(parsed.calculator || {}) },
        appSettings: { ...DEFAULT_APP_SETTINGS, ...(parsed.appSettings || {}) }
      };
      save(merged);
      return true;
    } catch { return false; }
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, updateCompany, updateCeo, updateCalculator, updateAppSettings, setProjects, setTestimonials, setFaqCategories, setOffices, resetToDefaults, exportData, importData }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be inside ContentProvider");
  return ctx;
}
