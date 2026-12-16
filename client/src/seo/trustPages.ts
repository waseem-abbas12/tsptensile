// Extra visible + prerendered content for the trust pages (about, CEO, engineering, FAQ,
// process, solutions, projects, locations). Facts only from seo/STATE.md and site.ts:
// phone 0302 4001063, Engr. Shaukat Rauf, open 24 hours, workshops Ferozepur Road Lahore and
// G-12/4 Islamabad, international grade PVC fabric, free site survey, structural warranty up to 15 years.
// The business makes and installs NEW shades only. No prices, no invented projects.
import type { GuideSection } from "./homeGuide";

export const TRUST_SECTIONS: Record<string, GuideSection[]> = {
  "/about": [
    {
      h2: "Who TSP Tensile is",
      paras: [
        "TSP Tensile stands for Tensile Shed & PVC Fabric. We are a design, fabrication and installation company led by Engr. Shaukat Rauf, who has 15+ years of experience in structural steel and tensile work in Saudi Arabia and Pakistan. More than 100 projects have been delivered for housing societies, corporate companies, defence establishments, hospitals, schools and private homes.",
        "One team handles the whole job: the free site survey, the design, the written quotation, fabrication in our own workshop, and installation on site. That means the engineer who measures your driveway is the same team that builds the frame, so nothing is lost between a salesperson and a factory.",
      ],
      links: [["/about/ceo", "About Engr. Shaukat Rauf"], ["/process", "Our process, step by step"]],
    },
    {
      h2: "What we make",
      paras: [
        "Car parking shades in cantilever, wall mounted, 4-pole and double-side designs; car porch shades for homes; tensile structures in arch, pyramid, sail and umbrella shapes; walkway and entrance canopies; school, mosque and hospital shades; rooftop and pool shades; and steel sheds for industry and farms. Every structure uses international grade PVC coated tensile fabric that is waterproof, heat proof and UV-protected, on a steel frame that is primed and painted in our own workshop.",
      ],
      links: [["/car-parking-shades", "Car parking shades"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/industrial-shed-lahore", "Industrial sheds"], ["/solutions", "All shade solutions"]],
    },
    {
      h2: "Where we work",
      paras: [
        "Our Lahore workshop is on Ferozepur Road and our Islamabad workshop is in G-12/4, near Suzuki Stop. From these two workshops we survey, build and install in Lahore, Islamabad and Rawalpindi, and we take projects in Karachi, Multan, Peshawar, Sialkot and Faisalabad on request. We do not claim an office in those five cities; the work is organised from Lahore or Islamabad.",
        "The phone and WhatsApp line, 0302 4001063, is open 24 hours a day.",
      ],
      links: [["/locations", "Areas we serve"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"]],
    },
    {
      h2: "How we work, and what we do not do",
      paras: [
        "Every job starts with a free site survey. Our engineer measures the space, checks the wall or ground where posts will stand, notes sun direction, wind and drainage, and talks through designs and colours with you. A written quotation follows, with the structural warranty terms (up to 15 years) written into it.",
        "We make and install new shades only. We do not repair or re-tension old shades; if an old shade is past saving, we can survey the site and build a new one. We also do not publish fixed rates, because the cost depends on the number of cars, the design, the fabric and the foundation, so you receive a written quotation after the survey instead.",
      ],
      links: [["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/tensile-fabric-replacement", "A new shade to replace an old one"]],
    },
    {
      h2: "Book a free site survey",
      paras: ["Call or WhatsApp 0302 4001063 and tell us your city, your area and how many cars or how much space you want to cover. A photo of the spot helps us give you an early idea before the visit."],
      links: [["/contact", "Contact TSP Tensile"], ["/shade-selector", "Which shade do I need?"]],
    },
  ],

  "/about/ceo": [
    {
      h2: "Engineering background",
      paras: [
        "Engr. Shaukat Rauf is a mechanical and architectural engineering professional with 15+ years of experience in structural steel erection, fabrication and tensile work. His career began in Saudi Arabia with Haif Trading & Contracting in Riyadh, and continued with SAJCO as an erection engineer.",
        "He then returned to Pakistan and worked with Sarwar & Company on a hydro power project, held structural erection and fabrication responsibility at FWO (Frontier Works Organization), and worked with Descon Engineering. This is steel-first experience: foundations, welds, bolts and erection sequences, which is exactly what a tensile shade depends on.",
      ],
    },
    {
      h2: "How that experience shapes our shades",
      paras: [
        "A tensile shade looks light, but the posts, footings and anchor bolts carry real wind load. Because Engr. Shaukat Rauf comes from structural steel work, every shade starts with a site survey, wall fixings and foundations are checked before anything is fabricated, and frames are built in our own workshops on Ferozepur Road, Lahore and in G-12/4, Islamabad.",
        "The fabric is then cut, welded to pattern and tensioned on site so it stays tight, sheds rain and does not flap in the wind. We use international grade PVC coated tensile fabric on every shade.",
      ],
      links: [["/engineering", "Our engineering approach"], ["/process", "Our process"]],
    },
    {
      h2: "Projects and clients",
      paras: [
        "More than 100 tensile and shade projects have been delivered across Pakistan, for housing societies, corporate companies, defence establishments, hospitals, schools and private residences. Each one began the same way: a free site survey, a written quotation and a frame made for that exact site.",
      ],
      links: [["/projects", "See our projects"], ["/about", "About TSP Tensile"]],
    },
    {
      h2: "Talk to the engineer",
      paras: [
        "You can call or WhatsApp 0302 4001063 at any hour; the line is open 24 hours. Tell us your city, the space and the number of cars, and send a photo of the spot if you can. We then arrange a free site survey and follow it with a written quotation that includes the structural warranty terms, which run up to 15 years.",
        "We make and install new shades only and do not repair old ones.",
      ],
      links: [["/contact", "Contact TSP Tensile"], ["/faq", "Frequently asked questions"]],
    },
    {
      h2: "What a customer can expect from the engineer",
      paras: [
        "Engr. Shaukat Rauf and the team review each brief personally. Expect questions about the space before any drawing is made: where the car enters, which way the gate swings, how strong the boundary wall is, where the rain water should go, and how the afternoon sun falls on the spot. These details decide the design, and they are checked on site, not guessed from a phone call.",
        "Expect a clear written quotation after the survey that lists the shape, size, fabric, steel frame, foundations and installation, with the structural warranty terms up to 15 years. And expect plain advice: if a wall is too weak for a wall mounted shade, we say so and propose a steel back-frame or a column instead. We make and install new shades only and do not repair old ones.",
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-shade-society-approval", "Car shade and society approval"]],
    },
    {
      h2: "Why this background matters to you",
      paras: [
        "A shade that stands for many seasons depends less on the fabric colour than on what is underneath: a sound footing, correct anchor bolts, clean welds and a frame sized for the wind. Those are structural steel skills, and they are the first things checked on every TSP Tensile job, long before the fabric is cut.",
      ],
    },
  ],

  "/engineering": [
    {
      h2: "Fabric: international grade PVC coated polyester",
      paras: [
        "The roof of every shade is international grade PVC coated tensile fabric. It is waterproof, heat proof and UV-protected, and light colours such as white, beige and light grey reflect the most sun. A PVDF top coat is an option on the same PVC base; its smoother surface holds less dust, so light colours stay cleaner between washes. HDPE shade net is a different product: it lets air and some rain through, so we use it for sun cover only, not for cars that must stay dry.",
      ],
      links: [["/pvc-vs-pvdf-fabric", "PVC and PVDF fabric compared"], ["/shade-net-hdpe", "Shade net vs PVC fabric"], ["/shade-fabric-colours", "Fabric colours"]],
    },
    {
      h2: "Steel frame, footings and anchor bolts",
      paras: [
        "Frames are cut, welded, primed and painted in our own workshops, and galvanized for coastal and humid sites. Every post stands on a concrete footing with anchor bolts sized for the height, the span and the wind exposure of the site. A cantilever post carries more load than a 4-pole post, so it is designed heavier, and posts are placed away from door swings and gate arcs.",
        "Wall mounted shades are fixed only to solid brick or RCC. A weaker wall gets a steel back-frame or a slim column instead, and our engineer checks the wall at the survey before the shade is designed.",
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/roof-slab-shade-fixing", "Fixing a shade to a roof slab"]],
    },
    {
      h2: "Slope, drainage and hail",
      paras: [
        "The fabric is tensioned into a curved shape with a clear low edge, so rain runs off to a planned drain point instead of pooling in the middle. Correctly tensioned PVC fabric flexes under hail and sheds it down the slope, where a rigid sheet can crack. For Islamabad, where spring hail and strong gusts are common, spans and fabric are checked at the survey.",
      ],
      links: [["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/waterproof-car-shade", "Waterproof car shade"]],
    },
    {
      h2: "Survey, fabrication and installation",
      paras: [
        "Engineering starts on site, not in the office. At the free site survey our engineer measures the space, checks the ground or wall, and notes sun direction, wind and drainage. The steel and the fabric pattern are then made together in the workshop, and on site the footings go in first, the frame is erected, and the fabric is fitted and tensioned last.",
        "Our structural warranty runs up to 15 years, and the exact terms are written into your quotation. Call or WhatsApp 0302 4001063 to book a survey; the line is open 24 hours.",
      ],
      links: [["/process", "Our process"], ["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/contact", "Book a free site survey"]],
    },
    {
      h2: "What our engineer checks at the survey",
      paras: [
        "Before any steel is cut we check the wall or ground where posts will stand, the gate swing and door clearance, the clear height needed for SUVs and vans, the sun direction, the wind exposure of the site and where rain water should drain. Those notes decide the shape, the post positions and the footing sizes.",
      ],
      links: [["/high-vehicle-parking-shade", "High vehicle parking shade"], ["/sloping-driveway-shade", "Sloping driveway shade"]],
    },
  ],

  "/faq": [
    {
      h2: "Quotations and surveys",
      paras: [
        "How do I get a quotation? Call or WhatsApp 0302 4001063 with your city, area and the number of cars or the space to cover, and send a photo of the spot if you can. We book a free site survey, then send a written quotation. Do you publish fixed rates? No: the cost depends on the number of cars, the design, the fabric type, the steel size and the foundation, so we quote in writing after the survey.",
        "What do I need to send for the survey? Photos of the site, the plot or driveway size, the number of cars and the gate position. Our engineer confirms every measurement on the day.",
      ],
      links: [["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/contact", "Free site survey"]],
    },
    {
      h2: "Fabric, weather and warranty",
      paras: [
        "Is the fabric waterproof and heat proof? Yes. We use international grade PVC coated tensile fabric that is waterproof, heat proof and UV-protected; light colours reflect the most sun. What warranty do you give? Our structural warranty runs up to 15 years, and the exact terms are written into each quotation.",
        "Will it handle hail and monsoon rain? A correctly tensioned, sloped PVC shade sheds rain to a planned drain point and flexes under hail instead of cracking. Spans and fabric are checked at the survey, especially in Islamabad.",
      ],
      links: [["/waterproof-car-shade", "Waterproof car shade"], ["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/pvc-vs-pvdf-fabric", "PVC and PVDF fabric"]],
    },
    {
      h2: "Designs, approvals and installation",
      paras: [
        "Which design fits a narrow driveway? A wall mounted shade if the wall is solid brick or RCC, or a cantilever shade, because neither needs posts at the front where the car drives in. Do I need society approval? Rules differ between DHA, Bahria Town and CDA sectors, so ask the society office for its written requirements before work starts; we help with the drawings.",
        "How long does installation take? The time depends on the size of the shade, the foundation and how ready the site is, so we confirm it after the survey rather than promise a fixed number of days. Do you repair old shades? No. We make and install new shades only, and we can survey the site and build a new one.",
      ],
      links: [["/shade-selector", "Which shade do I need?"], ["/car-shade-society-approval", "Car shade and society approval"], ["/shade-installation-time", "How long installation takes"], ["/tensile-fabric-replacement", "A new shade to replace an old one"]],
    },
    {
      h2: "Where we work",
      paras: [
        "Where are your workshops? On Ferozepur Road in Lahore and in G-12/4, near Suzuki Stop, in Islamabad. We serve Lahore, Islamabad and Rawalpindi, and take projects in Karachi, Multan, Peshawar, Sialkot and Faisalabad on request, organised from those two workshops. We are open 24 hours on 0302 4001063.",
      ],
      links: [["/locations", "Areas we serve"], ["/car-parking-shades", "Car parking shades"]],
    },
    {
      h2: "Care, colours and cleaning",
      paras: [
        "How do I clean the fabric? Rinse dust and smog off with water and a soft brush every few months, clear leaves before the monsoon, and avoid harsh chemicals. Which colour keeps the car coolest? Light colours such as white, beige and light grey reflect the most sun, while darker colours show less dust. A PVDF top coat is an option on the same PVC base and helps light colours stay cleaner between washes.",
      ],
      links: [["/clean-tensile-shade", "How to clean a tensile shade"], ["/shade-fabric-colours", "Fabric colours"], ["/pvc-vs-pvdf-fabric", "PVC and PVDF fabric"]],
    },
  ],

  "/process": [
    {
      h2: "Step 1: free site survey",
      paras: [
        "You call or WhatsApp 0302 4001063 and tell us your city, area and how many cars or how much space you want to cover. We book a visit at a time that suits you. Our engineer measures the space, checks the wall or ground where posts will stand, notes the sun direction, wind and drainage, and talks through designs and colours.",
        "To make the visit faster, send photos of the site, the plot or driveway size, the number of cars and the position of the gate.",
      ],
      links: [["/contact", "Book a free site survey"], ["/shade-selector", "Which shade do I need?"]],
    },
    {
      h2: "Step 2: design and written quotation",
      paras: [
        "After the survey you receive a written quotation that lists the shape, size, fabric, steel frame, foundations and installation, together with the structural warranty terms, which run up to 15 years. We do not publish fixed rates because the cost depends on the number of cars, the design, the fabric and the foundation, so the quotation lets you compare like with like.",
      ],
      links: [["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/car-shade-society-approval", "Society approval for a car shade"]],
    },
    {
      h2: "Step 3: fabrication in our workshop",
      paras: [
        "The steel frame is cut, welded, primed and painted in our own workshop on Ferozepur Road, Lahore or in G-12/4, Islamabad. At the same time the international grade PVC coated fabric is cut and welded to the pattern, so the roof and the frame are made to fit each other. Nothing is outsourced to a different factory.",
      ],
      links: [["/engineering", "Our engineering approach"], ["/pvc-vs-pvdf-fabric", "PVC and PVDF fabric"]],
    },
    {
      h2: "Step 4: installation and tensioning",
      paras: [
        "On site the footings and anchor bolts go in first, the frame is erected, and the fabric is fitted and tensioned last, so it stays tight, sheds rain and does not flap in the wind. The time this takes depends on the size of the shade, the foundation and how ready the site is, so we confirm it after the survey instead of promising a fixed number of days.",
        "We make and install new shades only; we do not repair old ones. Call or WhatsApp 0302 4001063, open 24 hours, to book step one.",
      ],
      links: [["/shade-installation-time", "How long shade installation takes"], ["/clean-tensile-shade", "How to clean a tensile shade"]],
    },
    {
      h2: "What to send before the survey",
      paras: [
        "You do not need drawings. Send photos of the spot, the gate and the boundary wall on WhatsApp 0302 4001063, the approximate size of the plot or driveway, and the number of cars you want to cover. If you live in a housing society, ask its office for the written shade rules, because DHA, Bahria Town and CDA sectors differ.",
        "At the survey you will also decide the design, such as cantilever, wall mounted, 4-pole or double-side, and the fabric colour. Light colours such as white, beige and light grey reflect the most sun.",
      ],
      links: [["/car-shade-society-approval", "Car shade and society approval"], ["/shade-fabric-colours", "Fabric colours"], ["/cantilever-parking-shade", "Cantilever parking shade"]],
    },
    {
      h2: "After handover",
      paras: [
        "Care is simple: rinse dust off with water and a soft brush, clear leaves before the monsoon, and avoid harsh chemicals. Our cleaning guide explains the steps and what not to use.",
      ],
      links: [["/clean-tensile-shade", "How to clean a tensile shade"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"]],
    },
  ],

  "/solutions": [
    {
      h2: "Car parking and porch shades",
      paras: [
        "Cantilever shades leave no column in front of the car, wall mounted shades suit narrow driveways, 4-pole shades suit open lawns and double-side shades suit offices and plazas. For homes we also build arch, pyramid and sail porch shades that match the elevation.",
      ],
      links: [["/car-parking-shades", "Car parking shades"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/wall-mounted-shade-lahore", "Wall mounted shade"], ["/two-car-parking-shade", "Two car parking shade"], ["/double-side-parking-shade", "Double side parking shade"], ["/corner-plot-car-shade", "Corner plot car shade"], ["/gate-entrance-shade", "Gate entrance shade"], ["/ev-charging-shade", "EV charging shade"]],
    },
    {
      h2: "Schools, institutions and sports",
      paras: [
        "Schools, mosques and hospitals need cover for assembly areas, drop-off points and walkways, and sports grounds need shade over practice areas. The layout is planned on a free site survey so students and visitors are not walking behind moving vehicles.",
      ],
      links: [["/school-and-mosque-shades", "School and mosque shades"], ["/school-bus-parking-shade", "School bus parking shade"], ["/cricket-nets-shade", "Cricket nets shade"], ["/padel-court-shade", "Padel court shade"], ["/walkway-canopy", "Walkway canopy"]],
    },
    {
      h2: "Business, industry and rooftops",
      paras: [
        "For shops, factories and warehouses we build canopies that keep goods, vehicles and customers dry, and for rooftops we plan shade over water tanks and solar equipment and over seating areas. Lighting can be built into the frame for night use.",
      ],
      links: [["/shop-front-awning", "Shop front awning"], ["/loading-bay-canopy", "Loading bay canopy"], ["/factory-parking-shade", "Factory parking shade"], ["/rooftop-water-tank-solar-shade", "Rooftop water tank solar shade"], ["/illuminated-tensile-shade", "Illuminated tensile shade"], ["/industrial-shed-lahore", "Industrial sheds"]],
    },
    {
      h2: "One fabric, one process",
      paras: [
        "Every structure uses international grade PVC coated tensile fabric on a steel frame made in our workshops on Ferozepur Road, Lahore and in G-12/4, Islamabad. The process is the same each time: free site survey, written quotation, fabrication and installation, with a structural warranty of up to 15 years written into the quotation.",
        "Not sure which shade you need? Use the shade selector, or call or WhatsApp 0302 4001063, open 24 hours.",
      ],
      links: [["/shade-selector", "Which shade do I need?"], ["/process", "Our process"], ["/contact", "Free site survey"]],
    },
    {
      h2: "How to choose between designs",
      paras: [
        "Start with the space. A narrow driveway with a solid wall suits a wall mounted shade. A driveway where cars must drive in freely suits a cantilever shade. An open lawn suits a 4-pole frame. Rows of cars in a plaza or office suit a double-side frame with one line of posts down the middle. For heavier vehicles such as vans, coasters and buses, the clear height and bay length matter more than the look.",
        "The shade selector asks four questions about your place and suggests a design. Our engineer then confirms it at the free site survey, so you do not have to decide alone.",
      ],
      links: [["/shade-selector", "Shade selector"], ["/high-vehicle-parking-shade", "High vehicle parking shade"], ["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
    {
      h2: "Why fabric instead of a sheet roof",
      paras: [
        "A steel or polycarbonate sheet roof gets hot in the sun and radiates that heat onto the car, and it is noisy in rain. PVC coated tensile fabric reflects most of the sun, stays quieter in rain, and is tensioned into a shape that sheds water. Where rain is not a concern, such as nurseries and play areas, HDPE shade net gives sun cover and air flow at a lighter touch.",
      ],
      links: [["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"], ["/shade-net-hdpe", "Shade net vs PVC fabric"]],
    },
  ],

  "/projects": [
    {
      h2: "What these projects show",
      paras: [
        "The photos on this page show the kind of work we do: cantilever car parking shades for offices and plazas, porch and wall mounted shades for houses, walkway and entrance canopies, pool and rooftop shades, and steel sheds. More than 100 projects have been delivered for housing societies, corporate companies, defence establishments, hospitals, schools and private residences.",
      ],
      links: [["/car-parking-shades", "Car parking shades"], ["/walkway-canopy", "Walkway canopy"], ["/entrance-canopy", "Entrance canopy"], ["/swimming-pool-shade", "Swimming pool shade"]],
    },
    {
      h2: "How each project is made",
      paras: [
        "Every project follows the same path: a free site survey, a written quotation, fabrication of the frame and fabric in our own workshop, and installation and tensioning on site. Frames are primed and painted, footings carry anchor bolts sized for the site, and the fabric is international grade PVC that is waterproof, heat proof and UV-protected. Our structural warranty runs up to 15 years, with the exact terms written in the quotation.",
      ],
      links: [["/process", "Our process"], ["/engineering", "Engineering"]],
    },
    {
      h2: "Find a project like yours",
      paras: [
        "Homes with a narrow driveway usually suit a wall mounted or cantilever shade. Offices and plazas suit double-side or long cantilever rows, and schools suit shade over assembly areas and bus bays. If you can describe your space, we can tell you which design fits before the visit.",
      ],
      links: [["/shade-selector", "Which shade do I need?"], ["/school-bus-parking-shade", "School bus parking shade"], ["/double-side-parking-shade", "Double side parking shade"], ["/wall-mounted-shade-lahore", "Wall mounted shade"]],
    },
    {
      h2: "Ask for a shade like one of these",
      paras: [
        "Call or WhatsApp 0302 4001063, open 24 hours, and tell us the city and the space. We arrange a free site survey and send a written quotation afterwards. We make and install new shades only.",
      ],
      links: [["/contact", "Contact TSP Tensile"], ["/locations", "Areas we serve"]],
    },
    {
      h2: "Projects by type",
      paras: [
        "Car parking: rows of cantilever shades for offices, plazas, hospitals and factories, and single or two car shades for homes. Entrances and walkways: canopies that keep visitors dry between the gate, the car and the door. Leisure: pool shades, sail and umbrella shades for terraces and cafés, and shade over sports areas. Industry: steel sheds, loading areas and farm sheds. Each type has its own page that explains the design choices in detail.",
      ],
      links: [["/hospital-parking-shade", "Hospital parking shade"], ["/factory-parking-shade", "Factory parking shade"], ["/sail-shade", "Sail shade"], ["/umbrella-shade", "Umbrella shade"], ["/industrial-shed-lahore", "Industrial sheds"]],
    },
    {
      h2: "What we check on every project",
      paras: [
        "The wall or ground where posts stand, the gate swing, the clear height, the slope that carries rain to a drain point, and the wind exposure. These checks are made at the free site survey, before any steel is cut, which is why the finished shade fits the site and sheds water properly.",
      ],
      links: [["/engineering", "Engineering"], ["/tensile-shade-cost-factors", "What changes the cost of a shade"]],
    },
    {
      h2: "How we plan before we build",
      paras: [
        "Photos show the finished shade, but the planning happens beforehand: the engineer measures the space, marks the post positions away from door swings and gate arcs, and decides where rain water will leave the roof. Ask us for the survey checklist if you want to measure the space yourself first.",
      ],
      links: [["/car-shade-society-approval", "Car shade and society approval"], ["/shade-installation-time", "How long installation takes"]],
    },
  ],

  "/locations": [
    {
      h2: "Lahore and Islamabad: our two workshops",
      paras: [
        "Our Lahore workshop is on Ferozepur Road and our Islamabad workshop is in G-12/4, near Suzuki Stop. Having both means we can survey, fabricate and install quickly in each city. Rawalpindi is served from the Islamabad workshop, and its areas include Bahria Town, DHA, Saddar, Chaklala, Satellite Town and Westridge. In Lahore we work across DHA, Bahria Town, Gulberg, Model Town, Johar Town, Valencia and Wapda Town, and in Islamabad across the F, E, G and I sectors, DHA and Bahria Town.",
      ],
      links: [["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"]],
    },
    {
      h2: "Other cities: Karachi, Multan, Peshawar, Sialkot and Faisalabad",
      paras: [
        "We take projects in these five cities on request. We do not have a local office there; the survey, fabrication and installation are organised from our Lahore or Islamabad workshop. Each city has its own page covering the local weather, such as coastal air in Karachi, summer heat in Multan, hail and wind in Peshawar, and factory parking in Sialkot and Faisalabad.",
      ],
      links: [["/car-parking-shades-karachi", "Car parking shades in Karachi"], ["/car-parking-shades-multan", "Car parking shades in Multan"], ["/car-parking-shades-peshawar", "Car parking shades in Peshawar"], ["/car-parking-shades-sialkot", "Car parking shades in Sialkot"], ["/car-parking-shades-faisalabad", "Car parking shades in Faisalabad"]],
    },
    {
      h2: "Housing societies and approvals",
      paras: [
        "Rules differ between DHA, Bahria Town and CDA sectors, so ask the society office for its written requirements before work starts. We prepare the drawings and measurements you need for that request.",
      ],
      links: [["/car-shade-society-approval", "Car shade and society approval"], ["/car-parking-shade-dha-lahore", "Car parking shade DHA Lahore"], ["/car-parking-shade-bahria-town-islamabad", "Car parking shade Bahria Town Islamabad"]],
    },
    {
      h2: "Book a free site survey in your city",
      paras: [
        "Call or WhatsApp 0302 4001063, open 24 hours, and tell us your city and area. Our engineer measures the space, checks the wall or ground, and we send a written quotation with the structural warranty terms, which run up to 15 years.",
      ],
      links: [["/contact", "Contact TSP Tensile"], ["/process", "Our process"]],
    },
    {
      h2: "What changes from city to city",
      paras: [
        "Lahore asks a fabric to handle summer sun, dust, winter smog and heavy monsoon downpours. Islamabad and Rawalpindi add strong gusts and spring hail, so spans and fabric are checked closely. Karachi has coastal air, so frames are galvanized or protected against corrosion. Multan has very strong sun, Peshawar has hail and wind, and Sialkot and Faisalabad have many factories that need long parking rows.",
        "In every city the process is the same: a free site survey, a written quotation, fabrication in our workshop and installation with tensioning on site, with a structural warranty of up to 15 years written in the quotation.",
      ],
      links: [["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/factory-parking-shade", "Factory parking shade"]],
    },
    {
      h2: "How we organise work outside our two workshop cities",
      paras: [
        "For Karachi, Multan, Peshawar, Sialkot and Faisalabad, the engineer plans the survey first, the frame is made in the Lahore or Islamabad workshop, and the crew travels to site for installation and tensioning. Each of these city pages explains what to check before building there.",
      ],
    },
  ],
};
