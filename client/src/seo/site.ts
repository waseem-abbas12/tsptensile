// Single source of truth for TSP Tensile SEO: page meta, keyword landing pages,
// JSON-LD, sitemap and llms.txt. Used by the React app (client) and by
// scripts/prerender.mjs (build time) so crawlers get real HTML for every page.
//
// House rules: no prices, no invented projects/clients/warranties/brands,
// phone 0302 4001063 only, owner Engr. Shaukat Rauf, open 24 hours.

import { CITIES_DATA } from "../data/locationsData";
import { HOME_GUIDE, PARKING_DESIGNS, type GuideSection } from "./homeGuide";
import { TRUST_SECTIONS } from "./trustPages";
import LASTMOD from "./lastmod.json";

export const SITE = {
  url: "https://www.tsptensile.com",
  name: "TSP Tensile",
  legalName: "TSP Tensile — Tensile Shed & PVC Fabric",
  phone: "0302 4001063",
  phoneIntl: "+923024001063",
  whatsapp: "923024001063",
  email: "info@tsptensile.pk",
  owner: "Engr. Shaukat Rauf",
  image: "/images/hero.jpg",
};

const LASTMOD_MAP = LASTMOD as Record<string, string>;
export const lastModified = (path: string): string | undefined => LASTMOD_MAP[path];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const updatedLabel = (path: string): string | undefined => {
  const d = lastModified(path);
  if (!d) return undefined;
  const [y, m, day] = d.split("-").map(Number);
  return `Updated: ${day} ${MONTHS[m - 1]} ${y}`;
};

export type Fig = { src: string; alt: string; caption: string; link?: [string, string] };
export type Section = { h2: string; paras?: string[]; items?: string[]; figs?: Fig[] };
export type Faq = { q: string; a: string };

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  /** keyword landing page content (rendered by KeywordPage + prerender) */
  page?: {
    eyebrow: string;
    h1: string;
    lead: string;
    image: string;
    sections: Section[];
    faqs: Faq[];
    links: [string, string][];
    city?: "Lahore" | "Islamabad" | "Rawalpindi";
  };
  /** short static summary for prerendered HTML of existing app pages */
  summary?: { h1: string; text: string; links?: [string, string][]; sections?: GuideSection[] };
  faqs?: Faq[];
  noindex?: boolean;
  priority?: number;
}

import { CITY_PAGE_ROUTES } from "./cityPages";

const CALL = `Call or WhatsApp ${SITE.phone} (open 24 hours) to book a free site survey.`;

const CITY_LINKS: [string, string][] = [
  ["/car-parking-shades-lahore", "Car parking shades in Lahore"],
  ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"],
  ["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"],
];

// ─── Keyword landing pages ──────────────────────────────────────────────────
const KEYWORD_ROUTES: SeoRoute[] = [
  ...CITY_PAGE_ROUTES,
  {
    path: "/car-parking-shades",
    title: "Car Parking Shades in Pakistan | TSP Tensile",
    description:
      "Car parking shades for homes, offices, plazas and schools in Lahore, Islamabad and Rawalpindi: cantilever, wall mounted, 4-pole and double-side designs.",
    priority: 0.9,
    page: {
      eyebrow: "Car parking shades · Pakistan",
      h1: "Car Parking Shades in Pakistan",
      lead: "A car parking shade (many people call it a car parking shed) is a steel frame with a waterproof fabric roof that keeps your car out of the sun, rain and hail. It protects the paint, dashboard and tyres, and keeps the cabin cooler. We design, fabricate and install car parking shades in coated PVC fabric for homes, offices, plazas, schools, hospitals and housing societies, from our workshops in Lahore and Islamabad.",
      image: "/images/project_cantilever_parking.webp",
      sections: [
        { h2: "Parking shades for offices, plazas and factories", items: ["Offices and plazas: cantilever or double-side frames with columns on one line keep the lanes clear.","Factories and warehouses: long multi-bay shades for staff and visitor parking.","Hospitals and showrooms: wide spans with open sides and good drainage.","Each site is surveyed first so column positions suit traffic flow."] },
        { h2: "Choose the right design", items: [
          "Wall mounted shade: fixed to a strong wall, no posts in a narrow driveway.",
          "Cantilever shade: posts on one side, cars drive in freely, doors open without hitting a column.",
          "4-pole shade: simple and very stable for open lawns, farmhouses and lots.",
          "Double-side parking shade: one row of posts in the middle, cars park on both sides — ideal for offices and plazas.",
          "Arch, pyramid and sail shapes when the look matters as much as the cover.",
        ] },
        { h2: "Fabric that handles Pakistan’s weather", paras: [
          "We use international grade PVC coated tensile fabric: heat proof, waterproof and UV-protected. Light colours like white, beige and light grey reflect the most sun. With correct tension and basic care the fabric performs well for many years, and our structural warranty is up to 15 years.",
        ] },
        { h2: "Steel frame and foundations", paras: [
          "Frames are made in our own workshop and primed and painted against rust. Every post sits on a concrete footing with anchor bolts sized for the height and wind at your site.",
        ] },
        { h2: "Wind, rain and hail: how a parking shade is designed for them", items: [
          "Wind: the frame, post size and footing are chosen for the height of the shade and how open the site is, not copied from another job.",
          "Rain: the fabric is pulled into a curved, tensioned shape so water runs off to the low edge instead of pooling in the middle.",
          "Hail: tensioned PVC fabric flexes under impact instead of cracking like a rigid sheet; a lighter fabric on a short span is checked at the survey.",
          "Heat: light-coloured fabric reflects most of the sun, so the car and the air under the shade stay cooler than under a sheet roof.",
        ] },
        { h2: "What decides the cost of a car parking shade", items: [
          "Number of cars and the covered area.",
          "Design: wall mounted, cantilever, 4-pole or double-side.",
          "Fabric type and colour.",
          "Steel size, height and footing depth for your site.",
          "Access for the crew and the finishing you want.",
          "We give a written quotation after the free site survey, so you compare like with like.",
        ] },
        { h2: "Car parking shed or car parking shade?", paras: [
          "Buyers search for both, and they usually mean the same thing: a roof over parked cars. In practice a ‘shed’ is often a steel sheet roof, while a ‘shade’ is tensile fabric. A sheet roof gets hot in the sun and radiates that heat onto the car; light-coloured PVC fabric reflects most of the sun, lets soft light through and needs a lighter frame. If you want a hard sheet roof, for example for a workshop or storage, we build those too, but for parking most customers choose fabric.",
        ] },
        { h2: "Front posts, rear posts or wall fixed: where do the supports go?", items: [
          "Front posts: suit a site where the door can open fully; check the door opening and the turning space in front of the car.",
          "Rear posts: keep the front clear for turning, but need room behind the car and sound ground; check the site condition first.",
          "Wall fixed: no posts on the driveway, but the wall must be strong enough for the load; the survey checks the wall and its height.",
        ] },
        { h2: "Size it by the number of cars", paras: [
          "Plan for the bay, not just the car. A common rule is about 2.5 to 3 m of width per car so the doors open fully, and 5 to 5.5 m of depth so the bonnet and boot stay dry. Two cars side by side, two in tandem and three in a row each suit a different frame, and the post positions should be marked on the ground before fabrication starts.",
        ] },
        { h2: "Car parking shade for 1, 2 or 3 cars", items: [
          "1 car: about 3 m wide x 5.5 m deep. A wall mounted frame needs no posts if the house wall is brick or RCC; otherwise a slim 2-post frame.",
          "2 cars: about 5.5 to 6 m wide x 5.5 m deep. A 4-post frame suits an open lawn; a cantilever with posts on one side lets both doors open freely.",
          "3 or more cars: a cantilever row with posts every 5 to 6 m along the back, or a double-side shade from a central spine for plazas and offices.",
          "Not sure which layout fits your gate and wall? Use the shade selector, or see the two car parking shade page for column positions car by car.",
        ] },
        { h2: "SUVs, vans and delivery vehicles", paras: [
          "Measure the tallest vehicle that will park under the shade, including roof racks, and add clearance above it. Our high vehicle parking shade guide shows the sizes we plan for, and the society approval guide lists what to ask before you build.",
        ] },
        { h2: "How it works", items: [
          "Free site survey and measurements.",
          "Design and written quotation.",
          "Fabrication in our workshop.",
          "Installation and tensioning on site.",
        ] },
        { h2: "Get a quote", paras: [CALL] },
        { h2: "Car parking shade ke fayde", items: ["Gaari ko dhoop, barish aur garmi se bachata hai.", "Khari gaari par dhoop ka asar kam karne mein madad karta hai.", "Parking area ko saaf aur mehfooz jagah ki shakal deta hai.", "Design survey ke baad ghar ya office ke darwaze aur jagah ke hisaab se banta hai."] },
      ],
      faqs: [
        { q: "Car parking shade ki qeemat kya tay hoti hai?", a: "Qeemat size, frame type (cantilever, 4-pole ya wall mounted), fabric grade aur site survey se tay hoti hai. Hum yahan koi price nahi likhte; free survey ke baad hi exact quotation milta hai. Call ya WhatsApp 0302 4001063, open 24 hours." },
      { q: "Society ke rules ke baghair car parking shade lag sakta hai?", a: "Rules society aur area ke hisaab se different hote hain, is liye kaam shuru karne se pehle unhein check karna behtar hai. Hum survey mein batate hain kya poochhna hai. Call ya WhatsApp: 0302 4001063." },
        { q: "Which car parking shed is best for a home driveway?", a: "For a narrow driveway a wall mounted or cantilever shed keeps the entrance free of posts; an open lawn suits a 4-pole shed. A PVC fabric roof stays cooler and quieter in rain than a sheet roof. Our shade selector and the free site survey help you choose." },
        { q: "Do you build parking shades for offices and factories?", a: "Yes. We build multi-bay cantilever and double-side parking shades for offices, plazas, factories, hospitals and showrooms after a free site survey." },
        { q: "Car parking shade ki qeemat kitni hoti hai?", a: "Qeemat gaariyon ki tadaad, design, fabric aur foundation par depend karti hai. Free site survey ke baad hum likhit quotation dete hain. Call/WhatsApp 0302 4001063." },
        { q: "Which car parking shade is best for a narrow driveway?", a: "A wall mounted or cantilever shade, because neither puts a post in the middle of the driveway." },
        { q: "Kya ye shade waterproof aur heat proof hai?", a: "Ji haan. Coated PVC tensile fabric barish rokta hai aur dhoop wapas karta hai." },
        { q: "Is a car parking shed the same as a car parking shade?", a: "Mostly yes. People use both words for a roof over parked cars. A shed often means a sheet roof and a shade means tensile fabric; fabric stays cooler, is fully waterproof and looks lighter. We build both and help you choose at the free site survey." },
        { q: "Is car parking shade ki warranty hai?", a: "Ji, structural warranty up to 15 saal tak hai. Fabric international-grade PVC hai jo waterproof aur heat proof hai." },
        { q: "Do I need a post in the middle of my driveway?", a: "Not always. A wall mounted or cantilever shade can keep the driveway clear, while a 4-pole shade uses posts on the sides. The survey decides which layout fits your door opening and turning space." },
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/high-vehicle-parking-shade", "High vehicle parking shade"], ["/car-shade-society-approval", "Car shade and society approval"], ["/shade-selector", "Shade selector"], ["/apartment-parking-shade", "Apartment and society parking shade"], ["/arch-parking-shade", "Arch parking shade"], ["/bus-shelter-shade", "Bus shelter and bus stop shade"], ["/factory-parking-shade", "Factory parking shade"], ["/double-side-parking-shade", "Double-side parking shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ...CITY_LINKS, ["/cantilever-parking-shade", "Cantilever parking shade"], ["/double-side-parking-shade", "Double-side parking shade"], ["/waterproof-car-shade", "Waterproof car roof shade"], ["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/two-car-parking-shade", "2 car and 3 car parking shade"], ["/farmhouse-parking-shade", "Farmhouse parking shade"], ["/sloping-driveway-shade", "Sloping driveway shade"], ["/rooftop-gazebo-shade", "Rooftop gazebo shade"], ["/car-parking-shades-multan", "Car parking shades in Multan"], ["/car-parking-shades-faisalabad", "Car parking shades in Faisalabad"], ["/car-parking-shades-sialkot", "Car parking shades in Sialkot"], ["/car-parking-shades-peshawar", "Car parking shades in Peshawar"], ["/car-parking-shades-karachi", "Car parking shades in Karachi"], ["/ev-charging-shade", "EV charging shade"], ["/school-bus-parking-shade", "School bus parking shade"]],
    },
  },
  {
    path: "/tensile-shade-lahore",
    title: "Tensile Shade in Lahore | PVC Fabric Shades | TSP Tensile",
    description:
      "Tensile shades in Lahore for car parking, porches, rooftops, cafés, schools and mosques. Waterproof PVC fabric, own Ferozepur Road workshop. 0302 4001063.",
    priority: 0.9,
    page: {
      city: "Lahore",
      eyebrow: "Tensile shades · Lahore",
      h1: "Tensile Shade in Lahore",
      lead: "A tensile shade is a stretched PVC fabric roof held tight in shape by a steel frame and cables, used to cover car parking, porches, rooftops and courtyards. In Lahore we design, fabricate and install tensile shades from our own workshop on Ferozepur Road, starting with a free site survey. It is lighter, cooler and better-looking than a sheet roof, and in Lahore it is the most popular way to cover car parking, porches, rooftops, café seating, school grounds and mosque courtyards.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Where Lahore uses tensile shades", items: [
          "Car parking and porches in DHA, Bahria Town, Gulberg, Johar Town and Valencia.",
          "Rooftop and outdoor seating for restaurants and cafés on MM Alam Road and in Gulberg.",
          "School assembly areas, play areas and walkways.",
          "Mosque courtyards (sahn) for Jummah and Eid.",
          "Showroom fronts, plazas and hospital drop-offs.",
        ] },
        { h2: "What is a tensile shade?", paras: [
          "A tensile shade is a roof made of PVC coated fabric pulled tight over a steel frame. Because the fabric is stretched into a curved shape, it sheds rain and blocks the sun, while the frame carries the wind load down into concrete footings. In Lahore it covers car parking, porches, lawns, terraces and walkways.",
        ] },
        { h2: "Why tensile instead of a sheet roof", paras: [
          "A metal or fibreglass sheet heats up and radiates that heat downwards. Light-coloured tensile fabric reflects the sun, lets a soft light through and stays cooler underneath. It is also waterproof and much lighter, so the steel frame can be slimmer.",
        ] },
        { h2: "Made in Lahore", paras: [
          "Frames are fabricated in our workshop on Ferozepur Road, so we control the welding, painting and timeline. Our engineer checks every site for wind, walls and foundations before anything is made.",
        ] },
        { h2: "Tensile shade shapes used in Lahore", items: [
          "Cantilever: posts on one side only, so cars drive in freely. The usual choice for porches, offices and plaza parking.",
          "Wall mounted: fixed to a solid brick or RCC wall, with no posts at all. Suits 5 marla and 10 marla driveways.",
          "Pyramid and dome: a neat raised point over a gate, kiosk or small seating area.",
          "Sail and hyper: twisted fabric panels for lawns, rooftops and café terraces, where the look matters as much as the cover.",
          "Umbrella: a single central post, easy to place between tables or beside a pool.",
          "Arch: a curved roof line that suits modern house elevations and long parking rows.",
        ] },
        { h2: "Sail shades for Lahore terraces", paras: [
          "Sail and hyper shades are twisted fabric panels fixed at corner points on steel posts or to walls. In Lahore they suit café terraces, rooftop seating and lawns, where the shape adds to the look. The fabric is the same PVC coated grade as our other tensile shades, and the corner heights are set on the site survey.",
        ] },
        { h2: "Umbrella shades for courtyards and pools", paras: [
          "Umbrella shades use one central post, so tables and seating can be placed around them without columns in the way. They suit pool sides, café courtyards and garden seating in Lahore. Canopy size and post depth are set on the site survey.",
        ] },
        { h2: "Choosing fabric for Lahore heat, smog and monsoon", paras: [
          "Lahore asks a lot of a fabric: summer sun well above 40°C, dust and winter smog that settle on the surface, and heavy monsoon downpours. International grade PVC coated tensile fabric is waterproof, heat proof and UV-protected, and light colours such as white, off-white and beige reflect the most sun, so the space underneath stays noticeably cooler.",
          "A PVDF top coat is an upgrade on the same PVC base. Its smoother surface holds less dust and smog residue, so light colours stay cleaner between washes. HDPE shade net is a different product: it gives shade and air flow but lets rain through, so it suits nurseries and play areas, not car parking that must stay dry.",
        ] },
        { h2: "From survey to installation", items: [
          "Free site survey: our engineer measures, checks the wall or ground for foundations, notes sun direction and where rain water should go.",
          "Design and written quotation: shape, size, fabric, frame and the warranty terms in writing. Our structural warranty is up to 15 years, with exact terms in the quotation.",
          "Fabrication at our Ferozepur Road workshop: steel cut, welded, primed and painted while the fabric is cut and welded to pattern.",
          "Installation: footings and anchor bolts, frame erection, then the fabric is fitted and tensioned so it stays tight and sheds rain.",
        ] },
        { h2: "Care and maintenance", paras: [
          "Care is simple: rinse dust and smog off with water and a soft brush every few months, clear leaves before the monsoon, and watch that the fabric stays tight. A fabric that sags or flaps wears at the edges, so check it after storms and before the rains.",
        ] },
        { h2: "How big should a tensile shade be?", items: [
          "One car: plan a covered area of about 2.5 to 3 m wide by 5 to 5.5 m deep, so doors open fully and the bonnet and boot stay under the fabric.",
          "Two cars side by side: about 5 to 6 m wide by 5 to 5.5 m deep; our two car parking shade page explains the layout car by car. A cantilever or wall mounted frame keeps the middle free of posts.",
          "Clear height: keep the lowest point of the frame at least 2.4 m above the floor, more for SUVs, vans or a roof carrier, and check the gate swing at the survey.",
          "Rain fall: every tensile shade needs a slope towards one edge and a planned drain point, so monsoon water lands on a drain or lawn, not on the neighbour's wall or your doorstep.",
          "Lawns and rooftops: measure the seating area you want shaded, then add room on the sun side, because afternoon sun in Lahore comes in at an angle from the west.",
        ] },
        { h2: "Before monsoon: what we check on a Lahore tensile shade", paras: [
          "Lahore's monsoon brings short, very heavy downpours. At the free site survey the engineer marks where the fabric will drain, whether a gutter or spout is needed, and that footings sit clear of soft or waterlogged ground. Our monsoon waterproof shade guide explains fabric slope, ponding and care before the rains.",
        ] },
        { h2: "Choosing the right tensile shade for a Lahore home or business", items: [
          "Narrow DHA, Johar Town or Model Town driveway: a wall mounted or cantilever shade keeps posts out of the way.",
          "Front lawn or terrace: sail, umbrella or pyramid shapes give shade over seating with few posts.",
          "Office, plaza or school parking: double-side frames cover two rows of cars with one line of columns.",
          "Rooftop café or restaurant: wind-rated frames with waterproof fabric so the space works in summer and in monsoon.",
          "Not sure? Our free shade selector suggests a type in four questions, and the survey confirms it.",
        ] },
        { h2: "Wind, dust storms and hail: how a Lahore tensile shade should cope", paras: [
          "Wind pushes a fabric roof upwards as well as sideways, so the footings, anchor bolts and tensioning fittings matter as much as the fabric. A slack panel flaps in a dust storm and wears at its edges and corners; a tight, curved panel stays steadier. Hail and rain run off a sloped, tensioned surface, although very large hail or flying objects can damage any roof.",
        ], items: [
          "After a storm, look for sagging, water pooling, a loose cable or bolt, a torn edge or rust at the base plate, and call us before the next rain if you see any of these.",
          "On a rooftop, the slab and parapet are checked before anything is fixed; a thin parapet wall alone is not a safe anchor for a fabric roof.",
          "Heat: keep the fabric high and the sides open where you can, so hot air moves out instead of collecting under the shade.",
        ], figs: [
          { src: "/images/project_residence_porch.jpg", alt: "Underside of a light fabric porch shade on a white curved steel frame at a house under construction", caption: "Light coloured fabric on a curved steel frame over a house porch, seen from below." },
          { src: "/images/project_dha_street_villas.jpg", alt: "Cream and green fabric shades fixed to the front of houses above their gates on a residential street", caption: "Fabric shades fixed to house fronts above the gates on a residential street." },
        ] },
        { h2: "What to check in a tensile shade quotation", items: [
          "Covered size, clear height and shape, with the post or wall fixing positions.",
          "Fabric type (PVC or PVDF coated, or HDPE net) and colour, chosen from samples.",
          "Steel sections, paint or primer system, footing and anchor details.",
          "Where rain water leaves the fabric and whether a gutter or spout is included.",
          "Warranty terms in writing, timeline, and what is not included, such as civil work or electrical lighting.",
        ] },
        { h2: "Book a free survey", paras: [CALL] },
        { h2: "Tensile shade lene se pehle kya dekhein", items: ["Use: parking, porch, rooftop ya courtyard, pehle tay karein ke shade kis kaam ke liye hai.", "Span aur height: chaurai aur unchai survey mein naap kar decide hoti hai.", "Fabric: international grade PVC, waterproof aur heat proof.", "Frame aur footings: steel frame aur foundation zameen aur structure ke hisaab se banta hai.", "Free site survey: ghar ya office par aakar exact design aur kaam ka tareeqa dekha jata hai."] },
      ],
      faqs: [
        { q: "Can I plan lights under a tensile shade?", a: "Ji, lights ka plan shade ke saath pehle se kiya ja sakta hai. Cable ka rasta aur fixing points fabrication se pehle tay hote hain, aur wiring qualified electrician karta hai. Tafseel /illuminated-tensile-shade par hai." },
        { q: "Tensile fabric ki qeemat kya hai?", a: "Tensile fabric ki qeemat ek number mein nahi batai ja sakti, kyunki size, design aur site tay karte hain ki kitna fabric aur steel lagega. Free site survey ke baad hum likhit quotation dete hain. Call ya WhatsApp: 0302 4001063." },
        { q: "Lahore mein sail ya umbrella shade kaunsa behtar hai?", a: "Dono ka faisla jagah aur kaam par hota hai. Sail shade terrace ke look ke liye acha hai, umbrella shade ek central post se tables ke beech jagah deta hai. Survey mein dono ka plan dekh kar bata diya jata hai. Call: 0302 4001063." },
        { q: "What is a tensile shed in Lahore?", a: "A tensile shed is another name for a tensile shade: PVC coated fabric tensioned over a steel frame. It is used over car parking, porches, lawns and commercial entrances, and stays cooler and quieter in rain than a sheet roof." },
        { q: "Which tensile shade is best for a small Lahore driveway?", a: "Usually a wall mounted or cantilever shade, because neither needs posts at the front where the car drives in. The engineer checks the wall and ground at the free survey." },
        { q: "Tensile shade aur fiber shade mein kya farq hai?", a: "Fiberglass sheet dhoop mein khud garam ho kar neeche garmi deti hai. Halke rang ka tensile fabric dhoop wapas karta hai, is liye neeche thanda rehta hai. Ye waterproof bhi hai aur dekhne mein bhi behtar lagta hai." },
        { q: "Do you make tensile shades for restaurants and rooftops in Lahore?", a: "Yes. We design rooftop and outdoor-seating shades with the right slope for rain and fixings checked for wind." },
        { q: "Do gaariyon ke liye tensile shade kitna bara hona chahiye?", a: "Do gaariyon ke liye taqreeban 5 se 6 meter chaura aur 5 se 5.5 meter gehra shade theek rehta hai. Frame ki sab se neechi jagah kam az kam 2.4 meter oonchi rakhein; final size free site survey par engineer naap kar batata hai." },
        { q: "Lahore mein aap ki workshop kahan hai?", a: "Ferozepur Road, Lahore. Visit se pehle 0302 4001063 par call kar lein." },
        { q: "What is a tensile shade made of?", a: "A tensile shade is PVC coated polyester fabric stretched over a steel frame and held tight with cables and fittings. The steel carries the load into concrete footings, and the fabric's tension gives the shade its shape and lets it shed rain." },
        { q: "Tensile shade kitne saal chalta hai?", a: "Sahi tension aur thori dekh bhaal ke saath fabric lambi umar tak chalta hai. Hamari structural warranty 15 saal tak hai, jis ki tafseel quotation mein likhi hoti hai." },
        { q: "Can a tensile shade handle strong wind and hail in Lahore?", a: "It can when the frame, footings and fabric tension are designed for the site: the sloped, tight surface lets rain and hail run off. Very large hail or flying objects can damage any roof, so check the shade after a severe storm." },
        { q: "Can a tensile shade be installed on a Lahore rooftop?", a: "Usually yes, after the engineer checks the roof slab, parapet and waterproofing. Where the roof cannot take a direct fixing, the frame layout is changed to carry the load onto suitable points." },
        { q: "Purana tensile shade dheela ho jaye to kya karein?", a: "Fabric dheela ho ya pani ruknay lage to jaldi tension theek karwayein, warna kinaray kharab hote hain. 0302 4001063 par photo WhatsApp kar dein." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/illuminated-tensile-shade", "Illuminated tensile shade"], ["/shade-installation-time", "Shade installation time"], ["/shade-selector", "Which shade do I need?"], ["/two-car-parking-shade", "Two car parking shade sizes"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade guide"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/tensile-shade-cost-factors", "What changes the cost of a tensile shade"], ["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade in Lahore"]],
    },
  },
  {
    path: "/tensile-shade-islamabad",
    title: "Tensile Shade Islamabad | Free Site Survey | TSP Tensile",
    description:
      "Tensile shades in Islamabad for homes, offices, schools and restaurants, built for wind, hail and rain. Workshop in G-12/4. Free survey: 0302 4001063.",
    priority: 0.9,
    page: {
      city: "Islamabad",
      eyebrow: "Tensile shades · Islamabad",
      h1: "Tensile Shade in Islamabad",
      lead: "Islamabad’s weather asks more of a shade than most cities: strong gusts, spring hail and very heavy monsoon rain. Our tensile shades for Islamabad homes, offices, schools and restaurants are designed for all three, and made at our workshop in G-12/4.",
      image: "/images/hero_flagship.webp",
      sections: [
        { h2: "Built for the capital’s weather", items: [
          "Higher fabric tension so the shade does not flap in gusts.",
          "Enough slope for hail and rain to slide off instead of ponding.",
          "Foundations sized for wind exposure — open plots and hillsides need more.",
          "Corrosion-protected steel for long life in the wet season.",
        ] },
        { h2: "Where we install", paras: [
          "F, E, G and I sectors, DHA and Bahria Town Islamabad, Gulberg Greens, B-17, Park Road and Chak Shahzad farmhouses, plus Blue Area offices and plazas.",
        ] },
        { h2: "Rules and approvals", paras: [
          "A light shade inside your boundary is usually fine, but sector and society rules on height and setbacks differ. We help you check before work starts.",
        ] },
        { h2: "Tensile shades for every kind of Islamabad site", items: [
          "Homes in F, E and G sectors: porch and car shades sized for two or three cars, often wall mounted to keep driveways clear.",
          "Schools: assembly area and drop-off shades with wide spans and open sides for airflow.",
          "Offices and plazas in Blue Area: cantilever and double-side parking frames with columns on one line.",
          "Restaurants and farmhouses on Park Road and Chak Shahzad: sail and umbrella shapes over seating, rated for open-plot wind.",
        ] },
        { h2: "Tensile fabric vs polycarbonate vs steel sheet in Islamabad", items: [
          "Tensile PVC fabric: light, reflects much of the sun’s heat, quiet in rain, and sheds hail when it is tensioned and sloped correctly. It needs occasional cleaning and a check that it stays tight.",
          "Polycarbonate sheet: lets daylight through, but thin sheets can crack under large hail and clear sheets can get hot in direct sun.",
          "Steel sheet (GI or PPGI): strong and long lasting, but heats up in summer and is loud in rain and hail, and needs a heavier frame and foundation.",
          "For car parking, porches and courtyards where you want shade without heat or noise, fabric usually fits best; for a fully closed roof, steel is common. Our engineer will recommend one after the free survey.",
        ] },
        { h2: "How we size a tensile shade for an Islamabad plot", items: [
          "Start with what the shade must cover: the number of cars, the seating or the walkway, and the clear height people or vehicles need underneath.",
          "Check the exposure: an open plot or hillside takes more wind than a shade between buildings, so tension, posts and foundations are planned for it.",
          "Plan the posts so doors open fully and the gate, drain and gutter stay clear.",
          "Set the slope so hail and rain run to one low edge, not onto cars or seating.",
        ] },
        { h2: "Tensile shade for the front of an Islamabad house", items: [
          "Gate clearance: the canopy is planned so the gate and the car door can still open fully.",
          "Front elevation and windows: the canopy stays clear of upper windows and balconies, so light and airflow are not blocked.",
          "Post positions: posts are placed away from the path and steps, and footings are checked at the survey.",
          "Rain water away from the entrance: the slope drains the fabric to a low edge that does not run onto the door or steps.",
        ] },
        { h2: "How do you compare two tensile shade quotations in Islamabad?", paras: [
          "Compare them line by line on the same size, because two shades that look alike in a photo can be very different in steel, fabric and foundations. Ask for each answer in writing before you approve the work.",
        ], items: [
          "Covered area and clear height: the usable space under the fabric, not just the outer frame size.",
          "Steel: post and beam sections, thickness, and how the steel is primed and painted against monsoon rust.",
          "Fabric: the coating type, colour, and how edges and corners are welded and reinforced.",
          "Foundations: footing or wall fixing method, and whether open-plot or hillside wind has been allowed for.",
          "Drainage: which edge rain and hail will run to, and whether a gutter or downpipe is included.",
          "After installation: what the warranty covers and excludes, and who re-tensions the fabric if it loosens.",
        ] },
        { h2: "What happens at the free survey", paras: [
          "Our engineer visits your plot, measures the area and heights, checks the ground for foundations and notes any sector or society rules on height and setbacks. You then receive a written quotation that lists the frame, fabric and installation.",
        ] },
        { h2: "Survey se installation tak: Islamabad mein process", items: [
          "Free site survey: our engineer visits from the G-12/4 workshop and looks at the plot and the spot you have in mind.",
          "Measurements: area, clear height, post positions, gate and drain lines, and any sector rules on height.",
          "Written quotation: frame, fabric, foundations, drainage edge and warranty terms, in writing before you approve.",
          "Fabrication and fixing: the frame is made in the workshop, then fitted on site with the fabric tensioned and the slope checked.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "What is a tensile shed in Islamabad?", a: "A tensile shed is another name for a tensile shade: PVC coated fabric tensioned over a steel frame. It is used over car parking, porches, lawns and commercial entrances, and stays cooler and quieter in rain than a sheet roof." },
        { q: "How long does a tensile shade take in Islamabad?", a: "After the free survey and your approval, the frame and fabric are made in the workshop and fitted on site; most home shades are installed in a day once materials are ready. We confirm the timeline in the written quotation." },
        { q: "Kya tensile shade Islamabad ke ole (hail) bardasht kar leta hai?", a: "Ji haan, agar fabric sahi tension mein ho aur slope theek ho. Ole takra kar neeche phisal jate hain. Dheela ya seedha fabric hi kharab hota hai." },
        { q: "What should I prepare before the free survey in Islamabad?", a: "Keep the plot size or a rough sketch, the cars or people the shade must cover, the spot you want it on, and a few photos. Our engineer measures the rest on site. Call 0302 4001063 to book." },
        { q: "Is it cooler under a tensile shade in Islamabad summers?", a: "Yes, it blocks direct sun from the cars or seating below. Open sides and enough clear height matter as much as the fabric, because they let warm air move out." },
        { q: "What should I do if my tensile shade sags after heavy rain?", a: "Keep people and cars out from under any pooled water, do not push or cut the fabric, and call for a check. Sagging usually points to lost tension, a blocked low edge or too little slope. Call 0302 4001063." },
        { q: "Kya purane frame par naya tensile fabric lag sakta hai?", a: "Aksar lag sakta hai, agar frame seedha ho, zang gehra na ho aur foundation theek ho. Survey par frame check hota hai, phir naye fabric ya poore shade ka mashwara diya jata hai." },
        { q: "Where is your Islamabad workshop?", a: "G-12/4, near Suzuki Stop. Please call 0302 4001063 before visiting." },
        { q: "Can a tensile shade go over my front door or gate?", a: "Yes, a small canopy can cover a front door or gate area when the gate swing, the path and the height are checked first. The free survey confirms the post positions and how rain will run off away from the entrance." },
        { q: "What does the written quotation for an Islamabad tensile shade include?", a: "It lists the steel frame and sections, the fabric type and colour, the foundation or wall fixing, the drainage edge and the warranty terms, all based on what our engineer measured on your plot." },
        { q: "Do you cover farmhouses on Park Road and Chak Shahzad?", a: "Yes, along with all sectors, DHA, Bahria Town and Gulberg Greens." },
      ],
      links: [["/shade-installation-time", "Shade installation time"], ["/tensile-shade-cost-factors", "What decides tensile shade cost"], ["/tensile-fabric-replacement", "Tensile fabric replacement"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade guide"], ["/entrance-canopy", "Entrance canopies"], ["/car-parking-shade-g-sectors-islamabad", "Car parking shade in G sectors"], ["/shade-selector", "Which shade do I need?"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/tensile-structure-islamabad", "Tensile structures in Islamabad"], ["/car-parking-shade-dha-islamabad", "Car parking shade in DHA Islamabad"], ["/tensile-shade-rawalpindi", "Tensile shade in Rawalpindi"], ["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/car-porch-shade-islamabad", "Car porch shade in Islamabad"]],
    },
  },
  {
    path: "/rooftop-gazebo-shade",
    title: "Rooftop Gazebo Tensile Shade | Homes & Terraces | TSP Tensile",
    description: "Tensile shade gazebos for rooftops and terraces in Lahore and Islamabad. Roof slab checks, sealed fixings and wind and rain planned. Free survey: 0302 4001063.",
    priority: 0.8,
    page: {
      eyebrow: "Rooftop shades · Homes & terraces",
      h1: "Rooftop Gazebo Tensile Shade",
      lead: "A rooftop gazebo tensile shade is a PVC fabric canopy tensioned over a steel frame and fixed to the roof structure, giving shade and rain cover on a terrace without a heavy roof. It suits homes, terraces and small rooftop seating areas, provided the slab, parapet and fixings are checked first. Our engineer does that check at the free survey before any drilling starts.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Check the roof slab first", paras: ["The frame is only as strong as what it is fixed to. Before fixing, we look at the slab, its condition and cracks, and whether the roof has a waterproofing layer that the fixings could break."] },
        { h2: "Fixing and waterproofing", items: ["We fix the base plates into the slab or beams, not the parapet alone.", "Every bolt hole is sealed so rain does not track down into the roof.", "Parapet and wall fixings are checked for strength before any load is added."] },
        { h2: "Wind and rain on a roof", items: ["A roof shade catches more wind than a ground shade, so tension and fixings are planned for the site’s exposure.", "The fabric slopes so rain runs to a gutter on the low edge, not onto the seating below.", "Open sides keep air moving through the shade in summer heat."] },
        { h2: "Sizes and layout", paras: ["Gazebo size follows the seating or space you need to cover, plus the clear height for people to walk under. Tell us the area and where the stair access is, and we place the posts so they do not block the stair or the seating."] },
        { h2: "What to decide before fixing", items: ["Shape: sail, umbrella or square gazebo frame.", "Fabric colour: lighter colours reflect more heat.", "Lighting or fan points, which must be planned before the frame is fixed."] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a tensile gazebo be fixed on a house roof slab?", a: "Yes, if the slab and parapet can take the fixings and loads. We check the slab and waterproofing at the free survey before any drilling starts. If the slab is not suitable, we will say so and suggest another position." },
        { q: "Kya terrace par gazebo shade lagane se roof leak hogi?", a: "Agar fixings sahi tareeqe se seal hon aur waterproofing ko nuqsan na pahuncha ho, to leak ka khatra kam hota hai. Pehle roof check karwayein, phir kaam shuru hota hai. Survey ke liye 0302 4001063 par call karein." },
        { q: "Do you build rooftop shades in Lahore and Islamabad?", a: "Yes. Our workshops are on Ferozepur Road, Lahore and near Suzuki Stop in G-12/4, Islamabad, and we offer a free site survey in both cities." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/shade-selector", "Which shade do I need?"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/rooftop-water-tank-solar-shade", "Rooftop water tank solar shade"]],
    },
  },
  {
    path: "/sloping-driveway-shade",
    title: "Shade for Sloping Driveway or Ramp | Car Parking | TSP Tensile",
    description: "Car shades for sloping driveways and ramps: level or sloped roof, clearance at the lowest point and water drained to a gutter. Free survey: 0302 4001063.",
    priority: 0.8,
    page: {
      eyebrow: "Parking shades · Ramps & slopes",
      h1: "Shade for a Sloping Driveway or Ramp",
      lead: "A shade for a sloping driveway or ramp is a car parking frame whose posts stand at different heights, so the roof can be level or follow the slope. The clearance must be checked at the lowest point of the car’s path, not at the top of the ramp. We measure the slope and clearance at the free survey before the frame is planned.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Level roof or sloped roof?", items: ["A level roof is simpler to fix and easier to clean, but the posts on the high side are taller.", "A roof that follows the slope cuts each post to its own height, so clearance stays even.", "We recommend one after measuring the ramp, not before."] },
        { h2: "Clearance at the low end", paras: ["The most common mistake is measuring clearance at the top of the ramp. Check the height at the lowest point of the car’s path, and include the roof edge and any gutter."] },
        { h2: "Posts on a ramp", items: ["Posts are fixed on the side of the ramp or on level ground beside it, depending on the space.", "Base plates on a slope are packed or levelled so each post stands upright.", "Keep the door swing and gate clearance in mind for every bay."] },
        { h2: "Water on a ramp", paras: ["Rain runs down the slope. The fabric is set so water flows to a gutter on the low edge, away from the ramp and the entrance below."] },
        { h2: "Basement ramps", paras: ["For basement ramps, the shade should not block the entrance door or the drain. Check your society or building rules on height and projection before work starts."] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a tensile shade be built over a sloped driveway?", a: "Yes. The frame can be level with posts of different heights, or follow the slope. The choice depends on the clearance you need at the lowest point of the ramp." },
        { q: "Ramp par car shade lagane ke liye kitni height chahiye?", a: "Height ka faisla sabse oonchi gaari (SUV ya van) aur ramp ke sabse neeche wale hisse ke hisab se hota hai. Survey par hum slope naap kar height tay karte hain. Call: 0302 4001063." },
        { q: "Does a sloped shade drain water?", a: "Yes, if the fabric is set with a slope to a gutter on the low edge. Water should not drop onto the ramp or the entrance." },
      ],
      links: [["/car-parking-shades", "Car parking shades"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/shade-selector", "Which shade do I need?"]],
    },
  },
  {
    path: "/clean-tensile-shade",
    title: "How to Clean a Tensile Fabric Shade | Care Tips | TSP Tensile",
    description: "How to clean a tensile PVC fabric shade: dust, smog and monsoon care, what not to use and when to call for a re-tensioning check. Free survey: 0302 4001063.",
    priority: 0.8,
    page: {
      eyebrow: "Care & maintenance · Tensile fabric",
      h1: "How to Clean a Tensile Fabric Shade",
      lead: "To clean a tensile fabric shade, rinse off dust and loose dirt with plain water, then wash the PVC surface with a soft brush, mild soap and water, and rinse well. Avoid strong solvents, bleach, abrasive pads and high-pressure jets, which can damage the coating and the welded seams. A light wash every few months keeps the surface clean.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Cleaning step by step", items: ["Brush off or rinse loose dust and leaves with plain water first.", "Wash with a soft brush, mild soap or dish liquid and water.", "Rinse fully so no soap film is left on the fabric.", "Let the shade dry in the open air."] },
        { h2: "What not to use", items: ["Strong solvents, petrol, thinners or harsh chemical cleaners.", "Bleach or strong acid cleaners.", "Wire brushes, abrasive pads or metal scrapers.", "High-pressure jets aimed at the seams and edges."] },
        { h2: "Smog and dust in Lahore and Islamabad", paras: ["Smog and road dust build up on the surface faster in the cities. Rinse the shade as soon as you can after a dust storm, and keep a light wash as part of your routine."] },
        { h2: "Before the monsoon", items: ["Clear leaves and dirt from the gutter on the low edge so rain can run off.", "Check the fabric tension and look for loose spots along the edges and seams.", "Look at the frame joints and fixings for rust or loose bolts."] },
        { h2: "When to call us", paras: ["If the fabric is torn, a seam is opening or the shade sags after a storm, do not wait: a damaged shade is unsafe in wind. We build new shades only and do not repair old ones, but we can survey the site for free and build a new shade. Our number is 0302 4001063."] },
      ],
      faqs: [
        { q: "How often should a tensile fabric shade be cleaned?", a: "A light wash every few months keeps dust and smog off the surface. Shades near busy roads may need it more often. Clean before the monsoon starts." },
        { q: "Kya tensile shade ko pani se dho sakte hain?", a: "Ji haan, saaf pani aur naram brush ya kapda kaafi hai. Tez chemicals, bleach aur wire brush istemal na karein, kyunki ye fabric ki coating ko nuqsan pohanchate hain." },
        { q: "Can you repair or re-tension an old shade?", a: "No. We make and install new shades only. If your shade is torn or sagging beyond cleaning, call 0302 4001063 for a free site survey and a written quotation for a new one." },
      ],
      links: [["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
  },
  {
    path: "/apartment-parking-shade",
    title: "Apartment & Housing Society Parking Shades | TSP Tensile",
    description: "Shared parking shades for apartment blocks and housing society car parks in Lahore and Islamabad: layouts, committee approval, columns and drainage.",
    priority: 0.7,
    page: {
      city: "Lahore",
      eyebrow: "Parking shades · Apartments",
      h1: "Parking Shades for Apartments and Housing Societies",
      lead: "Apartment blocks and society car parks need one shared shade that covers many marked bays, keeps every car easy to park and is agreed by the whole committee. The usual answer is a long cantilever or double-side frame with columns on one line, waterproof PVC fabric and gutters along the low edge. Here is how such a project is planned from survey to handover.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Start with the bay plan", items: [
          "Mark every bay on a drawing with its flat or office number, so the shade follows the parking, not the other way round.",
          "Allow about 8.5 ft of width per car so doors open; more for SUVs.",
          "Keep the drive aisle and fire access free of columns.",
          "Note basement ramps, gas meters, water tanks and trees that the frame must avoid.",
        ] },
        { h2: "Layouts that suit shared car parks", paras: [
          "A single cantilever row along a boundary wall covers one line of bays with posts at the back only. Where two rows face each other, a double-side frame with one central column line covers both with the fewest posts, which keeps parking easy for every resident.",
        ] },
        { h2: "Committee approval and phasing", paras: [
          "Societies and apartment unions usually need the drawing, colour and height approved before work starts. We provide a layout drawing and fabric samples for the meeting. Large car parks can be built in phases, one row at a time, using the same frame design so later phases match.",
        ] },
        { h2: "Rain water, lighting and upkeep", paras: [
          "A long roof drains a lot of water at its low edge, so gutters and downpipes are planned with the floor drains. LED lights can be fixed under the frame for night parking. Fabric is washed and tension checked once a year, ideally before the monsoon.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can each resident pay for their own bay?", a: "Yes. The frame can be designed in equal bays so costs can be split per bay, while the structure is built as one shade so it looks uniform." },
        { q: "Do we need society approval?", a: "Usually yes. We prepare the layout drawing and fabric samples so the committee can approve height, colour and position before work starts." },
        { q: "Society ki parking ke liye kaunsa shade theek hai?", a: "Aam tor par cantilever ya double-side shade, kyun ke columns ek hi line mein hotay hain aur gaari lagana asaan rehta hai. Final layout free site survey par tay hota hai." },
      ],
      links: [["/double-side-parking-shade", "Double-side parking shades"], ["/cantilever-parking-shade", "Cantilever parking shades"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/shade-selector", "Which shade do I need?"]],
    },
  },
  {
    path: "/bus-shelter-shade",
    title: "Bus & Van Shelter Shades for Schools and Factories | TSP Tensile",
    description: "Bus and van shelter shades for schools, colleges and factories in Lahore and Islamabad: boarding side, length, height, lighting and rain protection.",
    priority: 0.7,
    page: {
      city: "Lahore",
      eyebrow: "Shades · Schools and factories",
      h1: "Bus and Van Shelter Shades for Schools and Factories",
      lead: "A bus or van shelter at a school or factory keeps students and staff out of the sun and rain while they wait and board. It should run along the boarding side of the bay, leave the vehicle doors clear, be tall enough for buses and coasters, and have light for early and late shifts. These are the points we plan at the site survey.",
      image: "/images/hero_flagship.webp",
      sections: [
        { h2: "Where the shelter goes", items: [
          "Along the boarding side, so people step from shade straight into the vehicle.",
          "Long enough for the number of buses or vans loading at the same time.",
          "Clear of the vehicle doors, mirrors and turning path.",
          "Linked to the gate or building with a walkway canopy if the walk is long.",
        ] },
        { h2: "Height and frame", paras: [
          "Buses and coasters need more clear height than cars, so the low edge is kept well above the vehicle roof where it overlaps the bay. A cantilever frame with columns away from the kerb keeps the boarding edge open.",
        ] },
        { h2: "Rain, wind and light", paras: [
          "Waterproof PVC fabric with a clear slope sends rain away from the waiting area, and side panels can be added on the windward side. LED lights under the frame help early morning and evening shifts.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Bus stop shade ke liye kya dekha jata hai?", a: "Sab se pehle boarding side, bus ya van ki length aur gaari ke doors ka khula hissa dekha jata hai. Phir shelter ki height, roshni aur barish se bachao survey par tay hote hain." },
        { q: "How long should a school bus shelter be?", a: "Long enough for the vehicles that load at the same time, plus a little at each end. We measure the bays and boarding pattern at the free survey." },
        { q: "Can the shelter connect to the school gate?", a: "Yes. A walkway canopy can link the shelter to the gate or building so students stay covered all the way." },
        { q: "Factory ki van ke liye shed kitna uncha ho?", a: "Van aur coaster ki chhat se kaafi uncha, taake gaari aaram se neeche aa sake. Site survey par gaari aur jagah dekh kar height tay hoti hai." },
      ],
      links: [["/school-and-mosque-shades", "School and mosque shades"], ["/walkway-canopy", "Walkway canopies"], ["/factory-parking-shade", "Factory parking shades"], ["/shade-selector", "Which shade do I need?"], ["/school-bus-parking-shade", "School bus parking shade"]],
    },
  },
  {
    path: "/tensile-shade-rawalpindi",
    title: "Tensile Shade in Rawalpindi | Car Parking & Porch | TSP Tensile",
    description:
      "Tensile shades in Rawalpindi for narrow driveways, porches, shops and schools: Bahria Town, DHA, Chaklala, Saddar. Waterproof PVC fabric. 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Rawalpindi",
      eyebrow: "Tensile shades · Rawalpindi",
      h1: "Tensile Shade in Rawalpindi",
      lead: "Rawalpindi homes often have tight driveways and busy streets, so the shade has to cover the car without getting in the way. Wall mounted and cantilever tensile shades do exactly that, in waterproof, heat proof PVC fabric.",
      image: "/images/project_residence_porch.jpg",
      sections: [
        { h2: "Shades that fit tight spaces", items: [
          "Wall mounted: fixed to the house or boundary wall, no posts in the driveway.",
          "Cantilever: posts on one side only, clear entry for the car.",
          "Shop-front and walkway canopies for markets and plazas.",
        ] },
        { h2: "Areas we serve", paras: [
          "Bahria Town (all phases), DHA, Saddar and Cantt, Chaklala Scheme III, Satellite Town, Westridge, Gulraiz, Adiala Road, PWD and Police Foundation — served from our G-12/4 workshop.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Rawalpindi mein survey ke liye kitni dair lagti hai?", a: "Hamari workshop G-12/4 Islamabad mein hai, is liye Rawalpindi mein survey jaldi ho jata hai. Waqt ke liye 0302 4001063 par call karein." },
        { q: "Which shade is best for a small house in Rawalpindi?", a: "Usually a wall mounted shade, because it leaves the driveway clear. Our engineer checks the wall first." },
        { q: "Rawalpindi mein tensile shade ki warranty kitni hai?", a: "TSP Tensile structural warranty up to 15 saal tak deti hai. Free site survey ke baad warranty ki written details quotation mein di jati hain. 0302 4001063 par call karein." },
      ],
      links: [["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"], ["/wall-mounted-shade-lahore", "Wall mounted shades"], ["/car-porch-shade-rawalpindi", "Car porch shade in Rawalpindi"]],
    },
  },
  {
    path: "/pvc-fabric-shade-lahore",
    title: "PVC Fabric Shade in Lahore | TSP Tensile",
    description:
      "PVC fabric shades in Lahore: waterproof, heat proof tensile fabric for car parking, porches and rooftops. Colours, care and life explained. 0302 4001063.",
    priority: 0.9,
    page: {
      city: "Lahore",
      eyebrow: "PVC fabric shades · Lahore",
      h1: "PVC Fabric Shade in Lahore",
      lead: "PVC fabric is a strong polyester base cloth coated with PVC on both sides. Stretched over a steel frame it becomes a shade that keeps out rain completely, blocks UV and reflects heat. It is the fabric behind almost every good car parking and porch shade in Lahore.",
      image: "/images/detail.webp",
      sections: [
        { h2: "What makes PVC fabric work", items: [
          "Waterproof coating: no leaks in the monsoon.",
          "UV protection: protects car paint and keeps the fabric from going brittle.",
          "Heat reflection: light colours stay noticeably cooler underneath.",
          "Strength: takes tension and wind when it is properly fixed.",
        ] },
        { h2: "PVC vs PVDF top coat", paras: [
          "A PVDF top coat on PVC fabric resists dust and stays whiter for longer, which is worth it for plazas, hospitals and premium homes. For most homes, a good PVC coated fabric is the practical choice.",
        ] },
        { h2: "Colours", paras: [
          "White, off-white, beige and light grey reflect the most sun and are the coolest. Darker colours hide dust but run warmer. We help you match the colour to your house elevation.",
        ] },
        { h2: "Care", paras: [
          "Wash with plain water and a soft brush a few times a year, and keep sharp objects and fire away. With correct tension and care the fabric performs well for many years.",
          CALL,
        ] },
        { h2: "Lahore mein PVC fabric shade ka survey kaise hota hai", items: ["The survey is free: our engineer visits your site, measures the area and checks the wall or ground where the shade will fix.", "After the survey, a written quotation is prepared, so you know exactly what is included before you decide.", "Survey ke liye call karein: 0302 4001063. Workshop Ferozepur Road, Lahore par hai."] },
      ],
      faqs: [
        { q: "PVC fabric shade kitne saal chalta hai?", a: "Sahi tension aur theek dekh bhaal ke saath kai saal. Halka rang aur saaf rakhna is ki umar barhata hai." },
        { q: "Is PVC fabric the same as tarpaulin?", a: "No. Tensile PVC fabric has a strong woven base and a much thicker, UV-stabilised coating, and it is stretched tight on a frame. Ordinary tarpaulin sags, fades and tears quickly." },
        { q: "Kya PVC fabric mein garmi neeche aati hai?", a: "Halke rang ka coated fabric zyada tar dhoop wapas kar deta hai, is liye sheet ya fiber ke muqable mein neeche kaafi thanda rehta hai." },
      ],
      links: [["/locations/lahore", "Free survey and quotation in Lahore"], ["/pvc-fabric-shades", "PVC fabric shades across Pakistan"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/waterproof-car-shade", "Waterproof car roof shade"], ["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade in Lahore"]],
    },
  },
  {
    path: "/pvc-fabric-shades",
    title: "PVC Fabric Shades & Tensile Fabric Structures | TSP Tensile",
    description:
      "PVC fabric shades and tensile fabric structures for parking, porches, schools, mosques, pools and plazas in Lahore, Islamabad and Rawalpindi.",
    priority: 0.85,
    page: {
      eyebrow: "PVC fabric · Tensile fabric",
      h1: "PVC Fabric Shades & Tensile Fabric Structures",
      lead: "We are Tensile Shed & PVC Fabric: our work is turning coated PVC tensile fabric and steel into shades that last. Car parking, porches, walkways, school grounds, mosque courtyards, pools and rooftops — the fabric changes little, the design changes everything. People often call this material a tensile sheet: it is the same coated fabric, not a rigid sheet.",
      image: "/images/detail_structure.jpg",
      sections: [
        { h2: "What is PVC tensile fabric?", paras: [
          "PVC tensile fabric is a polyester base cloth coated on both sides with PVC, then welded at the seams and pulled tight over a steel frame. The polyester carries the load and the PVC coating makes it waterproof and UV-protected, which is why it is used for car parking, porch and walkway shades.",
          "It is not the same as a tarpal or plain shade net: those are loose and sag, while tensile fabric is tensioned on an engineered frame so rain runs off. See PVC vs PVDF fabric and HDPE shade net below for the differences.",
        ] },
        { h2: "What decides tensile fabric price", items: ["Fabric weight and coating: heavier PVC fabric costs more than a light grade, and a PVDF top coat adds to the price.","Roll width and metres needed: wider rolls mean fewer seams, and the cut layout decides how much fabric is wasted.","Welded seams and edge details: reinforced edges, cable pockets and keder add fabrication work.","The steel frame and foundations: span, height and wind exposure set the steel weight.","Site access and installation: crane or lifting needs and working height change the labour."] },
        { h2: "PVC fabric shade ke istemal", items: [
          "Car parking: wall mounted, cantilever ya 4-post shade, jahan ek ya zyada gaariyan dhakni hon.",
          "Car porch: ghar ke gate ya porch ke upar chhota shade.",
          "Arch aur entrance: gate ke upar ya raasta dhakne ke liye.",
          "Wall mounted: jahan deewar mazboot ho aur posts kam chahiye hon.",
        ] },
        { h2: "Before comparing per sq ft rates, ask", items: [
          "Does the quote include the steel frame, or only the fabric?",
          "Which fabric grade and weight is used, and is a PVDF top coat included?",
          "Are foundations, welding and installation part of the price?",
          "What does the structural warranty (up to 15 years) cover, and is it written in the quotation?",
          "Is the free site survey done before the quotation is made?",
        ] },
        { h2: "Fabric types we use", items: [
          "PVC coated tensile fabric: waterproof, heat proof, UV-protected — the standard for car shades.",
          "PVC with PVDF top coat: self-cleaning surface, stays whiter, for premium and commercial work.",
          "HDPE shade net: breathable shade where air flow matters more than rain cover (nurseries, poultry, gardens).",
        ] },
        { h2: "Fabric spec ek nazar mein", items: [
          "Base: polyester cloth, dono taraf PVC coating, seams welded.",
          "Top coat: PVC standard hai; PVDF top coat ka option commercial kaam ke liye.",
          "Frame: steel, jis ka size span aur gaariyon ki tadad se tay hota hai.",
          "Warranty: structural warranty up to 15 years, exact terms likhit quotation mein.",
        ] },
        { h2: "What we build with it", items: [
          "Car parking shades: cantilever, wall mounted, 4-pole and double-side.",
          "Porch and garage shades for houses.",
          "Sail and hyper shades for cafés and rooftops.",
          "Walkway and entrance canopies.",
          "School, mosque and swimming pool shades.",
          "Marquee and event canopies.",
        ] },
        { h2: "Workshops", paras: [
          "Lahore: Ferozepur Road. Islamabad: G-12/4 near Suzuki Stop. Open 24 hours.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "PVC fabric shade kin jagahon par lagta hai?", a: "PVC fabric car parking, car porch, arch aur wall mounted shades mein use hota hai. Kaunsa design munasib hai, yeh jagah aur gaariyon ki tadaad se tay hota hai aur free survey par dekha jata hai." },
        { q: "Is tensile sheet the same as PVC tensile fabric?", a: "Mostly yes. Buyers often say tensile sheet for the PVC coated fabric that is tensioned over a steel frame. It is a flexible fabric, not a rigid sheet, so it is the right product for shades that need to let light through and shed rain." },
        { q: "Tensile fabric ki qeemat kis cheez par depend karti hai?", a: "Fabric ki weight aur coating (PVC ya PVDF), kitne meter fabric lagta hai, seams aur edges ka kaam, steel frame aur foundation, aur site par installation. Free site survey ke baad hum likhit quotation dete hain. Call: 0302 4001063." },
        { q: "Kya aap sirf fabric bhi dete hain?", a: "Hum mukammal shade banate hain: design, steel frame, fabric aur installation. Sirf fabric ya purane shade ka fabric badalne ke liye bhi call karke pooch lein: 0302 4001063." },
        { q: "Tensile fabric ka per sq ft rate kaise compare karein?", a: "Sirf rate nahi, poora scope dekhein: steel frame, foundation, fabric grade, welding aur installation shamil hain ya nahi. Is list par sawal poochein, phir do quotations ko barabar cheezon par compare karein. Call: 0302 4001063." },
        { q: "PVC tensile fabric aur tarpal mein kya farq hai?", a: "Tarpal dheela hota hai aur dhoop barish mein jaldi kharab ho jata hai. PVC tensile fabric polyester base par dono taraf PVC coating wala fabric hai, jo steel frame par tension ke saath lagta hai, is liye paani nahi rukta aur surface seedha rehta hai. Farq samajhne ke liye PVC vs PVDF aur HDPE shade net ke pages dekhein, ya free survey ke liye 0302 4001063 par call karein." },
        { q: "Which fabric is best for car parking?", a: "PVC coated tensile fabric in a light colour: it is waterproof, reflects heat and protects paint from UV." },
        { q: "PVC fabric shade ko kaise saaf rakhein?", a: "Narm kapre aur halke sabun wale pani se saaf karein, phir saaf pani se dho dein. Tez kemicals, sakht brush aur dhaatu ki cheezein fabric par na chalayein." },
      ],
      links: [["/tensile-fabric-replacement", "Tensile fabric replacement"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/arch-parking-shade", "Arch parking shade"], ["/shade-net-hdpe", "HDPE shade net vs PVC fabric"], ["/tensile-shade-cost-factors", "What changes a shade quotation"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/sail-shade", "Sail & hyper shades"], ["/swimming-pool-shade", "Swimming pool shades"], ["/school-and-mosque-shades", "School & mosque shades"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"]],
    },
  },
  {
    path: "/car-porch-shade-lahore",
    title: "Car Porch Shade Lahore | 5 Marla to 1 Kanal | TSP Tensile",
    description:
      "Car porch and garage shades in Lahore for 5 marla to 1 kanal houses: wall mounted, cantilever, arch and pyramid designs. Call 0302 4001063.",
    priority: 0.85,
    page: {
      city: "Lahore",
      eyebrow: "Car porch shades · Lahore",
      h1: "Car Porch Shade in Lahore",
      lead: "A porch shade should cover the car completely, leave room to open the doors and look right with the front of the house. We design car porch and garage shades for 5 marla, 10 marla and 1 kanal houses across Lahore.",
      image: "/images/project_villa_driveway.jpg",
      sections: [
        { h2: "Car parking shade for home: which design suits your house", items: ["Narrow driveway or 5 marla house: a wall mounted shade keeps the driveway clear.","Wide frontage or 1 kanal house: a cantilever or porch shade gives a clean look with free access.","Two cars side by side: see the two car parking shade for column positions and gate swing.","Not sure? The shade selector asks four questions and points to the right design."] },
        { h2: "Designs for different houses", items: [
          "5 marla: wall mounted shade, so the narrow driveway stays clear.",
          "10 marla: wall mounted or cantilever for two cars side by side.",
          "1 kanal and above: cantilever, arch or sail designs that suit a larger elevation.",
          "Gate entrance: a neat pyramid or arch shade over the gate.",
        ] },
        { h2: "Porch width and post placement", items: [
          "One car: plan about 3 m wide x 5.5 m deep so the doors open fully and the bonnet and boot stay covered.",
          "Two cars side by side: about 5.5 to 6 m wide x 5.5 m deep. A cantilever or wall mounted frame keeps the middle free.",
          "Posts go to one side or against the house wall, never in the door-swing zone or in front of the gate.",
          "Clear height is usually 2.4 to 2.7 m at the low side so SUVs fit. The survey marks post positions on your porch before fabrication.",
          "See car parking shades in Lahore for sizes by number of cars, and the shade selector to pick a design.",
        ] },
        { h2: "Car porch ka coverage plan", items: [
          "Door opening: darwaza poora khulne ka rasta shade ke neeche se saaf rakhein; posts is zone mein nahi aane chahiye.",
          "Turning space: gaari ko nikalne aur mornay ke liye kitni jagah chahiye, survey mein napi jati hai.",
          "Sun side: jis taraf dhoop zyada aati hai, pehle usi taraf ko cover karne ka plan banta hai.",
          "Drainage direction: pani ka rukh apne lawn ya drain ki taraf rakhein, sadak ya padosi ki deewar ki taraf nahi.",
          "Exact size aur post positions free survey par tay hote hain. Shuru karne ke liye shade selector dekhein.",
        ] },
        { h2: "Society rules", paras: [
          "DHA, Bahria Town and most Lahore societies allow a light porch shade inside your boundary, but height, projection and colour rules can apply. Check before installation; we can guide you.",
        ] },
        { h2: "Porch shade ki dekh bhaal aur inspection", items: [
          "Fabric ko naram brush, pani aur halke sabun se saaf karein; tez chemical nahi.",
          "Fabric dheela ho ya pani kharra ho to tension check karwayein.",
          "Gutter se patte aur mitti nikalein, khas tor par monsoon se pehle.",
          "Bolts aur base dekhein; fabric phata ho to fabric replacement ke liye call karein.",
        ] },
        { h2: "Rain water", paras: [
          "The slope should drain into your own lawn or drain — never onto the neighbour’s wall or the street. We plan this in the design and can add a gutter.",
          CALL,
        ] },
        { h2: "Ghar ke porch ke liye shade", items: ["A porch shade should cover the car and leave room to open the doors and gate.", "The survey checks the porch width, the wall strength and the fixing points before the design is final.", "For a separate car parking area, see the car parking shades page for Lahore."] },
      ],
      faqs: [
        { q: "Which car parking shade is best for a home in Lahore?", a: "Wall mounted for narrow driveways, cantilever or porch for wide frontages. Our engineer checks the wall, gate and driveway width at the free survey before recommending one." },
        { q: "5 marla ghar ke porch ke liye kaun sa shade behtar hai?", a: "Wall mounted shade, kyun ke is mein driveway ke beech column nahi aata aur gaari ke darwaze aaram se khulte hain." },
        { q: "Porch shade ko kab check karwana chahiye?", a: "Monsoon se pehle aur har tez aandhi ke baad check karwayein: fabric ki tension, gutter, bolts aur base." },
        { q: "Can the porch shade match my house colour?", a: "Yes. We offer white, off-white, beige, grey and other colours; light colours stay coolest." },
        { q: "Car porch shade mein darwaza khulne ki jagah kaise chhodein?", a: "Survey mein door ke khulne ka rasta, gaari mornay ki jagah aur posts ki position napi jati hai, taake darwaza aaram se khul sake. Exact size free survey par tay hota hai." },
        { q: "Porch shade ke liye survey mein kya naapa jata hai?", a: "Survey mein gaari ki jagah, darwazay ka khulna, gate ki chaurai aur deewar ki mazbooti naapi jati hai, phir layout aur quotation di jati hai." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/shade-selector", "Shade selector"], ["/two-car-parking-shade", "Two car parking shade"], ["/corner-plot-car-shade", "Corner plot car shade"], ["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shade-dha-lahore", "Car parking shade in DHA Lahore"], ["/car-parking-shade-johar-town", "Car parking shade in Johar Town"], ["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"], ["/tensile-fabric-replacement", "Tensile fabric replacement"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/two-car-parking-shade", "2 car and 3 car parking shade"], ["/gate-entrance-shade", "Gate entrance shade"]],
    },
  },
  {
    path: "/wall-mounted-shade-lahore",
    title: "Wall Mounted Shade in Lahore | Wall Fixed Car Shade | TSP Tensile",
    description:
      "Wall mounted car shades in Lahore for narrow driveways: no posts, fixed to a strong wall, waterproof PVC fabric. Free survey and wall check: 0302 4001063.",
    priority: 0.85,
    page: {
      city: "Lahore",
      eyebrow: "Wall mounted shades · Lahore",
      h1: "Wall Mounted Shade in Lahore",
      lead: "A wall mounted shade hangs from your house or boundary wall, so there are no posts in the driveway. It is the go-to choice for narrow driveways in Lahore, as long as the wall is strong enough — which is the first thing our engineer checks.",
      image: "/images/project_residential_gate.jpg",
      sections: [
        { h2: "Is your wall suitable?", paras: [
          "Solid brick or RCC walls with a sound foundation can carry a wall mounted shade. Cracked, damp or thin partition walls should not carry the load alone; for those we add a steel back-frame or one slim column at the outer edge.",
        ] },
        { h2: "Simplest car parking shed design for a home", paras: [
          "A wall mounted shade is one of the simplest car parking shed designs for a house: the wall carries one side, so there are fewer posts and less steel on the ground. It works only if the wall passes the check above, and the survey decides this. Not sure which design suits you? Use the shade selector.",
        ] },
        { h2: "What you get", items: [
          "Steel brackets and arms, primed and painted against rust.",
          "Waterproof, heat proof PVC tensile fabric in your chosen colour.",
          "A built-in slope and optional gutter for rain.",
        ] },
        { h2: "Free survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Wall mounted shade kis deewar par lag sakta hai?", a: "Mazboot brick ya RCC deewar par. Kamzor deewar par hum steel frame ya ek patla column laga kar load deewar se hata dete hain." },
        { q: "What is the simplest car parking shed design for a home?", a: "For many houses it is a wall mounted shade, because the wall carries one side and fewer posts are needed, as long as the wall is sound. Wide or double-car driveways may need a cantilever or a post; the free survey decides." },
        { q: "Does a wall mounted shade need any posts?", a: "Usually none. For wide spans or weaker walls we may add one slim column at the outer edge." },
      ],
      links: [["/shade-selector", "Which shade do I need?"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/corner-plot-car-shade", "Corner plot car shade"]],
    },
  },
  {
    path: "/waterproof-car-shade",
    title: "Waterproof Car Roof Shade | Heat Proof | TSP Tensile",
    description:
      "Waterproof, heat proof car roof shades in PVC fabric for Lahore, Islamabad and Rawalpindi — and why cheap shades leak. Call 0302 4001063.",
    priority: 0.85,
    page: {
      eyebrow: "Waterproof · Heat proof",
      h1: "Waterproof & Heat Proof Car Roof Shade",
      lead: "Many people search for a ‘car roof shade’ or ‘waterproof shade’ after a cheap one leaked or faded in its first monsoon. A shade is only truly waterproof and heat proof when three things are right: the fabric, the slope and the tension.",
      image: "/images/luxury_car_parking.webp",
      sections: [
        { h2: "1. The fabric", paras: [
          "Coated PVC tensile fabric is fully waterproof and blocks UV. Shade net and thin tarpaulin are not: net lets rain straight through, and tarpaulin cracks and fades in the sun.",
        ] },
        { h2: "Is a tensile car shade really waterproof?", paras: [
          "Yes. International grade PVC coated fabric does not let rain through, and the fabric is cut and welded to a pattern, then tensioned into a slope so water runs off to a drain point instead of pooling. The shape matters as much as the fabric, so heavy monsoon rain runs away from the car.",
        ] },
        { h2: "2. The slope", paras: [
          "Water must have somewhere to go. A flat shade collects water, sags and eventually tears. Every shade we design has a fall towards a drain point.",
        ] },
        { h2: "3. The tension", paras: [
          "Fabric stretched tight sheds water and does not flap in wind. Loose fabric ponds water and wears out at the edges.",
        ] },
        { h2: "Heat proof", paras: [
          "Light colours reflect most of the sun, and a little height lets hot air escape. Together they keep the car noticeably cooler than one parked in the open or under a sheet roof.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Mera purana shade barish mein tapakta hai, kya karoon?", a: "Aksar wajah fabric ka purana hona, slope na hona ya dheela tension hota hai. Hum survey kar ke batate hain ke sirf fabric badalna kaafi hai ya frame bhi theek karna hoga." },
        { q: "Is a shade net waterproof?", a: "No. Shade net gives shade and air flow but lets rain through. For rain cover you need coated PVC fabric." },
      ],
      links: [["/car-parking-shades", "Car parking shades"], ["/pvc-fabric-shade-lahore", "PVC fabric shade"], ["/double-side-parking-shade", "Double-side parking shade"], ["/showroom-car-shade", "Showroom car shade"], ["/tensile-fabric-replacement", "Tensile fabric replacement & repair"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"]],
    },
  },
  {
    path: "/double-side-parking-shade",
    title: "Double Side Car Parking Shade | TSP Tensile",
    description:
      "Double-side parking shades: one row of posts, cars on both sides. For offices, plazas, hospitals, schools and societies in Lahore and Islamabad.",
    priority: 0.8,
    page: {
      eyebrow: "Commercial parking",
      h1: "Double Side Car Parking Shade",
      lead: "A double-side (T-type or Y-type) parking shade has a single row of posts down the middle and a roof that reaches out on both sides. It covers two rows of cars with half the posts, keeps the driving aisle clear and is the most efficient design for offices, plazas, hospitals and society parking.",
      image: "/images/project_cantilever_parking.webp",
      sections: [
        { h2: "Why it suits large parking", items: [
          "Two rows of cars per row of posts.",
          "No posts at the front of the bays, so parking and door opening are easy.",
          "Easy to extend bay by bay as parking grows.",
        ] },
        { h2: "T-type or Y-type: what the shape means", paras: [
          "In a T-type double-side shade the roof is nearly level on both sides of the central posts, which gives the simplest frame and an even cover over both rows. In a Y-type the roof rises outward from the spine, which lifts the edges, lets more air pass under the roof and gives the shade a lighter look. Both use the same idea: one line of posts, two rows of cars, and fabric tensioned so rain runs off to a planned edge. Our engineer recommends one at the survey, based on the site, the vehicle height and the look you want.",
        ] },
        { h2: "Planning the bays and the aisle", items: [
          "Bay width: about 2.5 to 3 m per car, so doors open fully without touching a post.",
          "Bay depth: about 5 to 5.5 m, so the bonnet and boot stay dry.",
          "Clear height: keep the lowest point of the frame at least 2.4 m above the floor, and more for SUVs, vans or roof carriers.",
          "The driving aisle between the two rows is measured on site, so cars can turn in and out without reversing across the lane.",
          "Posts stay in line with the bay dividers, not in the middle of a parking space.",
        ] },
        { h2: "Rain water between the two roofs", paras: [
          "Each roof side drains toward a low edge, and in a double-side shade the water can also be led along the central beam to a downpipe at a post. We plan where that water lands before any fabric is cut, so it does not run across the aisle or pool in a bay. On sloping car parks, the drain point is chosen with the slope of the floor in mind.",
        ] },
        { h2: "Foundations for a central post", paras: [
          "Because each central post carries the roof from both sides, the footing, anchor bolts and steel section are sized for the combined load and the wind exposure of the site. The ground is checked at the survey, and an open car park with little around it is treated differently from one sheltered by buildings. Frames are primed and painted in our own workshop on Ferozepur Road, Lahore or in G-12/4, Islamabad.",
        ] },
        { h2: "Building in phases while the car park stays open", paras: [
          "A double-side shade can be built bay by bay. We close only part of the parking at a time, and work can be planned for early hours or off days. The same line of posts can be extended later, so you can start with a few bays and add more when the demand grows.",
        ] },
        { h2: "Where a double-side shade is used", items: [
          "Offices and plazas, where staff and visitors park in two rows.",
          "Hospitals, where patients and visitors need a short, covered walk.",
          "Schools and societies with long parking rows.",
          "Apartment blocks and showrooms with a shared lot.",
          "Parking with EV chargers, which can sit on the posts under the roof.",
        ] },
        { h2: "Design points", paras: [
          "Because each post carries both sides, foundations and steel sections are sized carefully. Bay width, car size (sedan or SUV) and drainage between rows are planned at the start.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Double side parking shade kahan sab se behtar hai?", a: "Daftaron, plazas, hospitals, schools aur society parking mein, jahan do qataron mein gaariyan khari hoti hain." },
        { q: "Can it be extended later?", a: "Yes. New bays can be added in line with the existing ones." },
        { q: "Is a double-side shade better than two cantilever rows?", a: "It uses one line of posts instead of two, so it needs fewer footings and keeps the middle of the car park clearer. Two cantilever rows suit sites where the cars stand against two separate walls. Our engineer compares both at the free survey." },
        { q: "Double side shade mein baarish ka paani kahan jata hai?", a: "Paani dono taraf ke neechay wale kinaron ya darmiyan ki beam se downpipe tak jata hai. Drain point survey mein pehle tay hota hai taake paani gaari ya raste par na girey. Call ya WhatsApp: 0302 4001063." },
      ],
      links: [["/apartment-parking-shade", "Apartment block parking shade"], ["/bus-shelter-shade", "Bus shelter shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-parking-shades", "Car parking shades"], ["/car-parking-shade-gulberg-lahore", "Car parking shade in Gulberg Lahore"], ["/hospital-parking-shade", "Hospital parking shade"], ["/farmhouse-parking-shade", "Farmhouse parking shade"], ["/ev-charging-shade", "EV charging shade"], ["/school-bus-parking-shade", "School bus parking shade"], ["/plaza-parking-shade-lahore", "Plaza parking shade in Lahore"]],
    },
  },
  {
    path: "/cantilever-parking-shade",
    title: "Cantilever Car Parking Shade | No Front Columns | TSP Tensile",
    description:
      "Cantilever car parking shades with posts on one side only: clear entry and no front columns. Lahore, Islamabad, Rawalpindi. Call 0302 4001063.",
    priority: 0.8,
    page: {
      eyebrow: "Cantilever shades",
      h1: "Cantilever Car Parking Shade",
      lead: "In a cantilever shade the posts stand on one side and the roof reaches out over the cars. Nothing blocks the front, so cars drive in freely and doors open without hitting a column — which is why it is the most requested design for busy parking.",
      image: "/images/project_cantilever_parking.webp",
      sections: [
        { h2: "Cantilever parking shed: what to check before you order", items: ["Back foundation: the posts take the full load of the overhang, so foundation depth and size matter more than the fabric.","Overhang length: it is set by the number of cars and the clear width needed to open doors.","Slope and drainage: the roof must shed rain toward the back, with a clear route for water.","Wind and hail: a tensile parking shed needs correct tension and slope so gusts and hail do not damage the fabric.","Gate and wall clearance: check the gate swing and any boundary wall before fixing the post positions."] },
        { h2: "When to choose cantilever", items: [
          "Tight bays where front posts would get hit.",
          "Showrooms and offices where a clean look matters.",
          "Homes where the driveway must stay clear but there is no strong wall.",
        ] },
        { h2: "Cantilever or wall mounted: how to choose", paras: [
          "Use a cantilever when there is no strong wall for the posts or when the front must stay open for cars and doors. A wall mounted shade is the better choice when a solid wall can carry one side, because it needs fewer posts and footings. The survey checks the wall, the soil and the open side before we recommend one.",
        ] },
        { h2: "Engineering", paras: [
          "The posts carry a bending load, so they and their foundations are heavier than in a 4-pole shade. Our engineer sizes them for the reach, height and wind at your site.",
          CALL,
        ] },
        { h2: "What the survey checks for a cantilever shade", items: ["Ground and back foundation: the base must suit the soil at your site.", "Plot width and driveway: the cantilever arm needs clear space in front of the car.", "Fixing point and height: the low edge must clear your tallest car."] },
      ],
      faqs: [
        { q: "What is a cantilever parking shed?", a: "It is a parking shed with posts on one side and a roof that reaches out over the cars, so there is no column in front. It suits busy parking where cars must drive in and doors must open freely." },
        { q: "Cantilever shade aur 4 pole shade mein kya farq hai?", a: "Cantilever mein column sirf peeche ek taraf hote hain aur aage sab khula rehta hai. 4 pole mein chaaron konon par column hote hain." },
        { q: "Cantilever vs two-post: which one should I choose?", a: "A cantilever has posts on one side only, so the front stays open and doors clear any column; a two-post shade puts a post at each end of the bay. For one car plan about 3 m wide x 5.5 m deep, and for two cars about 5.5 to 6 m wide x 5.5 m deep. For rows of cars on both sides, see the double-side parking shade." },
        { q: "Cantilever parking shade ka size kya hota hai?", a: "Ek car ke liye taqreeban 3 m chaurai x 5.5 m gehrai aur do cars ke liye 5.5 se 6 m chaurai x 5.5 m gehrai rakhein. Columns peeche ek taraf hote hain, aur final size free site survey par tay hota hai." },
        { q: "How far can a cantilever shade reach?", a: "Our engineer confirms the reach after the free survey, because it depends on the design and the site." },
        { q: "Can a cantilever shade cover a van or a coaster?", a: "Yes, with a taller and wider bay. Tell us the tallest vehicle and we set the height and reach at the free survey." },
        { q: "Cantilever shade ka survey kaise hota hai?", a: "Survey free hota hai: engineer jagah naap kar foundation, height aur fixing point ka plan batata hai, phir likhit quotation di jati hai." },
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/double-side-parking-shade", "Double-side parking shade"], ["/arch-parking-shade", "Arch parking shade"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-porch-shade-lahore", "Car porch shade"], ["/high-vehicle-parking-shade", "Shade height for vans and buses"], ["/plaza-parking-shade-lahore", "Plaza parking shade in Lahore"]],
    },
  },
  {
    path: "/tensile-structure-lahore",
    title: "Tensile Structures in Lahore | Membrane Canopies | TSP Tensile",
    description:
      "Tensile structures in Lahore: entrance canopies, walkways, rooftop, school and mosque courtyard shades. Free site survey: 0302 4001063.",
    priority: 0.85,
    page: {
      city: "Lahore",
      eyebrow: "Tensile structures · Lahore",
      h1: "Tensile Structures in Lahore",
      lead: "Beyond car shades, tensile fabric can cover large spaces with very little steel: entrance canopies, walkways, school grounds, mosque courtyards, rooftops and event areas. We design and build these tensile structures across Lahore.",
      image: "/images/walkway_pergola.jpg",
      sections: [
        { h2: "What is a tensile structure (or tensile shed)?", paras: [
          "A tensile structure is a roof made of PVC coated fabric pulled tight over a steel frame, so the fabric carries the load by tension. A tensile shed or tensile shade is the smaller, everyday form of the same idea, used over car parking, porches and walkways.",
        ] },
        { h2: "Parts of a tensile structure", items: [
          "Membrane: the PVC coated fabric, welded at the seams and tensioned.",
          "Steel frame and masts: carry the fabric and the wind load.",
          "Cables and edge fittings: hold the fabric tight at its edges.",
          "Anchors and foundations: concrete footings sized for the height and exposure of the site.",
        ] },
        { h2: "Projects we take on", items: [
          "Entrance and drop-off canopies for plazas, hospitals and offices.",
          "Covered walkways between buildings.",
          "School assembly and play-area shades.",
          "Mosque courtyard (sahn) shades.",
          "Rooftop and terrace shades for restaurants.",
        ] },
        { h2: "Survey se installation tak ka process", items: [
          "Free site survey: engineer jagah, zameen, deewar aur columns ki jagah check karta hai.",
          "Measurements: lambai, chaurai, clear height aur hawa ka rukh napa jata hai.",
          "Written quotation: scope, fabric, steel frame, cables, anchors aur fixing ki tafseel likhi hui quotation mein di jati hai.",
          "Fabrication aur fixing: fabric aur steel frame tayar ho kar aap ki jagah par fix kiye jate hain.",
        ] },
        { h2: "Quotation ke liye kya bhejein", items: [
          "Jagah ki 2-3 photos, saamne aur side se.",
          "Kitna area cover karna hai, lambai aur chaurai.",
          "Neeche kitni clear height chahiye.",
          "Columns kahan lag sakte hain aur kahan nahi.",
          "Barish ka pani kis taraf nikalna hai. Islamabad ki site ho to tensile structures in Islamabad wala page dekhein.",
        ] },
        { h2: "How a tensile structure is designed", paras: [
          "The fabric only works in tension, so its shape (cone, saddle, arch or sail) is chosen so it stays tight in every direction. The steel frame and cables hold that shape and carry wind loads into the foundations.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "What is a tensile shed?", a: "A tensile shed is another name for a tensile shade: PVC coated fabric tensioned over a steel frame. It is lighter and quieter in rain than a sheet roof, and it suits car parking, porches and large courtyards in Lahore." },
        { q: "Is a tensile shade the same as a tensile structure?", a: "A tensile shade is the smaller, common form of a tensile structure. Larger tensile structures cover entrances, walkways, school grounds and event areas, and use the same tensioned fabric on a steel frame." },
        { q: "Is a tensile structure waterproof?", a: "PVC coated fabric with welded seams is waterproof, but only if the shape has a clear fall so water runs off and does not pool. We design the slope, tension and drainage together at the survey." },
        { q: "Bade ilaqe ke liye tensile structure behtar kyun hai?", a: "Kyun ke ye kam steel mein bari jagah dhak leta hai, roshni andar aane deta hai aur sheet roof jitna garam nahi hota." },
        { q: "Do you build mosque and school shades in Lahore?", a: "Yes, including courtyards, assembly areas and walkways." },
        { q: "Survey ke baad quotation mein kya likha hota hai?", a: "Scope, fabric ki kism aur colour, steel frame, cables, anchors aur fixing ki tafseel likhi hoti hai, taake aap har cheez samajh kar faisla kar sakein. Quotation survey ke baad hi banti hai." },
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/school-and-mosque-shades", "School & mosque shades"], ["/walkway-canopy", "Walkway canopies"], ["/sail-shade", "Sail & hyper shades"], ["/padel-court-shade", "Padel court shade"], ["/tensile-structure-islamabad", "Tensile structures in Islamabad"], ["/shade-installation-time", "Shade installation time"], ["/shop-front-awning", "Shop front awning"]],
    },
  },
  {
    path: "/tensile-structure-islamabad",
    title: "Tensile Structures in Islamabad | TSP Tensile",
    description:
      "Tensile structures in Islamabad and Rawalpindi: entrance canopies, walkways, school, mosque and rooftop shades, built for wind and hail.",
    priority: 0.85,
    page: {
      city: "Islamabad",
      eyebrow: "Tensile structures · Islamabad",
      h1: "Tensile Structures in Islamabad",
      lead: "Tensile structures cover entrances, walkways, courtyards and rooftops with a light fabric roof. In Islamabad the design must also handle gusty wind, hail and heavy rain, which shapes every decision from fabric tension to foundations.",
      image: "/images/luxury_walkway.webp",
      sections: [
        { h2: "What we build in Islamabad", items: [
          "Office and plaza entrance canopies in Blue Area and the sectors.",
          "School and university walkways and assembly shades.",
          "Mosque courtyard shades.",
          "Restaurant terrace and rooftop shades.",
        ] },
        { h2: "What is a tensile structure (or tensile shed) in Islamabad?", paras: [
          "A tensile structure is a roof of PVC coated fabric pulled tight over a steel frame. A tensile shed or tensile shade is the smaller everyday version used over car parking, porches and courtyards, and the same method scales up to entrances, walkways and event areas.",
        ] },
        { h2: "Hail, wind and rain: what we design for", items: [
          "A clear slope so rain and hail run off instead of pooling.",
          "Fabric tensioned tight, because loose fabric collects water and stones.",
          "Foundations and anchor bolts sized for the height and exposure of the site.",
          "Steel primed and painted against rust for the wet months.",
        ] },
        { h2: "Free survey and written quotation", items: [
          "Our Islamabad workshop is in G-12/4 near Suzuki Stop; the engineer visits and measures the site.",
          "We advise on shape, fabric and fixing points.",
          "You receive a written quotation before any work starts.",
        ] },
        { h2: "Designed for the weather", paras: [
          "Tight fabric, generous slopes and foundations sized for exposure. Our G-12/4 workshop makes surveys and installation quick across Islamabad and Rawalpindi.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "What is a tensile shed?", a: "A tensile shed is another name for a tensile shade: PVC coated fabric tensioned over a steel frame. It suits car parking, porches, courtyards and commercial entrances in Islamabad and Rawalpindi." },
        { q: "Can a tensile structure handle Islamabad hail?", a: "Yes, when the fabric is tight and has a clear slope, hail bounces and rolls off. Flat or loose fabric is what fails, so slope and tension are set at the design stage." },
        { q: "Islamabad mein tensile structure ke liye survey kaise hota hai?", a: "0302 4001063 par call ya WhatsApp karein. Engineer site par aa kar naap leta hai aur design batata hai." },
      ],
      links: [["/tensile-shade-islamabad", "Tensile shade in Islamabad"], ["/entrance-canopy", "Entrance canopies"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/tensile-shade-rawalpindi", "Tensile shade in Rawalpindi"]],
    },
  },
  {
    path: "/industrial-shed-lahore",
    title: "Industrial Shed in Lahore | Steel Sheds | TSP Tensile",
    description:
      "Industrial, warehouse and factory steel sheds in Lahore: Sundar, Quaid-e-Azam Industrial Estate, Kot Lakhpat, Raiwind Road. Call 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Lahore",
      eyebrow: "Steel sheds · Lahore",
      h1: "Industrial Shed in Lahore",
      lead: "Alongside tensile work we build steel body sheds for storage, workshops, factories and dairy farms around Lahore. The design starts with how the shed will be used: span, height, doors and roof type.",
      image: "/images/project_industrial_warehouse.jpg",
      sections: [
        { h2: "What decides the design", items: [
          "Clear span: how wide the floor must be without columns.",
          "Eave height for racking, forklifts or trucks.",
          "Doors and loading points.",
          "Roof: plain sheet for open storage, insulated panels where people work inside.",
          "Ventilation and gutters sized for monsoon rain.",
        ] },
        { h2: "Where we work", paras: [
          "Sundar and Quaid-e-Azam Industrial Estates, Kot Lakhpat, Raiwind Road, Ferozepur Road, Multan Road and farmhouses around Lahore.",
          CALL,
        ] },
        { h2: "How wide and how high should an industrial shed be?", paras: [
          "Clear span is the column-free width of the floor, and eave height is the clear height under the roof edge. Both come from what happens inside: pallet racking and forklifts need more eave height than a workshop bench line, and machines or production lines decide how far apart columns can stand.",
          "Tell us the tallest thing that must pass under the eave, such as a loaded forklift mast, a truck or a crane hook, and we size the frame from that, not from a standard catalogue size.",
        ], figs: [
          { src: "/images/project_industrial_warehouse.jpg", alt: "Steel truss and corrugated sheet roof over a warehouse loading area", caption: "Steel truss frame with a corrugated sheet roof over a warehouse loading area." },
        ] },
        { h2: "Plain sheet or insulated panel roof for Lahore summers?", paras: [
          "A plain steel sheet roof suits open storage, loading aprons and sheds where nobody works for long hours. An insulated panel has an insulating core between two steel skins, so less heat passes through than with a single sheet, which helps where people work under the roof in Lahore's summer.",
          "Insulated panels also give quieter rain than a single thin sheet. Plain sheet is lighter and simpler to fix. Our engineer will suggest one after seeing how the shed is used.",
        ] },
        { h2: "How an industrial shed job runs, step by step", items: [
          "Call or WhatsApp us and book a free site survey; our engineer visits and measures the plot.",
          "We prepare the layout, span, height, door positions and roof type, and send a written quotation.",
          "Steel is fabricated in our Lahore workshop on Ferozepur Road.",
          "The team installs the frame, fixes the roof and cladding, and sets gutters and downpipes.",
          "We check drainage and doors with you before handover.",
        ], paras: [
          "The time needed depends on the shed size, foundations and site access, so the timeline is confirmed in writing after the survey.",
        ], figs: [
          { src: "/images/project_factory_canopy.jpg", alt: "Curved canopy fixed to the side of a factory shed with a sheet roof", caption: "A curved canopy added at the side of a factory shed with a sheet roof." },
        ] },
        { h2: "Can an existing shed be extended?", paras: [
          "Usually yes. We check the existing frame, column spacing and foundations first, then plan an extra bay or a side extension that ties into the old frame. If the old foundations cannot carry the added load, we say so at the survey and plan separate footings.",
        ] },
        { h2: "What to have ready before the site survey", items: [
          "Plot size and the exact footprint you want covered, with any boundary walls, drains or overhead lines marked.",
          "What goes inside: racking height, machines, vehicles or animals. This sets the clear span and eave height.",
          "How goods move: forklift, loader or truck access decides door width, door height and where columns can stand.",
          "Side walls: fully closed, half walls with open tops for air, or open sides for loading and dairy use.",
          "Where rainwater should go: in Lahore's monsoon a large roof sheds a lot of water, so gutters and downpipes need a planned outlet, not a neighbour's plot.",
          "Any future extension, so the end frame and foundations can be planned to add bays later.",
        ] },
        { h2: "Steel shed or fabric shade?", paras: [
          "A steel body shed suits closed storage, workshops and anything that needs walls and locks. Where you only need cover from sun and rain over open space, such as vehicle parking or a loading apron, a tensile PVC fabric shade is lighter and needs fewer columns. Many factories use both: a steel shed for the building and a fabric shade for the parking and gate area.",
          "Our engineer can advise on both during the free site survey.",
        ] },
      ],
      faqs: [
        { q: "Industrial shed banwane se pehle kya tayar rakhna chahiye?", a: "Plot ka naap, andar kya rakhna hai (racking, machines, gaariyan ya janwar), darwazon ka size aur barish ke paani ka nikas. Ye maloomat hon to free site survey ke baad design aur likhit quotation jaldi tayar ho jati hai." },
        { q: "Industrial shed ki qeemat kis cheez par depend karti hai?", a: "Span, height, roof ki qisam, darwazon aur foundation par. Survey ke baad likhit quotation di jati hai." },
        { q: "Can an existing shed be extended?", a: "Usually yes, after our engineer checks the existing frame and foundations." },
        { q: "Plain sheet aur insulated panel roof mein kya farq hai?", a: "Plain sheet halka aur sasta-saada hota hai, khuli storage ke liye theek hai. Insulated panel mein do sheet ke beech insulation hoti hai, is liye garmi kam andar aati hai aur jahan log kaam karte hain wahan behtar hai." },
        { q: "How long does it take to build an industrial shed?", a: "We confirm the timeline in writing with the quotation after the free site survey, because it depends on the shed size, the foundations and site access." },
        { q: "Which areas of Lahore do you build industrial sheds in?", a: "Sundar and Quaid-e-Azam Industrial Estates, Kot Lakhpat, Raiwind Road, Ferozepur Road, Multan Road and farmhouses around Lahore. Call 0302 4001063 (open 24 hours)." },
      ],
      links: [["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/motorcycle-parking-shade", "Motorcycle parking shade"], ["/factory-parking-shade", "Factory parking shade"], ["/monsoon-waterproof-shade", "Monsoon waterproof shades"], ["/farmhouse-parking-shade", "Farmhouse parking shade"], ["/about", "About TSP Tensile"], ["/contact", "Book a free site survey"], ["/loading-bay-canopy", "Loading bay canopy"]],
    },
  },
  {
    path: "/sail-shade",
    title: "Sail Shade & Hyper Shade | TSP Tensile",
    description:
      "Sail and hyper shades for cafés, rooftops, lawns and modern homes in Lahore and Islamabad: twisted tensile fabric sails on steel posts. 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Sail & hyper shades",
      h1: "Sail Shade & Hyper Shade",
      lead: "Sail shades are triangular or four-cornered fabric sails stretched between posts or walls, with corners set at different heights so the fabric twists into a strong, modern shape (a ‘hyper’ or hyperbolic paraboloid). They are popular for café seating, rooftops, lawns and modern houses.",
      image: "/images/hero_luxury.webp",
      sections: [
        { h2: "Where sails work best", items: [
          "Café and restaurant outdoor seating.",
          "Rooftop terraces.",
          "Lawns, play areas and pool decks.",
          "Modern house fronts and porches.",
        ] },
        { h2: "Getting sails right", paras: [
          "The twist is what makes a sail strong and lets rain run off, so corner heights are planned, not guessed. Posts and wall fixings must take real tension, and our engineer checks them on site.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Hyper shade kya hota hai?", a: "Ye aisa fabric sail hai jis ke kone alag alag unchai par hote hain, is liye fabric mur kar mazboot shape leta hai aur barish ka paani beh jata hai." },
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/umbrella-shade", "Umbrella shades"], ["/swimming-pool-shade", "Swimming pool shades"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
  },
  {
    path: "/swimming-pool-shade",
    title: "Swimming Pool Shade | TSP Tensile",
    description:
      "Swimming pool shades and canopies for homes, clubs, hotels and schools in Lahore and Islamabad: UV protection, privacy, rust-protected frames.",
    priority: 0.7,
    page: {
      eyebrow: "Pool shades",
      h1: "Swimming Pool Shade",
      lead: "A pool shade keeps swimmers out of harsh UV, keeps the water cooler and can add privacy. Around pools the air is humid and full of chlorine, so the frame and fixings need more corrosion protection than a normal car shade.",
      image: "/images/pool_shade.jpg",
      sections: [
        { h2: "Design points", items: [
          "Full cover or partial cover over the shallow end and seating.",
          "Corrosion-protected steel and fittings near chlorinated water.",
          "Light-coloured fabric for a soft, cool light.",
          "Side panels for privacy where needed.",
        ] },
        { h2: "Free survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Pool ke upar kaun sa fabric behtar hai?", a: "Halke rang ka coated PVC ya PVDF fabric, aur frame par achi zang-rok coating." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade in Lahore"], ["/shade-fabric-colours", "Shade fabric colours"], ["/padel-court-shade", "Padel court shade"]],
    },
  },
  {
    path: "/school-and-mosque-shades",
    title: "School & Mosque Shades | TSP Tensile",
    description:
      "Tensile shades for school assembly areas, playgrounds, walkways and mosque courtyards in Lahore, Islamabad and Rawalpindi. Call 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Schools · Mosques",
      h1: "School & Mosque Shades",
      lead: "Children in a summer assembly and worshippers in a Jummah courtyard need the same thing: a large, cool, dry area with as few columns as possible. Tensile fabric shades cover big spaces with little steel and let soft daylight through.",
      image: "/images/commercial.webp",
      sections: [
        { h2: "For schools", items: [
          "Assembly-area and playground shades.",
          "Covered walkways between blocks and to the gate.",
          "Drop-off canopies for parents’ cars and vans.",
          "Safety first: rounded edges, protected posts and secure fixings.",
        ] },
        { h2: "For mosques", items: [
          "Courtyard (sahn) shades for Jummah, Eid and Taraweeh.",
          "Ablution (wuzu) area and entrance canopies.",
          "Wide spans so the prayer rows stay clear of columns.",
        ] },
        { h2: "Free survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Masjid ke sahn ke liye shade kaise design hota hai?", a: "Koshish hoti hai ke safon ke beech column na aayen, is liye wide span design kiya jata hai aur barish ke paani ka nikaas pehle se plan hota hai." },
        { q: "Are your school shades safe for children?", a: "We design with rounded edges, protected posts and secure fixings, and keep the structure clear of play equipment." },
      ],
      links: [["/walkway-canopy", "Walkway canopies"], ["/entrance-canopy", "Entrance canopies"], ["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/motorcycle-parking-shade", "Motorcycle parking shade"], ["/cricket-nets-shade", "Cricket nets shade"], ["/school-bus-parking-shade", "School bus parking shade"]],
    },
  },
  {
    path: "/car-parking-shade-dha-lahore",
    title: "Car Parking Shade in DHA Lahore | Porch Shades | TSP Tensile",
    description:
      "Car parking and porch shades for DHA Lahore homes: cantilever, wall mounted and double-car designs that suit wide driveways and modern elevations. 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Lahore",
      eyebrow: "Car parking shades · DHA Lahore",
      h1: "Car Parking Shade in DHA Lahore",
      lead: "DHA Lahore houses usually have wide driveways, clean modern fronts and owners who care how the porch looks from the street. A car parking shade here has to keep two or three cars cool and dry and still sit neatly with the elevation. We survey, design and install porch and parking shades across the DHA phases from our Ferozepur Road workshop.",
      image: "/images/project_dha_street_villas.jpg",
      sections: [
        { h2: "Designs that suit DHA houses", items: [
          "Cantilever shade: posts stay on one side, so a wide driveway stays open and the front looks clean.",
          "Wall mounted shade: fixed to the boundary or side wall when you want no posts at all.",
          "Two- and three-car spans: one fabric roof over the whole driveway instead of separate small covers.",
          "Arch or sail shapes for kanal houses where the shade is part of the front design.",
        ] },
        { h2: "Check the porch rules first", paras: [
          "DHA has its own building and elevation rules, and they can cover the height, projection and position of a porch shade. We recommend checking with your phase office or architect before work starts. We share the drawing and dimensions you need for that, and design the shade to stay inside your own boundary.",
        ] },
        { h2: "Colour and finish", paras: [
          "Most DHA fronts are white, grey or off-white with dark window frames. We match the fabric and frame paint to the house, and light fabric colours keep the cars coolest in Lahore’s summer.",
        ] },
        { h2: "Free survey in DHA", paras: [CALL] },
      ],
      faqs: [
        { q: "DHA Lahore mein porch shade lagane ke liye permission chahiye?", a: "DHA ke apne building rules hain jo shade ki height aur projection par lag sakte hain. Kaam shuru karne se pehle phase office ya architect se confirm kar lein; hum drawing aur measurements de dete hain." },
        { q: "Which shade looks best on a wide DHA driveway?", a: "A cantilever shade, because the posts stay on one side and the whole driveway stays open for cars and doors." },
        { q: "Kya aap DHA ke tamam phases mein kaam karte hain?", a: "Ji haan, Lahore ke DHA phases mein free site survey ke liye 0302 4001063 par call ya WhatsApp karein." },
      ],
      links: [["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/car-parking-shade-bahria-town-lahore", "Car parking shade in Bahria Town Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-shade-society-approval", "Society approval for car shades"]],
    },
  },
  {
    path: "/car-parking-shade-bahria-town-lahore",
    title: "Car Parking Shade in Bahria Town Lahore | TSP Tensile",
    description:
      "Car porch and parking shades for Bahria Town Lahore villas and homes: wall mounted, cantilever and gate shades in waterproof PVC fabric. Call 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Lahore",
      eyebrow: "Car parking shades · Bahria Town Lahore",
      h1: "Car Parking Shade in Bahria Town Lahore",
      lead: "Bahria Town Lahore mixes 5 and 10 marla homes with larger villas, and each needs a different kind of car shade. A small home needs cover without blocking a short driveway; a villa needs a shade that suits its front. We plan both, using waterproof PVC tensile fabric and steel frames made in our own Lahore workshop.",
      image: "/images/luxury_car_parking.webp",
      sections: [
        { h2: "Homes vs villas", items: [
          "5 marla homes: a wall mounted shade keeps the short driveway free of posts.",
          "10 marla homes: wall mounted or cantilever, wide enough for two cars side by side.",
          "Villas: cantilever, arch or sail designs sized to the elevation, often with a matching gate shade.",
          "Ready-built houses: we work around the existing gate, lights and planters.",
        ] },
        { h2: "Society approvals", paras: [
          "Bahria Town has its own rules on what can be built in front of a house. Please confirm with the society office before installation. We provide a simple drawing with the shade size and height, and keep the structure inside your plot line.",
        ] },
        { h2: "Built for Lahore weather", paras: [
          "The fabric is heat proof and waterproof, and we give every shade enough slope to shed monsoon rain into your own drain, not onto the street or the neighbour’s wall.",
        ] },
        { h2: "Book a survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Bahria Town Lahore mein 5 marla ghar ke liye kaun sa shade theek hai?", a: "Wall mounted shade, kyun ke chhote driveway mein column nahi aata aur gaari aaram se andar aa jati hai." },
        { q: "Do I need Bahria Town approval for a porch shade?", a: "The society can have rules on structures in front of a house, so check with the society office first. We give you the drawing and size details." },
        { q: "Kya Bahria Town mein free site survey hota hai?", a: "Ji, free site survey hota hai. Waqt ke liye 0302 4001063 par call ya WhatsApp karein; hum 24 ghante open hain." },
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/car-parking-shade-dha-lahore", "Car parking shade in DHA Lahore"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-shade-society-approval", "Society approval for car shades"]],
    },
  },
  {
    path: "/car-parking-shade-johar-town",
    title: "Car Parking Shade in Johar Town Lahore | TSP Tensile",
    description:
      "Car parking shades for 5 to 10 marla houses in Johar Town, Lahore: wall mounted and slim cantilever designs for short driveways. Call 0302 4001063.",
    priority: 0.75,
    page: {
      city: "Lahore",
      eyebrow: "Car parking shades · Johar Town",
      h1: "Car Parking Shade in Johar Town, Lahore",
      lead: "Most Johar Town houses are 5 to 10 marla, with short driveways that open straight onto busy, narrow streets. There is rarely room for posts, and the shade must not hang over the road. That is why we mostly build wall mounted and slim cantilever shades here, sized so one or two cars are fully covered.",
      image: "/images/project_residence_porch.jpg",
      sections: [
        { h2: "Why wall mounted works here", paras: [
          "A wall mounted shade is fixed to the side or front wall with brackets and tension rods, so the driveway floor stays completely clear. You can park, open doors and move a motorcycle past without hitting a column.",
          "Before we fix anything, our engineer checks the wall. If it is too thin or weak, we suggest a slim post on one side instead.",
        ] },
        { h2: "Planning for narrow streets", items: [
          "The shade stays inside your boundary and does not project over the road.",
          "Rain water drains into your own drain, not onto the street or a neighbour.",
          "Installation is planned to keep the street and your gate usable while we work.",
        ] },
        { h2: "Also used for", items: [
          "Rooftop sitting areas on Johar Town houses.",
          "Shop and clinic fronts on the main roads.",
          "Small office and tuition centre parking.",
        ] },
        { h2: "Measuring a short driveway", paras: [
          "Start with the clear width between the side wall and the gate pillar, and the length from the gate to the house. One car needs about 3 m of width and 5 to 5.5 m of depth. Two cars side by side need about 5.5 to 6 m. If the driveway is shorter than the car, a shade can cover the car partly and extend over the porch; our engineer shows the options on site.",
        ] },
        { h2: "Checking the wall and the gate swing", paras: [
          "The wall that will carry a wall mounted shade must be solid brick or RCC. We check the brickwork, the wall height and any shared wall with a neighbour, because a shared wall needs agreement before anything is fixed to it. The gate swing is also marked, so the frame never blocks the gate.",
        ] },
        { h2: "Corner houses and houses with two gates", paras: [
          "On a corner plot the car may enter from two sides and the wall may be shorter on one. Our corner plot car shade page explains how the posts are positioned for two gates and turning space.",
        ] },
        { h2: "Rain run-off and the neighbour", paras: [
          "The fabric is sloped to your own side so water lands in your own drain, not on the street or the next house. Where the fall would reach the street, a gutter or drip edge is added.",
        ] },
        { h2: "Fabric and colour for a small house", paras: [
          "Light colours such as white, beige and light grey reflect the most sun and keep the car and the porch cooler. International grade PVC coated fabric is waterproof, heat proof and UV-protected, so the shade covers the car in monsoon rain as well as in summer sun. Our structural warranty runs up to 15 years, with the terms written in the quotation.",
        ] },
        { h2: "Free survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Kya meri deewar wall mounted shade ka wazan utha sakti hai?", a: "Zyada tar pakki deewarein utha leti hain, lekin hum survey mein deewar check karte hain. Agar deewar kamzor ho to ek taraf patla column laga dete hain." },
        { q: "Will the shade hang over the street?", a: "No. We design it to stay inside your boundary, which also keeps you clear of complaints from neighbours." },
        { q: "Johar Town ke kis hissay mein aap kaam karte hain?", a: "Johar Town ke tamam blocks mein. Survey ke liye 0302 4001063 par call ya WhatsApp karein." },
        { q: "Johar Town mein chhoti driveway par shade kaise lagta hai?", a: "Agar deewar mazboot ho to wall mounted shade lagta hai jo driveway ka farsh khali rakhta hai. Naap aur deewar free survey par check hote hain. Call ya WhatsApp: 0302 4001063." },
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/corner-plot-car-shade", "Corner plot car shade"], ["/gate-entrance-shade", "Gate entrance shade"], ["/car-shade-society-approval", "Car shade and society approval"]],
    },
  },
  {
    path: "/car-parking-shade-gulberg-lahore",
    title: "Car Parking Shade in Gulberg Lahore | Offices | TSP Tensile",
    description:
      "Parking shades for offices, plazas and restaurants in Gulberg, Lahore: double-side and cantilever designs that keep bays and driveways clear. Call 0302 4001063.",
    priority: 0.75,
    page: {
      city: "Lahore",
      eyebrow: "Commercial parking shades · Gulberg",
      h1: "Car Parking Shade in Gulberg, Lahore",
      lead: "Gulberg is offices, plazas, banks and restaurants, and their parking is used by staff and customers all day. A commercial parking shade here has to cover rows of cars, leave the driving lane free and look tidy from Main Boulevard or MM Alam Road. We design double-side and cantilever shades for exactly that.",
      image: "/images/commercial.webp",
      sections: [
        { h2: "Designs for commercial parking", items: [
          "Double-side parking shade: one row of posts in the middle, cars park on both sides.",
          "Cantilever shade: posts along the back wall, so the front of every bay is open.",
          "Modular bays: start with a few bays and extend the same design later.",
          "Front-of-house canopies for restaurant and showroom entrances.",
        ] },
        { h2: "Working on busy sites", paras: [
          "Most Gulberg sites stay open while we work. We plan the installation in sections, so only part of the parking is closed at a time, and can schedule work for early hours or off days. Steel is made in our Ferozepur Road workshop, so time on site is short.",
        ] },
        { h2: "Looks and branding", paras: [
          "Fabric colour and frame paint can follow your building or brand colours. White and light shades keep the cars coolest; darker colours show less dust on a busy road.",
        ] },
        { h2: "Staff, customer and valet bays", paras: [
          "A Gulberg office or restaurant usually has three kinds of parking: staff who arrive early and stay all day, customers who come and go, and sometimes a valet lane. A shade should respect all three. Staff bays suit long double-side or cantilever rows, customer bays need wider spaces and a clear path to the entrance, and a valet or drop-off lane needs more clear height and a canopy that reaches the door. We mark these zones at the survey and plan the posts around them.",
        ] },
        { h2: "Showroom and restaurant forecourts", paras: [
          "Forecourts are seen from the road, so the shade is part of the building. A showroom wants clear sight lines to the cars, and a restaurant wants a welcoming entrance under the same roof as the parking. Our showroom car shade and rooftop restaurant pages show how we plan these layouts. Fabric colour and frame paint can follow your brand colours.",
        ] },
        { h2: "Night lighting under the shade", paras: [
          "Parking that is used in the evening needs light. Fixtures can be fixed to the frame under the fabric, with the cable running inside the posts or along the beam, so the shade glows softly without glare in drivers’ eyes. A licensed electrician makes the supply connection; we build the steel and fabric.",
        ] },
        { h2: "Drainage on a busy forecourt", paras: [
          "Rain water from a large roof has to go somewhere. We plan where each roof edge drains, so water does not fall on the footpath or across the customer walkway, and so that bays do not flood in heavy monsoon rain.",
        ] },
        { h2: "Choosing fabric for a commercial frontage", paras: [
          "Light colours such as white, beige and light grey reflect the most sun and keep the cars underneath cooler, while a PVDF top coat helps them stay cleaner on a dusty main road. International grade PVC coated fabric is waterproof, heat proof and UV-protected, and our structural warranty runs up to 15 years with the terms written in the quotation.",
        ] },
        { h2: "Get a quotation", paras: [CALL] },
      ],
      faqs: [
        { q: "Office parking ke liye kaun sa shade behtar hai?", a: "Agar gaariyan dono taraf park hoti hain to double-side parking shade, aur agar ek hi row hai to cantilever shade. Dono mein driving lane khali rehti hai." },
        { q: "Can you install while our office or restaurant stays open?", a: "Yes. We work in sections and can plan installation for early hours or your off day." },
        { q: "Gulberg mein shade lagane ke liye kya tayar rakhein?", a: "Parking ka naap, gaariyon ki tadaad, entrance ki jagah aur building ka rang. Kuch photos WhatsApp par bhej dein, phir free survey par engineer baqi cheezein check kar leta hai. Call: 0302 4001063." },
      ],
      links: [["/double-side-parking-shade", "Double-side parking shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/showroom-car-shade", "Showroom car shade"], ["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade"], ["/illuminated-tensile-shade", "Illuminated tensile shade"], ["/plaza-parking-shade-lahore", "Plaza parking shade in Lahore"]],
    },
  },
  {
    path: "/car-parking-shade-dha-islamabad",
    title: "Car Parking Shade in DHA Islamabad | TSP Tensile",
    description:
      "Car parking and porch shades for DHA Islamabad homes, built for Margalla wind, spring hail and heavy rain. Society rules checked first. Call 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Islamabad",
      eyebrow: "Car parking shades · DHA Islamabad",
      h1: "Car Parking Shade in DHA Islamabad",
      lead: "DHA Islamabad sits on open, rolling ground along GT Road, so many plots catch more wind than houses in the older sectors. A porch or parking shade here needs proper tension, a firm foundation and enough slope for hail and monsoon rain. We survey and install across the DHA Islamabad phases from our G-12/4 workshop.",
      image: "/images/project_villa_driveway.jpg",
      sections: [
        { h2: "What matters on a DHA Islamabad plot", items: [
          "Wind exposure: corner and open plots need heavier footings and tighter fabric.",
          "Hail: a clear slope so hailstones bounce and slide off instead of sitting on the fabric.",
          "Drainage: rain should fall into your own lawn or drain, never onto the street or the neighbour’s wall.",
          "Look: light grey, off-white and beige suit most DHA elevations and stay coolest.",
        ] },
        { h2: "Designs that work well here", items: [
          "Cantilever shade for two or three cars with a clear front.",
          "Wall mounted shade where the boundary or house wall is solid RCC or brick.",
          "Arch or sail shape for a modern front elevation.",
        ] },
        { h2: "Society rules", paras: [
          "DHA has its own rules on height, projection and colour for structures inside the plot. We go through these with you before fabrication so nothing has to be changed later.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "DHA Islamabad mein shade lagwane ke liye kya ijazat chahiye?", a: "Plot ke andar halka porch shade aam tor par allowed hota hai, lekin DHA ke height aur projection ke rules hain. Kaam shuru karne se pehle hum ye aap ke saath check karte hain." },
        { q: "Will the shade handle the wind on an open DHA plot?", a: "Yes, when footings are sized for the exposure and the fabric is properly tensioned. Our engineer checks this on site before design." },
        { q: "How quickly can you survey in DHA Islamabad?", a: "Our workshop is in G-12/4, so surveys in DHA Islamabad are usually quick to arrange. Call or WhatsApp 0302 4001063." },
      ],
      links: [["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"], ["/car-parking-shade-bahria-town-islamabad", "Bahria Town Islamabad"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-shade-society-approval", "Society approval for car shades"]],
    },
  },
  {
    path: "/car-parking-shade-bahria-town-islamabad",
    title: "Car Parking Shade Bahria Town Islamabad & Rawalpindi | TSP",
    description:
      "Car parking and porch shades for all Bahria Town Islamabad and Rawalpindi phases: wall mounted, cantilever and double-car designs. Call 0302 4001063.",
    priority: 0.8,
    page: {
      city: "Rawalpindi",
      eyebrow: "Car parking shades · Bahria Town",
      h1: "Car Parking Shade in Bahria Town Islamabad & Rawalpindi",
      lead: "Bahria Town spreads across the Islamabad–Rawalpindi border, from the flat early phases to the hilly newer ones. House sizes, driveway widths and wind change a lot from phase to phase, so we design every porch and parking shade for its own plot rather than using one standard size.",
      image: "/images/project_dha_street_villas.jpg",
      sections: [
        { h2: "Phase by phase", items: [
          "Older, flatter phases: compact driveways where a wall mounted shade keeps the space clear.",
          "Hilly and open phases: stronger wind, so footings and fabric tension are increased.",
          "Overseas and villa blocks: wider fronts that suit cantilever, arch or sail designs.",
          "Commercial areas: double-side parking shades for shops and offices.",
        ] },
        { h2: "Fabric and frame", paras: [
          "International grade PVC coated fabric: waterproof, heat proof and UV-protected. Frames are made at our G-12/4 workshop and primed and painted against rust before installation.",
        ] },
        { h2: "Bahria Town rules", paras: [
          "Bahria Town has rules on structures inside the plot. Share your plot details and we will help you check height and projection limits before work starts.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Kya aap Bahria Town ke har phase mein kaam karte hain?", a: "Ji haan, Bahria Town Islamabad aur Rawalpindi ke tamam phases mein. Har plot ka alag survey hota hai kyun ke hawa aur jagah phase ke hisaab se badalti hai." },
        { q: "Which design suits a Bahria Town villa?", a: "Usually a cantilever, arch or sail shade that covers two or three cars and matches the elevation. The engineer recommends one after the survey." },
        { q: "Kya Bahria Town mein free site survey hota hai?", a: "Ji, free site survey hota hai. Waqt ke liye 0302 4001063 par call ya WhatsApp karein; hum 24 ghante open hain." },
      ],
      links: [["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/car-parking-shade-dha-islamabad", "DHA Islamabad"], ["/double-side-parking-shade", "Double-side parking shade"], ["/car-shade-society-approval", "Society approval for car shades"]],
    },
  },
  {
    path: "/car-parking-shade-g-sectors-islamabad",
    title: "Car Parking Shade in G-11, G-13, G-10 Islamabad | TSP Tensile",
    description:
      "Car porch and parking shades for houses in Islamabad’s G sectors (G-9 to G-15), close to our G-12/4 workshop. Quick survey, waterproof PVC fabric. 0302 4001063.",
    priority: 0.75,
    page: {
      city: "Islamabad",
      eyebrow: "Car parking shades · G sectors",
      h1: "Car Parking Shade in Islamabad’s G Sectors",
      lead: "Our Islamabad workshop is in G-12/4, so the G sectors — G-9, G-10, G-11, G-13, G-14 and G-15 — are right next door. Houses here often have compact driveways and a car parked close to the gate, which makes wall mounted and slim cantilever shades the most common choice.",
      image: "/images/project_residential_gate.jpg",
      sections: [
        { h2: "Typical G-sector porches", items: [
          "Compact driveways: wall mounted shade with no posts in the way.",
          "One car plus a motorbike: a slightly deeper shade that covers both.",
          "Corner houses: a cantilever along the side wall to keep the gate clear.",
        ] },
        { h2: "Why being nearby helps", paras: [
          "Short travel means quick surveys, faster fitting and easy follow-up visits for questions about your new shade later on.",
        ] },
        { h2: "Book a survey", paras: [CALL] },
      ],
      faqs: [
        { q: "G-13 mein survey kitni jaldi ho sakta hai?", a: "Hamari workshop G-12/4 mein hai, is liye G sectors mein survey aam tor par jaldi ho jata hai. 0302 4001063 par call ya WhatsApp karein." },
        { q: "Can a shade cover my car and motorbike together?", a: "Yes. We size the shade to the space you actually use, including a bike or a second car." },
      ],
      links: [["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/wall-mounted-shade-lahore", "Wall mounted shades"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"]],
    },
  },
  {
    path: "/umbrella-shade",
    title: "Tensile Umbrella Shade | Cafés, Lawns & Rooftops | TSP Tensile",
    description:
      "Tensile umbrella shades on one central post for cafés, lawns, rooftops, schools and kiosks in Lahore and Islamabad. Waterproof PVC fabric. 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Umbrella shades",
      h1: "Tensile Umbrella Shade",
      lead: "An umbrella shade is a fabric canopy held up by one central post, like a large, permanent umbrella. With nothing at the edges, people can sit and walk freely underneath, which is why umbrellas are popular for café seating, lawns, rooftops, school grounds and small kiosks.",
      image: "/images/hero_luxury.webp",
      sections: [
        { h2: "Where umbrella shades work", items: [
          "Café and restaurant outdoor seating.",
          "Lawns, farmhouses and poolside areas.",
          "Rooftop terraces.",
          "School grounds and waiting areas.",
          "Kiosks, gate cabins and small stalls.",
        ] },
        { h2: "Shapes and layouts", paras: [
          "Square, hexagonal and round tops are possible, and several umbrellas can be set in a row or cluster to cover a larger area while keeping a light, open look.",
        ] },
        { h2: "Engineering", paras: [
          "Because one post carries the whole canopy, the base and footing are sized for wind. On rooftops we check the slab and the fixing method before anything is made.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Umbrella shade aur sail shade mein kya farq hai?", a: "Umbrella shade ek beech wale column par khara hota hai aur kinare khule rehte hain. Sail shade kai posts ya deewaron se khincha hota hai aur us ki shape murri hui hoti hai." },
        { q: "Can umbrella shades be installed on a rooftop?", a: "Often yes, after our engineer checks the slab and the fixing method." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/pyramid-and-dome-shades", "Pyramid & dome shades"], ["/swimming-pool-shade", "Swimming pool shades"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/rooftop-gazebo-shade", "Rooftop gazebo shade"]],
    },
  },
  {
    path: "/pyramid-and-dome-shades",
    title: "Pyramid & Dome Tensile Shades | Gates & Kiosks | TSP Tensile",
    description:
      "Pyramid and dome tensile shades for gate entries, guard cabins, kiosks, seating spots and small courtyards in Lahore and Islamabad. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Pyramid & dome shades",
      h1: "Pyramid & Dome Tensile Shades",
      lead: "Some spaces are too small for a full parking shade but still need cover: a gate entry, a guard cabin, a ticket kiosk or a seating spot in a garden. A pyramid shade rises to a single peak, while a dome shade curves gently over ribbed arches. Both give a neat, finished look on a small footprint and shed rain in every direction.",
      image: "/images/project_residential_gate.jpg",
      sections: [
        { h2: "Pyramid or dome: which suits you?", items: [
          "Pyramid: a sharp, symmetrical peak that reads well from the road — good for gate entries and kiosks.",
          "Dome: softer, rounded lines that sit nicely in lawns, courtyards and play areas.",
          "Both can be square, hexagonal or round in plan, depending on the space.",
        ] },
        { h2: "Common places we cover", items: [
          "Main gates and guard cabins of houses, societies and factories.",
          "Ticket counters, food kiosks and small stalls.",
          "Seating spots in lawns, farmhouses and parks.",
          "Courtyard centres and fountain areas.",
        ] },
        { h2: "Why the shape helps", paras: [
          "A raised centre means water never sits on the fabric, and the steep slope keeps dust from settling for long. The fabric is pulled tight between the ribs or edge cables, so it stays quiet in wind instead of flapping.",
          "Because the shades are small, they are often mounted on four posts or on a single frame bolted to an existing slab or wall. Our engineer checks the base before anything is fabricated.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Pyramid shade aur dome shade mein kya farq hai?", a: "Pyramid shade ki chhat beech mein ek nok par milti hai, jab ke dome shade gol aur narm curve wali hoti hai. Dono mein barish ka paani har taraf beh jata hai." },
        { q: "Can a pyramid shade be fitted over an existing gate cabin?", a: "Often yes. Our engineer checks the cabin walls or slab during the free survey and suggests posts or a frame fixing to suit." },
      ],
      links: [["/umbrella-shade", "Umbrella shades"], ["/sail-shade", "Sail & hyper shades"], ["/entrance-canopy", "Entrance canopies"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
  },
  {
    path: "/arch-parking-shade",
    title: "Arch Car Parking Shade | Curved Tensile Shades | TSP Tensile",
    description:
      "Arch car parking shades with curved steel frames and tensioned PVC fabric for modern homes, offices and plazas in Lahore, Islamabad and Rawalpindi.",
    priority: 0.75,
    page: {
      eyebrow: "Arch parking shades",
      h1: "Arch Car Parking Shade",
      lead: "An arch is one of the most popular car parking shed designs for modern homes: it uses curved steel members so the fabric rises in a smooth bow over the cars instead of sitting flat or peaked. The curve suits modern house elevations, glass-fronted offices and plazas, and it gives the fabric a natural shape for tension and rain run-off. It can be built as a single bay, a long row or a double-side layout.",
      image: "/images/luxury_car_parking.webp",
      sections: [
        { h2: "Why people choose an arch", items: [
          "A soft, modern line that matches curved balconies, glass and cladding.",
          "Better headroom in the middle of the bay for SUVs and vans.",
          "Rain runs to the sides along the curve, so water does not pond.",
          "Looks tidy in a long row, where flat roofs can look heavy.",
        ] },
        { h2: "Layouts", paras: [
          "Arches can stand on posts at both ends, reach out from one side like a cantilever, or run back to back over two rows of cars. On homes they are often fixed to a boundary wall at one end after our engineer checks the wall.",
        ] },
        { h2: "Making the curve right", paras: [
          "The steel is bent to a planned radius in our workshop so every arch in a row matches. The fabric panels are cut to that curve and tensioned on site, which keeps the surface smooth and free of wrinkles that would hold dust or water.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Arch parking shade kin jagahon par lagta hai?", a: "Arch parking shade ghar, society, plaza ya showroom ke parking area mein lagta hai jahan gaari ke upar roof aur entry ki jagah chahiye. Exact design survey par tay hota hai, is liye yahan koi size ya price nahi likhi." },
        { q: "Arch shade flat shade se behtar kyun hai?", a: "Arch mein fabric ka curve paani ko kinaron par bhej deta hai, beech mein unchai zyada milti hai aur modern ghar ke saath dekhne mein bhi acha lagta hai." },
        { q: "Does an arch design suit a single car porch?", a: "Yes, a single bay can use a small arch, and it looks good on modern elevations. For two cars side by side see the two car parking shade; the survey fixes the span and posts." },
        { q: "Can an arch shade cover two rows of cars?", a: "Yes. Arches can be set back to back for double-side parking; the layout is fixed after the site survey." },
      ],
      links: [["/cantilever-parking-shade", "Cantilever parking shade"], ["/double-side-parking-shade", "Double-side parking shade"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/two-car-parking-shade", "Two car parking shade"], ["/car-parking-shades", "car parking shade"]],
    },
  },
  {
    path: "/walkway-canopy",
    title: "Walkway Canopy & Covered Walkways | TSP Tensile",
    description:
      "Covered walkway canopies for schools, hospitals, offices and housing societies in Lahore, Islamabad and Rawalpindi. Waterproof PVC fabric. 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Walkway canopies",
      h1: "Walkway Canopy & Covered Walkways",
      lead: "A covered walkway keeps people dry and out of the sun on the short walks they make every day: gate to classroom, car park to hospital ward, office block to canteen. A tensile walkway canopy does this with slim steel posts and a tensioned fabric roof, so the path stays bright and open rather than dark like a tin-roofed corridor.",
      image: "/images/walkway.webp",
      sections: [
        { h2: "Where covered walkways help most", items: [
          "Schools and colleges: gate to blocks, and between buildings.",
          "Hospitals and clinics: drop-off to entrance, and between wards.",
          "Offices and factories: car park to reception or canteen.",
          "Housing societies, clubs and mosques: gate to main hall.",
        ] },
        { h2: "Design points", items: [
          "Posts on one side or both sides, depending on path width and traffic.",
          "Enough height for wheelchairs, stretchers and people with umbrellas.",
          "A planned slope and gutter line so rain does not pour onto the path edge.",
          "Joins and bends that follow the path, including around corners.",
        ] },
        { h2: "Why tensile fabric", paras: [
          "Coated PVC fabric is waterproof and blocks harsh sun but lets soft daylight through, so walkways do not need lights in the daytime. It is also quieter than metal sheet in heavy rain, which matters next to classrooms and wards.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "School ke walkway ke liye shade kitna uncha hona chahiye?", a: "Unchai raste ki chaurai aur istemal ke hisaab se rakhi jati hai. Hamara engineer survey ke baad unchai aur column ki jagah tay karta hai." },
        { q: "Can a walkway canopy turn corners?", a: "Yes. The frame is made in sections that follow the path, including bends and junctions." },
      ],
      links: [["/school-and-mosque-shades", "School & mosque shades"], ["/entrance-canopy", "Entrance canopies"], ["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/tensile-structure-islamabad", "Tensile structures in Islamabad"], ["/illuminated-tensile-shade", "Illuminated tensile shade"]],
    },
  },
  {
    path: "/entrance-canopy",
    title: "Entrance Canopy & Drop-off Shades | TSP Tensile",
    description:
      "Tensile entrance and drop-off canopies for plazas, hotels, hospitals, offices and homes in Lahore, Islamabad and Rawalpindi. Free site survey: 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Entrance canopies",
      h1: "Entrance Canopy & Drop-off Shade",
      lead: "The entrance is the first thing visitors see and the place they wait for a car in the rain. A tensile entrance canopy gives a building a clear, welcoming front and a dry drop-off zone, without the heavy look of a concrete porch. It suits plazas, hotels, hospitals, offices, marriage halls and larger homes.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Types of entrance canopy", items: [
          "Wall-fixed canopy over a door or reception, with no posts in front.",
          "Drop-off canopy that covers a car lane, so passengers step out dry.",
          "Free-standing feature canopy in front of a plaza or hotel lobby.",
          "Gate canopy at the main entry of a society, school or factory.",
        ] },
        { h2: "Look and branding", paras: [
          "The fabric shape — sail, arch, cone or flat panel — is chosen to match the building front. Fabric colour can be matched to the elevation, and the canopy can be lit at night so the entrance stands out from the road.",
        ] },
        { h2: "Engineering at the entrance", paras: [
          "Entrance canopies are often fixed to a building face, so our engineer checks the wall, beam or column before deciding on the fixing. Drop-off canopies are set high enough for vans and planned so rainwater is led away from the doorway.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Plaza ke entrance par canopy deewar se lag sakti hai?", a: "Haan, agar deewar ya beam mazboot ho. Hamara engineer survey mein fixing check karta hai, warna aage posts lagaye jate hain." },
        { q: "Can a drop-off canopy take vans and coasters?", a: "The height is set for the vehicles you expect; tell us during the survey and the design is made to suit." },
      ],
      links: [["/walkway-canopy", "Walkway canopies"], ["/pyramid-and-dome-shades", "Pyramid & dome shades"], ["/hospital-parking-shade", "Hospital parking shade"], ["/tensile-structure-islamabad", "Tensile structures in Islamabad"], ["/marquee-tensile-shade", "Marquee & shadi hall canopy"], ["/gate-entrance-shade", "Gate entrance shade"], ["/illuminated-tensile-shade", "Illuminated tensile shade"], ["/shop-front-awning", "Shop front awning"]],
    },
  },
  {
    path: "/rooftop-restaurant-shade-lahore",
    title: "Rooftop Restaurant Shade in Lahore | TSP Tensile",
    description:
      "Tensile shades for rooftop restaurants and cafés in Lahore: Gulberg, MM Alam Road, DHA. Built for wind and monsoon rain. Free site survey: 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Rooftop restaurants · Lahore",
      h1: "Rooftop Restaurant Shade in Lahore",
      lead: "A rooftop seating area earns money only when guests can sit there. In Lahore that means shade from the afternoon sun in May and June, and cover from sudden monsoon showers in July and August. A tensile fabric roof lets a restaurant on MM Alam Road, in Gulberg or in DHA use its terrace for lunch, dinner and events, while keeping the open-air feel that people go up there for.",
      image: "/images/project_night_illuminated_canopy.jpg",
      sections: [
        { h2: "Why rooftops need a different design", paras: [
          "Wind is stronger on a roof than at street level, and a loose fabric quickly starts to flap and tear. A rooftop shade is designed with tighter tension, a firm steel frame and fixings planned for the higher wind load. The fabric is shaped with enough slope that rain runs off instead of sitting in the middle.",
          "Many restaurant roofs were not built to carry extra weight, so our engineer looks at the slab, columns and parapet walls before deciding where the posts and base plates go.",
        ] },
        { h2: "Shapes that suit restaurants", items: [
          "Large sail or hyper shades over the main seating, for a modern skyline look.",
          "Umbrella-style canopies on single posts that keep tables flexible.",
          "Wall-fixed canopies along the stair core or kitchen block, with no posts in the dining area.",
          "Covered pathway from the lift or stairs to the seating, so guests stay dry on arrival.",
        ] },
        { h2: "Rain, drainage and night use", paras: [
          "In the monsoon a fabric roof collects a lot of water in a short time. We plan the low points of the fabric over the existing roof drains, or add a gutter, so water does not fall on guests or the kitchen entrance. Lights can be mounted on the frame, and a white or light fabric glows softly in the evening, which helps the terrace stand out from the road.",
        ] },
        { h2: "Working around a running business", paras: [
          "Steel is cut and welded in our Ferozepur Road workshop, so time on your roof is mostly fixing and tensioning. Installation can be planned for hours when the restaurant is closed.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Rooftop restaurant par shade lagane se chhat par bojh to nahi parega?", a: "Hamara engineer survey mein slab, columns aur parapet check karta hai, phir posts aur base plates wahan rakhe jate hain jahan structure bojh utha sake." },
        { q: "Will the fabric survive strong wind on a high roof?", a: "The shade is designed for rooftop wind with higher tension and a firm frame. Correct tension is what keeps the fabric from flapping, so we re-check it after installation." },
        { q: "Baarish ka paani kahan jayega?", a: "Fabric ka dhalaan chhat ki nali ki taraf rakha jata hai, ya gutter lagaya jata hai, taa ke paani mehmanon par na gire." },
      ],
      links: [["/sail-shade", "Sail & hyper shades"], ["/umbrella-shade", "Umbrella shades"], ["/car-parking-shade-gulberg-lahore", "Car parking shade in Gulberg Lahore"], ["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/rooftop-gazebo-shade", "Rooftop gazebo shade"], ["/rooftop-water-tank-solar-shade", "Rooftop water tank and inverter shade"], ["/illuminated-tensile-shade", "Illuminated tensile shade"]],
      city: "Lahore",
    },
  },
  {
    path: "/hospital-parking-shade",
    title: "Hospital Parking Shade & Drop-off Canopy | TSP Tensile",
    description:
      "Parking shades, drop-off canopies and covered walkways for hospitals and clinics in Lahore, Islamabad and Rawalpindi. Free site survey: 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Hospitals & clinics",
      h1: "Hospital Parking Shade & Drop-off Canopy",
      lead: "At a hospital, shade is not about looks first. Patients are helped out of cars, elderly visitors wait for a ride, and ambulances need a clear, covered bay at emergency. A tensile shade over the parking, the drop-off point and the path to the door keeps people out of the sun and rain at the moment they are least able to cope with it.",
      image: "/images/walkway.webp",
      sections: [
        { h2: "Areas we cover at hospitals", items: [
          "Patient drop-off and pick-up lane in front of the main entrance.",
          "Emergency and ambulance bay, with height for the vehicle and a clear turning path.",
          "Staff and visitor car parking in long rows.",
          "Covered walkway from parking to OPD, emergency or the pharmacy.",
          "Waiting areas outside OPD or lab counters where people queue.",
        ] },
        { h2: "Planning for patients and ambulances", paras: [
          "Posts are placed so that they do not block stretchers, wheelchairs or car doors, and the drop-off canopy is set high enough for ambulances and vans. Where the canopy meets the building, the fabric is shaped so rainwater runs away from the doorway and ramps, not onto them.",
        ] },
        { h2: "Easy to keep clean", paras: [
          "PVC coated fabric is smooth and can be washed down, and the optional PVDF top coat helps it resist dust and stay lighter in colour for longer. Steel frames are coated to resist rust, which matters in parking areas that are washed often.",
        ] },
        { h2: "Built while the hospital stays open", paras: [
          "A hospital cannot close its entrance. We fabricate the steel in our workshops and install in phases, so one lane or one row of parking stays open while the next is being fitted.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Hospital ke emergency gate par ambulance ke liye canopy kitni oonchi honi chahiye?", a: "Oonchai aapki ambulance aur gaariyon ke hisaab se rakhi jati hai. Survey mein hamein batayen, design usi ke mutabiq banta hai." },
        { q: "Can the work be done without closing the entrance?", a: "Yes. Steel is made in our workshop and fitted in phases, so part of the entrance and parking stays in use during installation." },
      ],
      links: [["/walkway-canopy", "Walkway canopies"], ["/entrance-canopy", "Entrance canopies"], ["/double-side-parking-shade", "Double-side parking shade"], ["/car-parking-shades", "Car parking shades"]],
    },
  },
  {
    path: "/showroom-car-shade",
    title: "Showroom Car Shade for Display Bays | TSP Tensile",
    description:
      "Tensile car shades for showrooms and dealers: open display bays, brand colour fabric, no-front-post designs. Lahore, Islamabad, Rawalpindi. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Car showrooms & dealers",
      h1: "Showroom Car Shade for Display Bays",
      lead: "Cars parked outside a showroom sell better when the paint shines and the seats are cool to sit in. Hours of direct sun fade paint, crack dashboards and leave a thin layer of dust on every car. A tensile shade over the outdoor display area protects the stock and also works as a sign for the business, because a clean fabric roof is seen from the main road.",
      image: "/images/luxury_car_parking.webp",
      sections: [
        { h2: "Keep the cars visible", paras: [
          "A showroom shade should not hide the cars. Cantilever designs carry the fabric from posts at the back, so there are no columns at the front edge and buyers see the whole line of cars from the road. Bay widths are planned so that cars can be moved in and out for test drives without moving the others.",
        ] },
        { h2: "Colour and branding", paras: [
          "Fabric comes in a range of colours, so the shade can follow the showroom's own colours or stay white for a clean look. Steel frames can be painted to match. Lights fixed under the frame keep the display bright in the evening, which is when many families come to see cars.",
        ] },
        { h2: "Options for dealers", items: [
          "Cantilever shade along the road front for the main display line.",
          "Double-side shade for a deeper yard with cars on both sides of a lane.",
          "Separate covered bay for delivery handover and photos.",
          "Shade over service reception or the waiting area outside the workshop.",
        ] },
        { h2: "Rain and dust", paras: [
          "PVC coated fabric is waterproof, so cars stay dry in the monsoon. The PVDF top coat option sheds dust more easily, which helps for showrooms on busy roads.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Showroom ke aage shade lagane se gaariyan road se nazar aayengi?", a: "Ji haan. Cantilever design mein aage koi pole nahi hota, is liye poori line road se saaf nazar aati hai." },
        { q: "Can the fabric match our brand colour?", a: "Fabric is available in several colours. We show you the options during the survey and pick the closest match to your brand." },
      ],
      links: [["/cantilever-parking-shade", "Cantilever parking shade"], ["/double-side-parking-shade", "Double-side parking shade"], ["/waterproof-car-shade", "Waterproof car roof shade"], ["/car-parking-shades", "Car parking shades"], ["/ev-charging-shade", "EV charging shade"], ["/shop-front-awning", "Shop front awning"]],
    },
  },
  {
    path: "/motorcycle-parking-shade",
    title: "Motorcycle Parking Shade for Offices & Campuses | TSP Tensile",
    description:
      "Bike and motorcycle parking shades for offices, universities, factories and plazas in Lahore, Islamabad and Rawalpindi. Free site survey: 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Motorcycle & bike parking",
      h1: "Motorcycle Parking Shade",
      lead: "In most offices, factories and universities, more people arrive on motorcycles than in cars, yet the bike stand is often the last place to get a roof. After a day in the sun, seats are too hot to sit on and fuel tanks and plastic parts fade. A long tensile shade over the motorcycle area is simple to build, uses little ground space and makes a daily difference to staff and students.",
      image: "/images/project_factory_canopy.jpg",
      sections: [
        { h2: "Where motorcycle shades are needed", items: [
          "Staff bike parking at factories and industrial units.",
          "Student parking at universities, colleges and schools.",
          "Office and bank parking in plazas and commercial areas.",
          "Hospital and market parking where visitors stay for hours.",
        ] },
        { h2: "Designed for long rows", paras: [
          "Bikes park close together, so the shade is usually a long, narrow run. A single line of posts down the middle, or posts along a back wall, leaves the front open so riders can turn in and out easily. The run can be extended later as the number of bikes grows.",
          "Because motorcycles are low, the roof can sit lower than a car shade, which means less steel and better cover from slanting rain.",
        ] },
        { h2: "Rain and wind", paras: [
          "The fabric is shaped with a steady slope and water is led to one side, away from where riders stand. Correct tension keeps the fabric quiet and tight in wind, which matters on open campuses and factory yards.",
        ] },
        { h2: "Survey and planning", paras: [
          "We measure the space, count the bikes you expect and check where gates and walkways are, then propose a layout that keeps the flow simple at shift start and closing time.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Factory mein 200 motorcycles ke liye shade ban sakta hai?", a: "Ji haan. Lambi line mein shade banaya jata hai aur zaroorat ho to baad mein aage barhaya ja sakta hai. Survey mein jagah aur bikes ki tadaad dekh kar layout diya jata hai." },
        { q: "Is a motorcycle shade lower than a car shade?", a: "Usually yes. A lower roof needs less steel and gives better cover from slanting rain, while still leaving comfortable head room." },
      ],
      links: [["/industrial-shed-lahore", "Industrial sheds in Lahore"], ["/school-and-mosque-shades", "School & mosque shades"], ["/double-side-parking-shade", "Double-side parking shade"], ["/walkway-canopy", "Walkway canopies"], ["/factory-parking-shade", "Factory parking shade"]],
    },
  },
  {
    path: "/factory-parking-shade",
    title: "Factory Parking Shade for Staff Cars & Bikes | TSP Tensile",
    description:
      "Long-row tensile parking shades for factory staff cars, bikes and visitor bays in Lahore, Islamabad and Rawalpindi industrial areas. Survey: 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Factory & industrial parking",
      h1: "Factory Parking Shade",
      lead: "At a factory, staff park in the morning and come back to their cars and bikes after an eight or twelve hour shift in full sun. A covered staff parking area is one of the cheapest ways to show workers they are looked after, and it protects visitor and management cars too. We plan factory parking shades as long, simple rows that fit around gates, loading bays and truck routes without blocking them.",
      image: "/images/project_industrial_warehouse.jpg",
      sections: [
        { h2: "Planning around the factory yard", items: [
          "Keep truck turning circles, loading docks and fire routes completely clear.",
          "Put staff parking near the gate so shift changes do not cross the production area.",
          "Separate rows for cars, motorcycles and visitor bays, each at the right height.",
          "Leave room to add more bays later as staff numbers grow.",
        ] },
        { h2: "Long rows, fewer posts", paras: [
          "A double-side layout with one line of posts down the middle covers two rows of cars at once, so the yard stays open and easy to sweep. Where parking runs along a boundary wall, a cantilever row with posts at the back leaves the front completely free for vehicles to swing in.",
        ] },
        { h2: "Built for dust and heavy use", paras: [
          "Industrial estates are dusty, so we suggest light, easy-to-clean fabric and a slope steep enough for rain to wash the surface. Frames are primed and painted against rust, and footings are sized for the open, windy ground common around industrial areas on the edges of Lahore and Islamabad.",
        ] },
        { h2: "Working without stopping production", paras: [
          "Frames are fabricated in our own workshop and brought to site ready to erect, so the work in your yard is short and can be scheduled around shifts or weekly off days.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Can you work while the factory is running?", a: "Yes. Most fabrication happens in our workshop. On site we fence off the work area and can plan the noisy and lifting work around shift timings or holidays." },
        { q: "Factory ki parking mein trucks ka rasta band to nahi hoga?", a: "Nahi. Survey mein trucks ke morne ki jagah, loading bay aur gate naap kar layout banaya jata hai, aur posts sirf wahan lagte hain jahan rasta khula rahe." },
      ],
      links: [["/industrial-shed-lahore", "Industrial sheds in Lahore"], ["/double-side-parking-shade", "Double-side parking shade"], ["/motorcycle-parking-shade", "Motorcycle parking shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/loading-bay-canopy", "Loading bay canopy"]],
    },
  },
  {
    path: "/shade-net-hdpe",
    title: "HDPE Shade Net vs PVC Fabric for Nursery & Poultry | TSP Tensile",
    description:
      "Shade net or PVC tensile fabric for nurseries, poultry and farm sheds? How HDPE net and coated fabric differ on airflow, rain and life. Advice: 0302 4001063.",
    priority: 0.6,
    page: {
      eyebrow: "Nursery, poultry & farm shade",
      h1: "Shade Net vs PVC Fabric for Nursery and Poultry",
      lead: "Plant nurseries, poultry farms and cattle sheds often ask us for a shade, but the right cover is not always the same as for a car. Knitted HDPE shade net lets air and some light through, which plants and birds may need. PVC coated tensile fabric blocks rain and nearly all direct sun. This page explains the difference so you can choose honestly before spending money on either.",
      image: "/images/project_factory_canopy.jpg",
      sections: [
        { h2: "What shade net does well", items: [
          "Lets air move freely, so heat does not build up under the cover.",
          "Passes filtered light, which many nursery plants need to grow.",
          "Is light, so it needs a lighter frame than solid fabric.",
          "Does not stop rain; water falls through the net.",
        ] },
        { h2: "What PVC tensile fabric does well", items: [
          "Keeps out rain completely and sheds it to a chosen side.",
          "Reflects most of the sun, keeping the ground and anything under it cooler.",
          "Lasts far longer when correctly tensioned and cared for.",
          "Needs a properly engineered steel frame because it catches more wind.",
        ] },
        { h2: "Which one for your farm or nursery", paras: [
          "For seedlings and plants that need light and air, net is usually the better match. For feed stores, sale counters, vehicle and machinery cover, worker rest areas and anything that must stay dry, coated fabric is the stronger choice. Many farms use both: net over growing beds and a fabric shade over the areas people and stock use.",
        ] },
        { h2: "Our part", paras: [
          "Our own work is PVC coated tensile fabric on steel frames made in our workshops in Lahore and Islamabad. At the free site survey Engr. Shaukat Rauf will tell you plainly where fabric makes sense on your site and where net would serve you better.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Nursery ke liye net behtar hai ya PVC fabric?", a: "Jin paudon ko roshni aur hawa chahiye un ke liye net aam tor par behtar hai. Jo jagah barish se bilkul sookhi rakhni ho, jaise store ya counter, wahan PVC fabric shade behtar rehta hai." },
        { q: "Does shade net stop rain?", a: "No. Shade net is a knitted mesh, so rain passes through it. If an area must stay dry, it needs a coated fabric or another solid roof." },
      ],
      links: [["/pvc-fabric-shades", "PVC fabric shades"], ["/industrial-shed-lahore", "Industrial sheds in Lahore"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/cattle-shed-shade", "Cattle and livestock shade"]],
    },
  },
  {
    path: "/tensile-fabric-replacement",
    title: "New Tensile Shade to Replace an Old One | TSP Tensile",
    description:
      "Old shade sagging, torn or holding water? We do not repair old shades: we build and install a new tensile shade, with new fabric and frame. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "New shade installation",
      h1: "A New Tensile Shade to Replace Your Old One",
      lead: "Many car shades in Lahore and Islamabad were put up years ago and now sag, flap in the wind or hold pools of rain water. TSP Tensile makes and installs new shades only; we do not repair old ones. If your old shade is past saving, we survey the site for free and build a new tensile shade with new international grade PVC fabric and a new steel frame made for your space.",
      image: "/images/detail_structure.jpg",
      sections: [
        { h2: "When an old shade is better replaced with a new one", items: [
          "Water collects in a dip instead of running off after rain.",
          "The fabric flaps or drums loudly in wind.",
          "Tears near corners, edges or fixing points.",
          "The coating has gone chalky, cracked or stiff, and light shows through.",
          "Rust at the base of posts, joints or fixing plates.",
        ] },
        { h2: "What a new shade gives you", paras: [
          "A new tensile shade is designed from scratch for your site: the frame, footings and fabric pattern are made together, so the fabric is cut to the frame and tensioned into a shape that sheds rain instead of pooling it. You get new international grade PVC coated fabric, a new steel frame primed and painted in our workshop, and a structural warranty of up to 15 years with the exact terms written in the quotation.",
        ] },
        { h2: "What happens to the old shade", paras: [
          "The old shade is removed or cleared before the new one goes up, because a new frame needs its own footings and clear working space. We agree how the old structure is cleared, and what you want kept or moved, at the free site survey, so there are no surprises on the day.",
        ] },
        { h2: "Free site survey for your new shade", items: [
          "Our engineer measures the space and checks the wall or ground where posts will stand.",
          "We discuss the design that fits: wall mounted, cantilever, 4-pole or double-side.",
          "You choose fabric and colour, and we explain drainage and wind design for your site.",
          "A written quotation follows, so you compare like with like.",
        ] },
        { h2: "Book a free site survey", paras: [
          "Send a photo of the existing shade and the space on WhatsApp so we can give you an early idea, then we visit to measure and confirm.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Do you repair old shades?", a: "No. We make and install new shades only. If your old shade is sagging, torn or rusted beyond saving, we can survey the site for free and build a new tensile shade for you." },
        { q: "Purani shade ki jagah nayi shade kaise lagti hai?", a: "Hum purani shade ki marammat nahi karte, sirf nayi shade banate aur lagate hain. Free survey par naap aur jagah dekhi jati hai, phir nayi frame aur naya PVC fabric banaya jata hai. Call ya WhatsApp: 0302 4001063." },
        { q: "Is the new shade covered by a warranty?", a: "Yes. Our structural warranty is up to 15 years, and the exact terms for the frame and fabric are written in your quotation before work starts." },
      ],
      links: [["/waterproof-car-shade", "Waterproof car roof shade"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"]],
    },
  },
  {
    path: "/tensile-vs-fiberglass-shade",
    title: "Tensile Shade vs Fiberglass Shade: Which Is Better? | TSP Tensile",
    description:
      "Tensile fabric or fiberglass sheet for your car porch? An honest comparison of heat, rain noise, look, upkeep and life for homes in Pakistan. 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Comparison guide",
      h1: "Tensile Shade vs Fiberglass Shade",
      lead: "Fiberglass sheet shades have been common on Pakistani car porches for years, and many owners now ask whether a tensile fabric shade is worth the switch. Both keep rain off a car, but they behave very differently in the June heat, in a monsoon downpour and after ten summers of sun. Here is a straight comparison, so you can decide what suits your house and how long you plan to keep the shade.",
      image: "/images/project_residence_porch.jpg",
      sections: [
        { h2: "Heat under the shade", paras: [
          "Light-coloured PVC tensile fabric reflects most of the sun and lets warm air escape at the edges, so the space under it stays noticeably cooler. Translucent fiberglass sheets let more light and heat through, and the area under a flat sheet roof can feel like an oven by afternoon.",
        ] },
        { h2: "Rain, hail and noise", paras: [
          "A tensioned fabric is curved, so water runs off to one side and hail tends to bounce. Rain on fabric is quiet. Rigid sheets are noisy in heavy rain and hail, and flat sheet roofs can leak at overlaps and screw holes as they age.",
        ] },
        { h2: "Look and shape", paras: [
          "Fabric can be shaped into cantilever, arch, sail or pyramid forms with no front posts, which suits modern elevations. Sheet shades are usually flat or simply sloped on a box frame.",
        ] },
        { h2: "Upkeep and life", items: [
          "Tensile fabric: long life with correct tension and basic care; occasional washing.",
          "Fiberglass sheets: tend to yellow, turn brittle and crack with years of strong sun, and screws loosen.",
          "Both need a rust-protected steel frame and sound footings.",
        ] },
        { h2: "Get advice for your porch", paras: [
          "If you already have a sheet shade, we can check whether the frame can be reused or needs to change for a fabric cover.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Fiberglass shade behtar hai ya tensile shade?", a: "Garmi, barish ki awaz aur lambi umar ke hisaab se tensile fabric shade aam tor par behtar rehta hai. Fiberglass sheet dhoop mein waqt ke saath peeli aur kamzor ho sakti hai." },
        { q: "Can my old fiberglass frame be used for fabric?", a: "Sometimes. Fabric pulls on the frame in a different way, so our engineer has to check the posts and footings before saying yes." },
      ],
      links: [["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/waterproof-car-shade", "Waterproof car roof shade"], ["/tensile-fabric-replacement", "Tensile fabric replacement"]],
    },
  },
  {
    path: "/pvc-vs-pvdf-fabric",
    title: "PVC vs PVDF Tensile Fabric: What Is the Difference? | TSP Tensile",
    description:
      "PVC coated vs PVDF top-coated tensile fabric explained: dust, whiteness, cleaning and where each suits shades in Lahore, Islamabad and Rawalpindi.",
    priority: 0.65,
    page: {
      eyebrow: "Fabric guide",
      h1: "PVC vs PVDF Tensile Fabric",
      lead: "When you ask for a quotation you may hear two names: PVC fabric and PVDF fabric. Both are the same kind of strong polyester base cloth coated with PVC; the difference is the thin top coat on the surface. That top coat decides how quickly dust sticks, how white the shade stays and how easy it is to clean. Here is what the choice means in plain words for a shade in Pakistan.",
      image: "/images/detail.webp",
      sections: [
        { h2: "Standard PVC coated fabric", paras: [
          "Our standard fabric is international grade PVC coated tensile fabric: waterproof, heat proof and UV-protected. It suits most car parking, porch and walkway shades and performs well for many years with correct tension and basic care.",
        ] },
        { h2: "What a PVDF top coat adds", items: [
          "A smoother, harder surface that dust and smog stick to less.",
          "Rain washes the surface cleaner on its own.",
          "White and light colours stay brighter for longer.",
          "Easier cleaning when a wash is needed.",
        ] },
        { h2: "When PVDF is worth it", paras: [
          "PVDF top-coated fabric makes most sense where the shade is in full view and must keep looking fresh: plaza and hotel entrances, showrooms, school frontages, or homes near busy roads and dusty construction. For a back-yard or factory shade, standard PVC fabric usually does the job well.",
        ] },
        { h2: "Ask at the survey", paras: [
          "We show both fabric options at the free site survey and write the chosen fabric clearly into your quotation.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "PVDF fabric zyada der safaid rehta hai?", a: "Ji haan, PVDF top coat ki wajah se mitti kam chipakti hai aur barish se surface saaf ho jata hai, is liye safaid ya halka rang zyada der tak saaf nazar aata hai." },
        { q: "Is PVDF fabric more waterproof than PVC?", a: "Both are fully waterproof. The PVDF top coat mainly helps with dirt resistance, cleaning and keeping the colour bright." },
      ],
      links: [["/pvc-fabric-shades", "PVC fabric shades"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/shade-fabric-colours", "Shade fabric colours"], ["/tensile-fabric-replacement", "Tensile fabric replacement"]],
    },
  },
  {
    path: "/shade-fabric-colours",
    title: "Shade Fabric Colours: Heat, Dust & House Elevation | TSP Tensile",
    description:
      "How to choose a tensile shade colour: which colours stay coolest, which hide dust, and how to match your house elevation in Lahore or Islamabad.",
    priority: 0.6,
    page: {
      eyebrow: "Colour guide",
      h1: "Choosing a Shade Fabric Colour",
      lead: "The colour of a shade is not only about looks. In a Lahore summer it changes how hot the car and porch feel underneath, how quickly the fabric shows dust, and whether the shade looks like part of the house or an add-on. Most customers decide colour in a few minutes at the survey, but a little thought beforehand gives a result you will be happy with for many years.",
      image: "/images/project_villa_driveway.jpg",
      sections: [
        { h2: "Colour and heat", paras: [
          "Light colours such as white, off-white, beige and light grey reflect the most sun and keep the space below cooler. Dark colours absorb more heat and make the fabric itself warmer, though they still give good shade. For car parking in Lahore, Rawalpindi or Islamabad summers, a light colour is the cooler choice.",
        ] },
        { h2: "Colour and dust", paras: [
          "Pure white looks crisp but shows dust and smog marks sooner. Beige, sand and light grey hide everyday dust better while staying cool. A PVDF top-coated fabric also helps light colours stay cleaner.",
        ] },
        { h2: "Matching the house", items: [
          "Pick up one colour already on the elevation: window frames, stone cladding or gate.",
          "Grey and charcoal suit modern houses with glass and dark frames.",
          "Beige and sand blend with brick, stone and traditional elevations.",
          "Offices and showrooms can use a brand colour on a small canopy, with a light colour over parking.",
        ] },
        { h2: "See samples at your site", paras: [
          "Colours look different in strong daylight, so we bring fabric samples to the free site survey and you choose standing in front of your own house.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Garmi mein kaun sa rang sab se thanda rehta hai?", a: "Safaid, off-white, beige aur halka grey dhoop ko sab se zyada wapas karte hain, is liye neeche jagah thandi rehti hai." },
        { q: "Can I get a dark colour for my car shade?", a: "Yes. Dark colours still shade the car well, but the fabric gets warmer. Many people use a darker frame with a lighter fabric to get a modern look and a cooler shade." },
      ],
      links: [["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/showroom-car-shade", "Showroom car shade"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
  },
  {
    path: "/hail-proof-shade-islamabad",
    title: "Hail Proof Shade in Islamabad | Slope & Tension | TSP Tensile",
    description:
      "Hail-ready tensile shades for Islamabad and Rawalpindi: a clear slope, tight PVC fabric and strong footings so hail rolls off instead of tearing the shade.",
    priority: 0.7,
    page: {
      city: "Islamabad",
      eyebrow: "Hail-ready shades · Islamabad",
      h1: "Hail Proof Shade in Islamabad",
      lead: "Spring hail storms in Islamabad and Rawalpindi can dent a parked car in minutes, and they are also the quickest test of whether a shade was built properly. A tensile shade comes through hail when the fabric is stretched tight and laid at a clear slope, so the stones bounce and roll off instead of sitting on it. Our engineer designs every shade in the capital with hail in mind, starting at the free site survey.",
      image: "/images/detail_structure.jpg",
      sections: [
        { h2: "Why some shades fail in a hail storm", items: [
          "Flat or nearly flat fabric lets hail pile up, and the weight builds until a seam or edge gives way.",
          "Loose fabric sags into a pocket where ice and rain water collect.",
          "Shade net lets hail straight through, and thin tarpaulin is not made to take repeated impact.",
          "Light frames on small footings bend when wet hail and strong gusts arrive together.",
        ] },
        { h2: "Does a tensile shade stand up to hail in Islamabad?", paras: [
          "Yes, when it is built for it. A correctly tensioned, sloped PVC fabric roof flexes under a hailstone and sheds it down the slope, where a rigid sheet can dent or crack. The frame, footings and span are checked at the free site survey, because spring hail in Islamabad often arrives with strong gusts.",
        ] },
        { h2: "Slope: giving hail somewhere to go", paras: [
          "Every shade we design has a clear fall towards one edge or corner. Curved shapes such as sail, hyper and arch shades shed hail especially well because no part of the fabric is flat.",
          "We also plan where the melted ice and rain end up: your lawn, a drain or a gutter, never the neighbour’s wall.",
        ] },
        { h2: "Tension: fabric that pushes back", paras: [
          "Correctly tensioned PVC coated fabric behaves a little like a drum skin. A hailstone hits, the fabric pushes back, and the stone bounces down the slope. A shade whose fabric has started to sag no longer sheds hail well, so an old sagging shade is best replaced with a new one before the next storm season.",
        ] },
        { h2: "Hail net or PVC fabric shed over your car?", paras: [
          "A normal shade net is made for sun and lets hail and rain through, so it does not protect a parked car. A hail net needs a tight, strong frame and still lets rain in. A sloped, tensioned PVC fabric shed sheds both hail and rain, which is why we use it for a hail proof car shed in Islamabad. See also our note on shade net and HDPE fabric.",
        ], },
        { h2: "Frames and footings for the capital’s storms", paras: [
          "Hail in Islamabad usually comes with strong wind. Posts sit on concrete footings with anchor bolts sized for the height, the span and how exposed the site is; open plots in DHA and Bahria Town, hillside houses and Park Road farmhouses need more. Steel is primed and painted against rust for the wet months that follow.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Kya ole (hail) se tensile shade phat jata hai?", a: "Agar fabric tight ho aur slope sahi ho to ole takra kar neeche phisal jate hain aur shade mehfooz rehta hai. Zyada tar nuqsan dheele ya bilkul seedhe (flat) fabric par hota hai." },
        { q: "Is a hail-ready shade different from a normal tensile shade?", a: "It uses the same international grade PVC coated fabric. The difference is in the design: a steeper fall, higher tension and a frame sized for the wind at your site." },
        { q: "Is a hail net enough over a car, or do I need a PVC fabric shed?", a: "A hail net still lets rain through and needs a very tight, strong frame. A sloped PVC fabric shed stops both hail and rain, so it is the better cover for a parked car. Our engineer advises at the free site survey." },
        { q: "My old shade sagged after a hail storm. Can it be fixed?", a: "We do not repair old shades; we build new ones. A shade that sagged in a hail storm is best replaced with a new frame and new PVC fabric, and our engineer plans it at the free survey." },
      ],
      links: [["/car-parking-shades-islamabad", "Car parking sheds in Islamabad"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"], ["/car-porch-shade-islamabad", "Car porch shade in Islamabad"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/tensile-fabric-replacement", "Fabric replacement & re-tensioning"], ["/farmhouse-parking-shade", "Farmhouse parking shade"]],
    },
  },
  {
    path: "/monsoon-waterproof-shade",
    title: "Monsoon Waterproof Shade in Lahore | No Ponding | TSP Tensile",
    description:
      "Waterproof shades for the Lahore monsoon: correct slope, gutters and tight PVC fabric so rain runs off, with no ponding, sagging or dripping seams.",
    priority: 0.7,
    page: {
      city: "Lahore",
      eyebrow: "Monsoon-ready shades · Lahore",
      h1: "Monsoon Waterproof Shade in Lahore",
      lead: "Lahore’s monsoon brings short, very heavy downpours, and that is when a weak shade shows its faults: water collects in the middle, the fabric sags, edges drip and rain pours onto the neighbour’s side. A shade stays waterproof through July and August only when the fabric, the slope and the drainage are planned together. Here is what we check before building a shade that has to face the rainy season.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Ponding: the main enemy", paras: [
          "When rain collects in a dip, its weight stretches the fabric, the dip gets deeper and even more water collects. Left alone, this can tear the fabric or bend the frame. The cure is in the design: a continuous fall across the whole shade and fabric tight enough that no flat patch forms.",
        ] },
        { h2: "Gutters and where the water goes", items: [
          "The drain point is fixed in the design, before anything is fabricated.",
          "A gutter runs along the low edge when the shade sits next to a door, a walkway or a neighbour’s wall.",
          "A downpipe takes the water to your lawn, drain or soakaway.",
          "Water is never dumped onto the street or into the neighbour’s house.",
        ] },
        { h2: "Edges, joints and wall fixings", paras: [
          "Coated PVC tensile fabric is waterproof in itself, and panels are welded rather than stitched, so leaks usually come from details. Where a shade meets a wall, the joint is sealed so water does not run down behind it, and fixings are placed so they do not sit where water gathers.",
        ] },
        { h2: "A quick check before the rains", items: [
          "Look for any sagging or pocket in the fabric.",
          "Clear leaves and dust out of gutters and downpipes.",
          "Check posts and bolts for rust or loose fittings.",
          "If the fabric has relaxed and holds water, the shade is due for replacement with a new one.",
        ] },
        { h2: "Free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Barish mein shade ke beech paani khara ho jata hai, kya karein?", a: "Is ka matlab hai fabric dheela ho gaya hai ya slope kam hai. Hum purani shade ki marammat nahi karte; nayi shade mein slope aur tension sahi rakhe jate hain taake paani na ruke. Free survey ke liye call karein: 0302 4001063." },
        { q: "Do I need a gutter on my car porch shade?", a: "Not always. If the low edge drains onto your own lawn or driveway, a gutter is not needed. Next to a door, a walkway or a neighbour’s wall, a gutter and downpipe keep the water where it belongs." },
        { q: "Is PVC tensile fabric fully waterproof?", a: "Yes, the coated fabric itself keeps rain out. Leaks almost always come from ponding, old damaged fabric or poor edge details, which is why slope and tension matter so much." },
      ],
      links: [["/waterproof-car-shade", "Waterproof car roof shade"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/tensile-fabric-replacement", "New shade to replace an old one"]],
    },
  },
  {
    path: "/marquee-tensile-shade",
    title: "Marquee Tensile Shade & Shadi Hall Canopy | TSP Tensile",
    description:
      "Permanent tensile shades for marquees and shadi halls in Lahore, Islamabad and Rawalpindi: entrance canopies, lawn cover, walkways and guest parking.",
    priority: 0.7,
    page: {
      eyebrow: "Marquees & shadi halls",
      h1: "Marquee Tensile Shade & Shadi Hall Canopy",
      lead: "Guests judge a marquee or shadi hall the moment they arrive: where they park, how they walk to the door and whether the lawn is usable in June heat or a sudden shower. Permanent tensile shades let venue owners along GT Road and the main roads of Lahore, Islamabad and Rawalpindi cover these spaces with a clean, modern look. We design and install them in PVC coated fabric on steel frames made in our own workshops.",
      image: "/images/project_night_illuminated_canopy.jpg",
      sections: [
        { h2: "What a venue can cover", items: [
          "Entrance and drop-off canopy, so the barat and guests arrive dry and out of the sun.",
          "Covered walkway from the car park to the hall door.",
          "Lawn and outdoor dining areas under sail or hyper shades with few columns.",
          "Guest parking in long double-side rows.",
          "Outdoor food counters and stage areas.",
        ] },
        { h2: "Built for crowds and long seasons", paras: [
          "Unlike a tent that goes up for each function, a tensile shade stays in place all year. Frames sit on concrete footings with anchor bolts, and the fabric is tensioned so it does not flap or drip on guests. Heights are set so decorations, lighting and tall vehicles clear the structure.",
        ] },
        { h2: "Lighting and look at night", paras: [
          "White and off-white fabric reflects light beautifully after dark, which is why many venues choose it for entrances and lawns. Light fittings can be fixed to the steel frame when we plan this at the design stage, and frames can be painted to match the building.",
        ] },
        { h2: "Planning around the wedding season", paras: [
          "Venues are fully booked in the busy months, so it is best to survey and design in a quieter period. Frames are fabricated in our workshop, which keeps on-site work short, and installation days can be planned around your booked functions.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Marquee ke lawn par permanent shade lag sakta hai?", a: "Ji haan. Tensile sail ya hyper shade lawn ke upar lagta hai, beech mein kam column aate hain aur ye garmi aur halki barish se bachata hai. Free survey ke liye 0302 4001063 par call karein." },
        { q: "Can you install without closing the venue?", a: "Frames are made in our workshop, so work on site is short, and we plan installation days around your booking calendar." },
        { q: "Is a tensile shade better than a tent for a marquee?", a: "For spaces used all year, it usually is: it stays tight, sheds rain and does not need putting up for every event. Tents still suit one-off layouts that change each time." },
      ],
      links: [["/entrance-canopy", "Entrance canopy"], ["/walkway-canopy", "Walkway canopy"], ["/sail-shade", "Sail & hyper shades"], ["/double-side-parking-shade", "Double-side parking shade"]],
    },
  },
  {
    path: "/car-porch-shade-islamabad",
    title: "Car Porch Shade Islamabad | F, G, E, I Sectors | TSP Tensile",
    description:
      "Car porch shades for Islamabad houses in F, G, E and I sectors, DHA and Bahria Town: wall checks, sector rules and a hail-ready slope. Free survey.",
    priority: 0.8,
    page: {
      city: "Islamabad",
      eyebrow: "Car porch shades · Islamabad",
      h1: "Car Porch Shade in Islamabad",
      lead: "Many Islamabad houses were built with a concrete porch that covers one car, while the second car sits in the open under summer sun, spring hail and monsoon rain. A tensile porch shade extends that cover without new concrete work. Before designing it, our engineer checks the wall it will hang from, the space in front of the gate and the sector or society rules, so the shade suits the house and lasts.",
      image: "/images/project_residence_porch.jpg",
      sections: [
        { h2: "Checking the wall first", paras: [
          "Sector houses often have boundary and front walls built at different times. Solid brick or RCC walls can carry a wall mounted shade; thin, cracked or damp walls should not carry it alone, so we add a steel back-frame or one slim column at the outer edge. This check is part of the free site survey.",
        ] },
        { h2: "Designs that suit Islamabad houses", items: [
          "Wall mounted porch shade from the front of the house, with no posts in the driveway.",
          "Cantilever shade for two cars side by side, with posts on one side only.",
          "A tensile canopy beside or in front of an existing concrete porch to cover the second car.",
          "A pyramid or arch shade over the main gate.",
        ] },
        { h2: "Designed for the capital’s weather", paras: [
          "Hail and strong gusts are the real test here. We give the fabric a steeper fall and higher tension than a plain sun shade, and size the footings for how open the plot is. Light colours keep the car cooler in June.",
        ] },
        { h2: "Rules and approvals", paras: [
          "CDA sectors, DHA and Bahria Town each have their own rules on height and front setbacks. A light shade inside your boundary is usually acceptable, but it is worth checking first, and we help you do that.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Islamabad ke purane ghar ki deewar par porch shade lag sakta hai?", a: "Agar deewar mazboot brick ya RCC ki hai to ji haan. Kamzor deewar par hum steel back-frame ya ek patla column lagate hain. Ye check free survey mein hota hai." },
        { q: "Can a shade cover the second car next to my concrete porch?", a: "Yes. A wall mounted or cantilever shade can sit beside or in front of the existing porch, in a colour that matches the house." },
        { q: "Where is your Islamabad workshop?", a: "In G-12/4, near Suzuki Stop, so surveys anywhere in Islamabad can be arranged quickly. Call 0302 4001063 before visiting." },
      ],
      links: [["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/car-parking-shade-g-sectors-islamabad", "Car parking shade in G sectors"], ["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/car-porch-shade-rawalpindi", "Car porch shade in Rawalpindi"]],
    },
  },
  {
    path: "/car-porch-shade-rawalpindi",
    title: "Car Porch Shade in Rawalpindi | Narrow Driveways | TSP Tensile",
    description:
      "Car porch shades for narrow Rawalpindi driveways in Satellite Town, Chaklala, Westridge, Bahria Town and DHA: wall mounted, no posts. Free survey.",
    priority: 0.8,
    page: {
      city: "Rawalpindi",
      eyebrow: "Car porch shades · Rawalpindi",
      h1: "Car Porch Shade in Rawalpindi",
      lead: "In much of Rawalpindi the driveway is barely wider than the car, the gate opens straight onto a busy street and there is simply no room for a post. A porch shade here has to cover the car, leave the doors free to open and keep rain off the gate area. Wall mounted and slim cantilever shades in PVC coated fabric do this well, and we serve the whole city from our G-12/4 workshop.",
      image: "/images/project_residential_gate.jpg",
      sections: [
        { h2: "Designs for tight driveways", items: [
          "Wall mounted shade fixed to the front or side wall, so the driveway stays completely clear.",
          "Slim cantilever with posts along the boundary wall line.",
          "A short canopy over the gate and steps where a full porch cover will not fit.",
          "A slightly wider shade that also covers a motorcycle beside the car.",
        ] },
        { h2: "Older houses and wall checks", paras: [
          "Houses in Satellite Town, Westridge, Saddar and Cantt were built over many decades, and walls vary a lot. Our engineer checks the brickwork and foundation before anything is fixed. If the wall is weak, a steel back-frame or a slim column takes the load instead.",
        ] },
        { h2: "Rain, the gate and the street", paras: [
          "The shade stays inside your boundary and drains into your own driveway or drain, not onto the street or a neighbour’s wall. When the shade reaches the gate line, a gutter along the edge keeps water off people walking in.",
        ] },
        { h2: "Areas we cover", paras: [
          "Bahria Town and DHA, Saddar and Cantt, Chaklala Scheme III, Satellite Town, Westridge, Gulraiz, Adiala Road, PWD and Police Foundation.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Tang driveway mein porch shade kaise lagta hai?", a: "Wall mounted shade deewar se latakta hai, is liye driveway mein koi column nahi aata aur gaari ke darwaze aaram se khulte hain." },
        { q: "Can the shade stick out over the street?", a: "We keep it inside your boundary. A shade over a public street can break local rules and get in the way of traffic." },
        { q: "Do you do site surveys in Rawalpindi?", a: "Yes. Our workshop is in G-12/4, Islamabad, so Rawalpindi surveys are quick to arrange. Call or WhatsApp 0302 4001063." },
      ],
      links: [["/tensile-shade-rawalpindi", "Tensile shade in Rawalpindi"], ["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"], ["/car-porch-shade-islamabad", "Car porch shade in Islamabad"], ["/wall-mounted-shade-lahore", "Wall mounted shades"]],
    },
  },
  {
    path: "/tensile-shade-cost-factors",
    title: "Tensile Shade Cost: What Changes the Quotation | TSP Tensile",
    description:
      "What decides the cost of a tensile or car parking shade: size, design, fabric, steel, foundations, height and site access. Free survey, written quote.",
    priority: 0.7,
    page: {
      eyebrow: "Quotation guide",
      h1: "Tensile Shade Cost: What Changes the Quotation",
      lead: "The first question most people ask is how much a shade will cost. An honest answer needs a look at the site, because two shades covering the same number of cars can be built very differently. This guide explains the factors that change a quotation, so you can compare offers fairly and decide where it makes sense to spend and where to save. We give a written quotation only after a free site survey.",
      image: "/images/engineering_detail.webp",
      sections: [
        { h2: "Car parking shed cost: what it depends on", items: ["Number of cars covered and the span of each bay.","Design: cantilever, 4-post, wall mounted or double-side.","Fabric grade and colour.","Foundation type for your soil and wind exposure.","Site access, working height and the number of days on site."] },
        { h2: "What decides the cost of a tensile shade?", paras: [
          "Five things decide it: the number of cars and the covered area, the design (wall mounted, cantilever, 4-pole or double-side), the fabric type and colour, the steel size and footing depth for your site, and access for the crew. We give a written quotation after the free site survey, so you can compare like with like.",
        ] },
        { h2: "Tensile fabric price in Pakistan: fabric-only or full shade?", paras: [
          "Tensile fabric price in Pakistan depends on the fabric type, the area and what the quotation includes, so there is no single honest figure for every site. A fabric-only offer leaves out the steel frame, foundations, welding and installation, which are often the larger part of the work.",
          "Fabric type matters first: PVC coated tensile fabric is waterproof and suits rain and sun, while HDPE shade net is breathable and mainly blocks sun. Then come the span, the steel, the number of bays and the site conditions. We give a written quotation after a free site survey in Lahore, Islamabad or Rawalpindi, so every factor is checked on site.",
        ] },
        { h2: "Fabric ka kaam aur frame ka kaam", paras: [
          "PVC fabric shade ki chat ka upar wala hissa banata hai, jo paani aur dhoop ko rokta hai. Steel frame, posts aur footings poore dhaanche ka bojh uthate hain, aur quotation mein farq aksar inhi se aata hai.",
          "Shade selector se apni jagah ki kism chunein, phir pakki detail free site survey par lein.",
        ] },
        { h2: "Size and number of cars", paras: [
          "The covered area is the biggest factor. Covering one car in a porch is a very different job from a row of staff parking. Good design also allows extra length so doors open and the boot is covered, not just the roof of the car.",
        ] },
        { h2: "Design and shape", items: [
          "Wall mounted: uses a strong wall, so fewer posts and footings.",
          "4-pole: simple and stable, with lighter posts.",
          "Cantilever: all the load sits on one side, so posts, arms and footings are heavier.",
          "Arch, sail and hyper shapes: more fabric patterning and more fabrication work.",
        ] },
        { h2: "Fabric choice", paras: [
          "International grade PVC coated tensile fabric suits most homes and offices. A PVDF top coat is an upgrade that helps light colours stay cleaner for longer. The colour itself rarely changes the quotation.",
        ] },
        { h2: "Steel, foundations and the site", items: [
          "Height and span decide the steel sections.",
          "Open plots, hillsides and rooftops need bigger footings for wind.",
          "Breaking and restoring tiles or concrete adds work.",
          "A weak wall may need a steel back-frame or extra column.",
          "Narrow lanes, rooftops or restricted working hours affect installation.",
          "Gutters, lighting and custom paint colours are extras.",
        ] },
        { h2: "Before you ask for a quotation", items: [
          "Number of cars and the bay size, including the width for doors to open.",
          "Tallest vehicle that will use the shade, including vans and buses.",
          "Photos of the spot and a plot plan with the gate and boundary wall marked.",
          "Any society or authority rules you have received in writing.",
          "Whether the shade is for a home, a plaza or a workplace, since access and hours differ.",
        ] },
        { h2: "Same cars, different quotation: a house and a plaza", paras: [
          "A two car shade at a house usually has one gate, an easy driveway and working hours that suit the family. The same two car shade at a plaza may need work after shop hours, lifting equipment to reach the frame, and approval from the plaza management. Those differences change the quotation even when the covered area is the same.",
        ] },
        { h2: "Parking shed lene se pehle kya poochein", items: [
          "Kitni bays chahiye: kitni gaariyan rakhni hain aur har gaari ka size kya hai.",
          "Gaari ki height: SUV ya van ke liye ooncha clearance chahiye, jo frame ki height badalta hai.",
          "Open sides aur hawa ki direction: kaunsi taraf se hawa aur baarish aati hai, us ke hisab se side closed ya open rakhni hai.",
          "Free site survey aur likhit quotation: survey ke baad hi size aur scope tay hota hai, phone par nahi.",
        ] },
        { h2: "How to compare quotations", items: [
          "Fabric type and its expected life.",
          "Steel sizes, primer and paint or galvanising.",
          "Footing size and anchor bolts.",
          "Warranty terms in writing. Ours is a structural warranty of up to 15 years, with exact terms in the quotation.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Kya fabric-only qeemat poore shade jitni hoti hai?", a: "Nahi. Fabric-only offer mein steel frame, footings aur installation shamil nahi hote, jo aksar kaam ka bada hissa hote hain. Free site survey ke baad hum likhit quotation dete hain taake aap barabar cheezein compare kar sakein." },
        { q: "What decides the cost of a car parking shed in Pakistan?", a: "The number of cars, the span, the design, the fabric grade, the foundation and how easy the site is to work on. We give a written quotation after the free survey; try the shade selector first if you are not sure which design you need." },
        { q: "Tensile fabric ki price Pakistan mein kitni hoti hai?", a: "Fabric ki qisam (PVC ya HDPE net), span, steel, bays aur jagah ki halat par depend karti hai, is liye ek rate sab ke liye durust nahi. Free site survey ke baad likhit quotation milti hai. Call: 0302 4001063." },
        { q: "Is tensile fabric price the same as the full shade price?", a: "No. Fabric is only one part; the steel frame, foundations, welding and installation are separate work. Ask for a written quotation that lists all of them after a free site survey." },
        { q: "Parking shed ka quotation kaise milta hai?", a: "Pehle free site survey hota hai: gaadiyon ki tadad, bay ka size, jagah ki photos aur gate ki jagah naap kar engineer layout tay karta hai. Uske baad likhit quotation mein steel, fabric, foundation aur installation alag alag likhe jate hain. Call ya WhatsApp: 0302 4001063." },
        { q: "Shade ki qeemat phone par kyun nahi batate?", a: "Kyun ke qeemat size, design, fabric, foundation aur jagah ki halat par depend karti hai. Phone par andaza galat ho sakta hai, is liye hum free site survey ke baad likhit quotation dete hain." },
        { q: "Why is a cantilever shade usually more work than a 4-pole shade?", a: "All the load sits on posts on one side, so the posts, arms and footings must be heavier to keep the front open." },
        { q: "Does a cheaper quotation mean the same shade?", a: "Not necessarily. Compare fabric type, steel sizes, footing details, paint and warranty terms line by line." },
        { q: "Kya quotation ke liye pehle drawing bhejni hogi?", a: "Zaroori nahi. Gaari ki tadad, jagah ki photos aur plot plan bhej dein. Hum free survey par size aur height confirm karke likhit quotation dete hain." },
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/shade-installation-time", "Shade installation time"], ["/roof-slab-shade-fixing", "Shade fixing on a roof slab"], ["/two-car-parking-shade", "Two car parking shade"], ["/shade-selector", "Shade selector"], ["/car-parking-shades", "Car parking shades"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"], ["/plaza-parking-shade-lahore", "Plaza parking shade in Lahore"], ["/car-shade-society-approval", "Car shade society approval"], ["/pvc-fabric-shades", "PVC tensile fabric guide"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"]],
    },
  },
  {
    path: "/two-car-parking-shade",
    title: "2 Car & 3 Car Parking Shade: Sizes and Designs | TSP Tensile",
    description:
      "How big a 2 car or 3 car parking shade should be, where the posts go, and which design suits your driveway. Free site survey in Lahore and Islamabad.",
    priority: 0.75,
    page: {
      eyebrow: "Sizing guide · 2 and 3 cars",
      h1: "2 Car and 3 Car Parking Shade: Sizes, Posts and Designs",
      lead: "A 2 car parking shade has to do more than cover two roofs. It needs room for every door to open, a clear path for the person walking past, and posts that never land where a bumper or a door will hit them. This guide explains how we size shades for two and three cars, where the posts go, and which design suits the driveway you actually have, so you can talk to any installer with clear numbers in mind.",
      image: "/images/project_villa_driveway.jpg",
      sections: [
        { h2: "Measure the bay, not the car", paras: [
          "Most family cars are about 1.8 m wide and 4.5 to 4.8 m long, but a shade sized only to the car is too small. A common planning rule is about 2.5 to 3 m of width per car, so doors open fully, and at least 5 to 5.5 m of depth so the bonnet and boot stay dry when rain comes in at an angle. An SUV, a high-roof van or a car with a roof carrier needs more height at the front edge.",
        ] },
        { h2: "Typical layouts for two and three cars", items: [
          "Two cars side by side: the most common layout in 10 marla and 1 kanal houses. Width is the deciding measurement.",
          "Two cars in tandem (one behind the other): common in 5 marla houses with a long, narrow driveway. A wall mounted shade usually fits best.",
          "Three cars side by side: suits 1 kanal and larger plots, offices and farmhouses. A cantilever or 4-pole frame with a wider span is normal here.",
          "Two cars plus a motorcycle: worth planning at survey time, because a bike needs its own dry corner away from the car doors.",
        ] },
        { h2: "Where the posts go", paras: [
          "Posts are the part people regret most when they are in the wrong place. With a cantilever shade, all posts stand on one side or at the back, so both cars drive in freely. With a wall mounted shade, there are no posts at all if the wall is solid brick or RCC. A 4-pole shade is the most stable and simplest, but its front posts must sit outside the door swing of both cars. At the survey we mark post positions on the ground with you before anything is fabricated.",
        ] },
        { h2: "Which design suits which driveway", items: [
          "Narrow driveway beside a strong boundary wall: wall mounted.",
          "Wide driveway, cars parked nose-in, gate traffic in front: cantilever, so the front stays open.",
          "Open lawn, farmhouse or office plot: 4-pole or double-side frame.",
          "Front elevation matters most: arch or sail shape over the same footprint.",
        ] },
        { h2: "Rain, slope and the neighbour’s wall", paras: [
          "A shade for two or three cars collects a lot of rain water. The fabric is given a fall towards one drain point inside your plot, and a gutter can be added so water does not pour onto a gate, a path or a neighbour’s wall.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "2 gaariyon ke shade ke liye kitni jagah chahiye?", a: "Aam taur par har gaari ke liye taqreeban 2.5 se 3 meter chaurai aur 5 se 5.5 meter lambai rakhi jati hai, taa ke darwaze aaram se khulein aur bonnet aur dikki bhi dhakay rahein. Asal size hum free site survey par naap kar batate hain." },
        { q: "Can I add a third car to an existing two car shade later?", a: "Often yes, if the frame is designed for it. Tell us at survey time if a third car is likely, and we can plan the post position and footing so the shade can be extended neatly later." },
        { q: "Is a cantilever or wall mounted shade better for two cars?", a: "If you have a solid wall along the driveway, wall mounted is usually simpler. If the wall is weak or the cars park away from the wall, a cantilever keeps the front open without a post between the cars." },
      ],
      links: [["/car-parking-shades", "car parking shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/gate-entrance-shade", "Gate entrance shade"], ["/corner-plot-car-shade", "Corner plot car shade"]],
    },
  },
  {
    path: "/farmhouse-parking-shade",
    title: "Farmhouse Parking Shade | Guest & Family Parking | TSP Tensile",
    description:
      "Parking shades for farmhouses on Park Road, Chak Shahzad and around Lahore: long rows for guest cars, open-ground wind design and rain drainage.",
    priority: 0.7,
    page: {
      eyebrow: "Farmhouses · Islamabad and Lahore",
      h1: "Farmhouse Parking Shade for Family and Guest Cars",
      lead: "A farmhouse parking shade works harder than a porch shade in town. The ground is open, so wind hits it from every side; guest cars arrive in numbers for weddings and weekends; and the shade is often the first thing visitors see from the gate. We design farmhouse parking shades for Park Road and Chak Shahzad in Islamabad and for farmhouses around Lahore, built for open-site wind and planned around how the farmhouse is actually used.",
      image: "/images/luxury_car_parking.webp",
      sections: [
        { h2: "Plan for everyday cars and event days", paras: [
          "Most farmhouses have two kinds of parking: the family’s own cars near the house, and guest parking that fills up on event days. We usually suggest a well-finished shade for the family cars and a longer, simpler row for guests. A double-side frame, with one line of posts in the middle and cars on both sides, covers the most cars for the least ground.",
        ] },
        { h2: "Open ground means more wind", paras: [
          "In a town house, walls and neighbours break the wind. On open farmland nothing does, and wind can lift fabric from underneath. Posts sit on bigger concrete footings with anchor bolts sized for the exposure, the fabric is tensioned harder so it does not flap, and the shape is chosen so wind spills off rather than pushing on a flat surface. In Islamabad the same design also has to shed hail.",
        ] },
        { h2: "Ground, drainage and mud", items: [
          "Soft or filled ground is checked at survey; footings are sized for what is actually under the surface.",
          "Rain water from a long row is a lot of water, so the fall is planned towards a drain, a soakaway or the lawn, not onto the driveway.",
          "If the parking area is still kacha, we suggest finishing the floor first or at least levelling it, so footings and floor levels line up.",
        ] },
        { h2: "Looks from the gate", paras: [
          "Because the parking is often the first view from the gate, many owners choose a cantilever or sail shape for the family bays and a colour that matches the house trim. Light colours such as white, off-white and beige stay coolest under the summer sun.",
        ] },
        { h2: "Lighting and power", paras: [
          "Event parking is used after dark. Conduit for lights can be planned into the frame before it is painted, which is neater than clamping lights on later. Plan any EV charging point at the same stage.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Farmhouse par shade hawa mein ura to nahi jayega?", a: "Khuli jagah par hawa zyada hoti hai, is liye hum bari foundation, mazboot anchor bolts aur tight tension rakhte hain. Survey par engineer jagah dekh kar design aur foundation ka size tay karta hai." },
        { q: "Which design covers the most guest cars?", a: "A double-side parking shade, with one row of posts in the middle and cars parked on both sides, covers the most cars for the ground it uses." },
        { q: "Do you work on farmhouses outside the city?", a: "Yes. We cover farmhouses on Park Road and Chak Shahzad from our G-12/4 workshop in Islamabad, and farmhouses around Lahore from our Ferozepur Road workshop." },
      ],
      links: [["/double-side-parking-shade", "Double-side parking shade"], ["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/marquee-tensile-shade", "Marquee and shadi hall canopy"], ["/two-car-parking-shade", "2 car and 3 car parking shade"], ["/car-parking-shades", "car parking shade"], ["/cattle-shed-shade", "Cattle and livestock shade"]],
    },
  },
  {
    path: "/padel-court-shade",
    title: "Padel Court Shade & Roof Canopy | TSP Tensile",
    description:
      "Tensile roof canopies over padel courts: clear height for lobs, rain cover, glare control, wind design and lighting. Free survey in Lahore and Islamabad.",
    priority: 0.7,
    page: {
      eyebrow: "Sports · Padel courts",
      h1: "Padel Court Shade and Roof Canopy",
      lead: "A padel court roof lets a club keep playing through summer afternoons and monsoon showers, which is when uncovered courts sit empty. Covering a padel court is very different from covering a car: the roof has to be high enough for lobs, free of posts inside the playing area, even in the light it lets through, and strong enough for wind on a large open span. We design and build tensile roof canopies for padel courts in Lahore, Islamabad and Rawalpindi.",
      image: "/images/project_sports_arena_padel.jpg",
      sections: [
        { h2: "Clear height and a post-free court", paras: [
          "A standard padel court is 20 m long and 10 m wide, enclosed by glass and mesh. Players lob the ball high, so the roof must stay well above the playing area, with all posts standing outside the court enclosure. The club should confirm the clear height its players and any competition rules need; we design the frame and span around that height, not the other way round.",
        ] },
        { h2: "Light and glare", paras: [
          "Players look up to track the ball, so harsh bright spots and hard shadows are a problem. Translucent white PVC tensile fabric spreads daylight evenly across the court, and the fabric shape can be set so the low morning or evening sun does not shine straight into players’ eyes at either end.",
        ] },
        { h2: "Rain cover on a large span", items: [
          "The fabric is given a clear fall so water runs to the sides, outside the glass walls.",
          "Gutters and downpipes take water away from the court surface and the walkways.",
          "Open sides keep air moving, so the court does not become a hot box in summer.",
          "Side curtains can be discussed where driving rain is a concern.",
        ] },
        { h2: "Wind, foundations and the existing court", paras: [
          "A roof over a court is a big surface, and wind load is the main design case. Posts sit on concrete footings sized by our engineer, placed so they do not disturb the court slab or the glass panel fixings. If the court is already built, we survey its layout and services first and plan footings around them.",
        ] },
        { h2: "Lighting, fans and multiple courts", paras: [
          "Floodlight brackets, cable routes and fans are easier and neater when they are designed into the steel frame. For clubs with two or more courts side by side, one continuous canopy can cover them with shared posts between courts.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Padel court par shade lagane se khel mein roshni kam to nahi hoti?", a: "Safed translucent PVC fabric din ki roshni ko barabar phaila deta hai, is liye court par tez dhoop ke dhabbe aur gehre saaye nahi bante. Raat ke liye lights frame mein hi plan ki ja sakti hain." },
        { q: "Can you add a roof over a padel court that is already built?", a: "Usually yes. We survey the court, glass fixings and drainage first, and place footings outside the court enclosure so the playing surface is not disturbed." },
        { q: "Is the canopy waterproof?", a: "Yes. PVC coated tensile fabric is waterproof, and the roof is shaped so rain runs off to the sides and into gutters, away from the court." },
      ],
      links: [["/swimming-pool-shade", "Swimming pool shade"], ["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/tensile-structure-islamabad", "Tensile structures in Islamabad"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"], ["/cricket-nets-shade", "Cricket nets shade"]],
    },
  },
  {
    path: "/plaza-parking-shade-lahore",
    title: "Plaza Parking Shade in Lahore: Tenant and Visitor Bays",
    description:
      "Plaza parking shade in Lahore for tenants and visitors: double-side rows, clear bay widths and monsoon drainage. Free site survey: 0302 4001063.",
    priority: 0.75,
    page: {
      city: "Lahore",
      eyebrow: "Plaza parking · Lahore",
      h1: "Plaza Parking Shade in Lahore",
      lead: "A plaza parking shade covers tenant and visitor bays with a tensile fabric roof on steel posts, so cars stay dry and shaded through the day. The layout is planned around how people park: double-side rows where the bays share one line of posts, clear lanes for turning, and drainage that carries monsoon water away from the bays. Send us your plot plan, the number of bays and the entry point, and we will confirm the layout at the free site survey.",
      image: "/images/commercial.webp",
      sections: [
        { h2: "Plan the bays first", items: [
          "Count tenant bays and visitor bays separately, because visitors need easy entry from the road.",
          "Keep a clear lane for reversing and turning, so a full row can leave at the same time.",
          "Mark the gate and any pedestrian path before fixing posts, so no post blocks a door or a walkway.",
        ] },
        { h2: "Double-side rows or a single row", paras: [
          "A double-side shade puts one line of posts between two rows of bays, so fewer posts cover more cars. A single row suits a narrow plot or a short frontage, where the posts sit along one edge. Our engineer checks the span for your bay width and vehicle size at the survey.",
        ] },
        { h2: "Drainage on a busy plaza", items: [
          "Slope the roof so rain runs away from the bays and toward the drainage route.",
          "Plan where the downpipes land, so water does not flow across the entry.",
          "Check the ground level; a low corner of the plot needs a raised footing or a drain.",
        ] },
        { h2: "Height and wind for a plaza", paras: [
          "Plaza shades are often wider and taller than home shades, so the steel and foundations are sized for the span and the wind exposure at your site. If delivery vans or buses enter the plaza, tell us their height at the survey.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "How many cars can one plaza parking shade cover?", a: "We confirm the bay count at the free survey, because it depends on the plot width, the bay size and whether the rows are single or double-side. Send us the plan and the number of bays." },
        { q: "Plaza mein visitor parking ke liye alag shade chahiye?", a: "Zaroori nahi, lekin aksar behtar hota hai. Visitor bays ko entry ke qareeb rakhein taake log asani se park karein, aur tenant bays andar ki taraf rakhein. Survey par hum is layout ko confirm karte hain." },
        { q: "Can a plaza shade be fixed to a rooftop or a parking deck?", a: "That needs a different check. The roof slab, its load and the waterproofing decide whether fixing is safe, so we inspect the structure before we quote." },
      ],
      links: [["/double-side-parking-shade", "Double-side parking shade"], ["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/high-vehicle-parking-shade", "Shade height for vans and buses"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/ev-charging-shade", "EV charging shade"]],
    },
  },
  {
    path: "/high-vehicle-parking-shade",
    title: "Parking Shade for SUVs, Vans and Coasters | TSP Tensile",
    description:
      "Shade height and clear bay size for SUVs, vans, coasters and school buses, planned on site. Free survey: 0302 4001063.",
    priority: 0.75,
    page: {
      eyebrow: "Tall vehicles · Parking shade",
      h1: "Parking Shade for SUVs, Vans and Coasters",
      lead: "A parking shade for a van, a coaster or a school bus needs more clear height and a wider bay than a car shade, or the roof will catch the vehicle or block the entry. We set the height from the tallest vehicle that will use the bay, then add room for roof racks and the wind we expect at the site.",
      image: "/images/project_cantilever_parking.webp",
      sections: [
        { h2: "Height: measure the tallest vehicle", items: [
          "Measure the roof height of the tallest vehicle, with its load and any roof rack.",
          "Add clearance above the roof, so the vehicle does not touch the fabric when it enters or leaves.",
          "Check the lowest point of the roof, usually the edge nearest the entry, because that is where a tall vehicle touches first.",
        ] },
        { h2: "Bay width and turning", items: [
          "Coasters and buses need longer bays and a wider turning area than a car.",
          "Two cars side by side need more width than the cars themselves, so doors can open.",
          "Keep posts out of the swing path of the vehicle doors and mirrors.",
        ] },
        { h2: "What to plan for each vehicle", items: [
          "Vans and minibuses: a tall clear height along the whole bay.",
          "School buses and coasters: long bays, a clear drop-off area and room for morning traffic.",
          "SUVs and pickups: the height is often set by the roof rack, so measure it.",
        ] },
        { h2: "Steel and wind for a tall shade", paras: [
          "A tall shade catches more wind, so the steel sections and footings are sized for the height and the exposure at your site. Our engineer checks the height and span during the free survey and confirms them in the written quotation.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "What height is needed for a van or coaster parking shade?", a: "There is no single number, because the height depends on the vehicle, its roof rack and how it enters the bay. Tell us the tallest vehicle and we will confirm the clear height at the free survey." },
        { q: "Bus ya van ke liye shade mein kitni jagah chahiye?", a: "Bus ya van ke liye bay ki lambai aur chaurai dono zyada chahiye, taake gaari asani se mud sake aur darwazay khul sakein. Apne gate aur parking ki size bhejein, hum survey par sahi jagah confirm karte hain." },
        { q: "Will a tall shade stay stable in strong wind?", a: "It can, when the steel, footings and fabric are designed for the height and the wind at your site. We do not promise a wind rating without the survey and design." },
      ],
      links: [["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/plaza-parking-shade-lahore", "Plaza parking shade in Lahore"], ["/shade-selector", "Which shade do I need?"], ["/school-bus-parking-shade", "School bus parking shade"]],
    },
  },
  {
    path: "/car-shade-society-approval",
    title: "Car Shade Approval from DHA, Bahria and CDA | TSP Tensile",
    description:
      "What to ask your society before a car shade: drawings, height and projection limits. Rules differ by society, so get them in writing. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Approvals · Society parking",
      h1: "Car Shade Approval: What to Ask DHA, Bahria and CDA",
      lead: "Many societies and development authorities may ask for approval before a car shade is built, but the rules, the forms and the limits on height and projection differ from one society to another. Ask the society office for its current written rules, then bring those rules and your site plan to the free survey so the design fits them from the start.",
      image: "/images/engineering_detail.webp",
      sections: [
        { h2: "Questions to ask the society office", items: [
          "Is a car shade allowed in front of the house, on the driveway, or only inside the plot line?",
          "Is a drawing or site plan needed, and in what size or format?",
          "What is the maximum height, and how far can the roof project past the plot line?",
          "Is a fee, a no-objection letter or an inspection part of the process, and who signs it?",
          "Are there rules on the roof material or colour?",
        ] },
        { h2: "Do I need society approval for a car shade?", paras: [
          "It depends on your society. Rules differ between DHA, Bahria Town and CDA sectors, so ask the society office for its written requirements on height and projection before work starts. Bring that paper to the free site survey, and our engineer will design the shade to fit what the society allows.",
        ] },
        { h2: "What to bring to the survey", items: [
          "The society rules or the written notice you received, if you have them.",
          "A plot plan with the house, gate, driveway and boundary wall marked.",
          "Photos of the spot, and the number and size of vehicles to cover.",
        ] },
        { h2: "Height and projection", paras: [
          "A car shade is designed within the rules you receive, so the height, the reach of the roof and the position of the posts come from the society, not from us. If the society sets a limit, we design the shade to stay within it and show that limit on the drawing.",
        ] },
        { h2: "After approval", paras: [
          "Keep the approval letter with your papers, and check the final shade position against the approved drawing before the work starts.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Do I need society approval for a car shade in DHA or Bahria?", a: "Possibly. Each society and authority has its own rules, so ask the office for the current written requirements before you order." },
        { q: "Society approval ke bina shade lagwa sakte hain?", a: "Ye society ke rules par depend karta hai. Kai jagah pehle approval mangi jati hai, is liye pehle society office se poochein. Rules milne par hum design unke mutabiq banate hain." },
        { q: "Who checks the drawing, you or the society?", a: "The society or authority checks it against its own rules. We prepare the design and site details, and we can revise them to match the rules you receive." },
      ],
      links: [["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shade-dha-lahore", "Car parking shade in DHA Lahore"], ["/car-parking-shade-bahria-town-lahore", "Car parking shade in Bahria Town Lahore"], ["/car-parking-shade-dha-islamabad", "Car parking shade in DHA Islamabad"], ["/corner-plot-car-shade", "Corner plot car shade"]],
    },
  },
  {
    path: "/rooftop-water-tank-solar-shade",
    title: "Rooftop Water Tank & Solar Inverter Shade | TSP Tensile",
    description:
      "Shade for rooftop water tanks, solar inverters and batteries: cooler water, less heat on equipment, wind-safe fixing and room for maintenance. Free survey.",
    priority: 0.6,
    page: {
      eyebrow: "Rooftops · Tanks & inverters",
      h1: "Rooftop Water Tank and Solar Inverter Shade",
      lead: "A rooftop water tank or solar inverter shade is a small tensile canopy fixed over the equipment so direct summer sun no longer heats the water or the electronics. It keeps tank water noticeably cooler, protects inverters, batteries and cables from sun and rain, and leaves open sides and enough height for plumbers and technicians to work. We survey the roof, then design a light steel frame fixed to columns or the roof slab and cover it with waterproof PVC tensile fabric.",
      image: "/images/engineering_detail.webp",
      sections: [
        { h2: "Why shade a rooftop tank or inverter?", items: [
          "Water tanks in full sun get hot in May and June; a fabric roof blocks the direct sun on the tank and lid.",
          "Inverters and batteries work best when they are kept out of direct sun, so a shade helps them run cooler; follow the maker’s placement advice as well.",
          "Rain and dust are kept off cable joints, breakers and the inverter body.",
          "Plastic tanks, pipes and cable insulation age more slowly out of direct UV.",
        ] },
        { h2: "Size and height: leave room to work", paras: [
          "We size the canopy from the equipment footprint plus a working margin on every side, so a technician can open the tank lid, reach valves and stand in front of the inverter. Height is set so a person can stand upright under the shade and the tank lid can be fully opened. Where tanks are on a raised stand, the canopy sits above the stand height rather than on the tank itself.",
        ] },
        { h2: "Fixing to the roof safely", paras: [
          "Rooftops are the windiest part of a building, so the frame is the important part. Posts are fixed to existing RCC columns or beams, or bolted to the slab through base plates, after our engineer checks the roof on site. We avoid cutting into the waterproofing where possible, and seal every fixing that goes through it.",
          "A low, simple shape (a flat sail with a clear fall, or a small pitched canopy) catches less wind than a tall one.",
        ] },
        { h2: "Airflow and solar panels", paras: [
          "Inverters and battery cabinets need air around them, so the canopy has open sides and the fabric is kept well above the equipment. If solar panels are on the same roof, we position the canopy so it does not shade the panels during the main generating hours.",
        ] },
        { h2: "Rain, drainage and care", paras: [
          "The fabric is given a clear slope so rain runs off away from the inverter and towards the roof drains. Care is simple: wash off dust with water once or twice a year and check the fixings after a big storm.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Does a shade make tank water cooler?", a: "It stops direct sun falling on the tank, which is what heats the water most in summer, so the water stays cooler than in an unshaded tank. Air still moves around the tank because the sides stay open." },
        { q: "Kya inverter ke upar shade lagane se garmi kam hoti hai?", a: "Ji haan, seedhi dhoop inverter aur battery par nahi parti, is liye woh kam garam hote hain. Shade ke side khule rakhe jate hain taa ke hawa chalti rahe aur technician aaram se kaam kar sake." },
        { q: "Will the frame damage my roof waterproofing?", a: "We fix to columns or beams where we can, and every fixing that passes through the slab is sealed. Our engineer checks the roof and its waterproofing at the free site survey first." },
      ],
      links: [["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade in Lahore"], ["/sail-shade", "Sail and hyper shades"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"]],
    },
  },
  {
    path: "/cricket-nets-shade",
    title: "Cricket Nets & Sports Academy Shade | TSP Tensile",
    description:
      "Tensile shade over cricket nets and academy practice lanes: clear height, posts outside the lanes, even light, rain cover and wind design. Free site survey.",
    priority: 0.6,
    page: {
      eyebrow: "Sports · Cricket nets",
      h1: "Cricket Nets and Sports Academy Shade",
      lead: "A cricket nets shade is a tensile fabric roof over practice lanes, so an academy or school can keep coaching through hot afternoons and light rain. It needs more clear height than most shades, posts kept outside the lanes and run-ups, and translucent fabric that spreads light evenly so batters can pick up the ball. We design and build these roofs for academies, schools and clubs in Lahore, Islamabad and Rawalpindi.",
      image: "/images/project_sports_arena.jpg",
      sections: [
        { h2: "Clear height over the nets", paras: [
          "Balls go up off the bat and bowlers need full arm height, so the roof must sit well above the top of the net frame. The academy decides how high its coaches want the roof; we design the steel frame and span around that height, with the net frame hung separately or fixed to our columns if planned in from the start.",
        ] },
        { h2: "Posts, lanes and run-ups", items: [
          "Columns stand outside the lanes and away from the bowlers’ run-ups.",
          "Several lanes side by side can share one continuous canopy, with columns only at the ends or between lane groups.",
          "Long lanes are covered end to end, including the batter’s crease and the bowling end.",
          "Footings are placed so they do not cut through artificial turf or the concrete strip under it.",
        ] },
        { h2: "Net, mesh or fabric roof?", paras: [
          "Shade net cuts sun but lets rain through and wears faster. PVC coated tensile fabric keeps out both sun and rain, so practice continues after a shower. Translucent white fabric lets soft daylight through without hard shadows on the pitch.",
        ] },
        { h2: "Light, wind and side screens", paras: [
          "Hard shadow lines across a pitch make the ball hard to see, which is why the fabric shape is set to avoid low sun shining straight down a lane. Open sides keep air moving. A long roof is a large wind surface, so posts sit on concrete footings sized by our engineer for the site’s wind exposure. Floodlights and fans are easier to fit when they are planned into the frame.",
        ] },
        { h2: "Care and survey", paras: [
          "Hose off dust once or twice a year, keep balls and kit from being stored on the fabric, and have the tension checked after a storm. Every project starts with a free site survey of the ground, lanes and drainage.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Can you roof cricket nets that are already built?", a: "Usually yes. We survey the lanes, turf and drainage first, then place columns outside the lanes and run-ups so the existing nets keep working." },
        { q: "Cricket nets par fabric lagane se ball nazar aati rahegi?", a: "Ji haan, safed translucent PVC fabric roshni ko barabar phailata hai, is liye pitch par gehre saaye nahi bante aur ball saaf nazar aati hai." },
        { q: "Is the roof waterproof?", a: "Yes. PVC coated tensile fabric is waterproof, and the roof is given a fall so rain runs to the sides and away from the pitches." },
      ],
      links: [["/padel-court-shade", "Padel court shade"], ["/school-and-mosque-shades", "School and mosque shades"], ["/tensile-structure-lahore", "Tensile structures in Lahore"], ["/shade-net-hdpe", "Shade net vs PVC fabric"]],
    },
  },
  {
    path: "/cattle-shed-shade",
    title: "Cattle & Livestock Shade for Farms | TSP Tensile",
    description:
      "Shade for cattle, buffaloes and goats on farms: open-sided steel frames, ventilation, roof height, drainage and easy cleaning. Free survey: 0302 4001063.",
    priority: 0.6,
    page: {
      eyebrow: "Farms · Livestock",
      h1: "Cattle and Livestock Shade for Farms",
      lead: "A cattle shed shade is an open-sided steel frame with a fabric or sheet roof that keeps sun and rain off animals while letting air move freely. For dairy and livestock farms, the main design points are enough roof height for ventilation, a roof direction that keeps the floor shaded through the day, and a layout that is easy to clean and feed. We design and build livestock shades on farms around Lahore, Islamabad and Rawalpindi.",
      image: "/images/project_steel_engineering.jpg",
      sections: [
        { h2: "Open sides and ventilation", paras: [
          "Animals give off a lot of heat, so a livestock shade works best with open sides and a high roof that lets hot air rise and escape. Curtains on the windward side can be added for winter or driving rain and rolled up in summer.",
        ] },
        { h2: "Height, width and roof direction", items: [
          "Eave height high enough for good airflow and for a tractor or trolley to pass where needed.",
          "Width planned around the number of animals, feeding lanes and walkways.",
          "Long axis set so the floor under the roof stays shaded for most of the day.",
          "Clear spans where possible, so posts do not block cleaning and movement.",
        ] },
        { h2: "Fabric roof or steel sheet?", paras: [
          "PVC coated tensile fabric reflects sun and stays cooler underneath than bare metal sheet, and it is quiet in rain. Steel or insulated sheet suits larger, fully enclosed barns. Many farms use fabric over open feeding and resting areas and sheet over stores; our engineer helps you decide at the survey. For calf pens or poultry where airflow matters more than rain cover, shade net is also an option.",
        ] },
        { h2: "Floors, drainage and cleaning", paras: [
          "Water from the roof should be led away from the floor so the shed stays dry. Floors slope to a drain, troughs sit at the edge for easy filling, and posts are kept away from scraping lanes. Steel frames are primed and painted to resist moisture and manure, and fabric can be hosed down.",
        ] },
        { h2: "Planning and survey", paras: [
          "Tell us the number and type of animals, how you feed and clean, and whether the shed may be extended later. We survey the land, check the ground for footings and plan a frame that can grow with the farm.",
          CALL,
        ] },
      ],
      faqs: [
        { q: "Is fabric strong enough for a cattle shed roof?", a: "Yes, PVC coated tensile fabric on a properly designed steel frame handles sun, rain and wind. Our structural work carries a warranty of up to 15 years, with the terms written in the quotation." },
        { q: "Bhenson aur gaaye ke liye shed kitna ooncha hona chahiye?", a: "Shed itna ooncha hona chahiye ke garam hawa upar se nikal jaye aur zaroorat ho to trolley guzar sake. Hum survey par janwaron ki tadaad aur safai ke tareeqe dekh kar oonchai tay karte hain." },
        { q: "Can the shed be extended later?", a: "Yes. We can design the frame in bays so more bays can be added in the same line when the herd grows." },
      ],
      links: [["/farmhouse-parking-shade", "Farmhouse parking shade"], ["/industrial-shed-lahore", "Industrial sheds in Lahore"], ["/shade-net-hdpe", "Shade net vs PVC fabric"], ["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"]],
    },
  },
  {
    path: "/gate-entrance-shade",
    title: "Gate and Entrance Shade for Homes | TSP Tensile",
    description: "Shade over your front gate and boundary wall: wall strength, gate swing and rain run-off onto the street. Free site survey and written quote. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Gate & entrance shade",
      h1: "Gate and Entrance Shade for Your Home",
      lead: "A shade over the front gate keeps the entrance dry in monsoon and shields visitors, drivers and the gate motor from hot afternoon sun. It can be fixed to a strong boundary wall or stand on its own posts, so the wall, the gate swing and the way rain runs off are checked before any fabric is cut. We give a written quotation after a free site survey.",
      image: "/images/project_residential_gate.jpg",
      sections: [
        { h2: "What the wall or posts must carry", items: [
          "A solid brick or RCC boundary wall is the usual fixing point.",
          "A weak or hollow wall gets a steel back-frame or a separate column.",
          "Our engineer checks the wall and the wind exposure during the survey, before any steel is cut.",
        ] },
        { h2: "Keep the gate swing clear", paras: [
          "The frame is planned so a swing or sliding gate opens fully without hitting a post or beam. Measure the gate height, the width of the opening and the clear height you want over the entrance, then mark them on a plot plan for the survey.",
        ] },
        { h2: "Where the rain goes", items: [
          "The fabric is sloped so water runs off the far edge, not onto the gate or the footpath.",
          "Gutters or a drip edge are added where run-off would fall on the street.",
          "Ask about projection over the road: local rules differ, so check them before work starts.",
        ] },
        { h2: "Fabric and colour at the entrance", paras: [
          "International grade PVC coated fabric is waterproof and blocks UV. Light colours keep the entrance cooler, and a PVDF top coat helps them stay cleaner for longer.",
        ] },
        { h2: "Care before the monsoon", items: [
          "Brush dust and leaves off the fabric before the rains.",
          "Check the fixings and posts after strong storms.",
          "Use water and a soft brush and avoid harsh chemicals. The full cleaning guide is on the cleaning page.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a shade be fixed over a gate that opens onto the road?", a: "Yes, if the frame clears the gate swing and your area allows the projection. We plan the posts around the gate during the free survey and check the society rules with you." },
        { q: "Gate ke upar shade kis cheez par lagta hai?", a: "Aam taur par solid deewar ya alag steel posts par. Deewar ki halat survey mein engineer check karta hai; kamzor deewar par steel back-frame ya column lagta hai. Call ya WhatsApp: 0302 4001063." },
        { q: "Will rain from the shade fall on the gate or the street?", a: "The fabric is sloped to send water to the far edge, and gutters or a drip edge are added where the run-off would reach the street. The survey shows the exact drainage line." },
      ],
      links: [["/car-shade-society-approval", "Car shade and society approval"], ["/clean-tensile-shade", "How to clean a tensile shade"], ["/walkway-canopy", "Walkway canopies"], ["/shade-selector", "Shade selector"]],
    },
  },
  {
    path: "/school-bus-parking-shade",
    title: "School Bus and Van Parking Shade | TSP Tensile",
    description: "Parking shade for school buses, vans and coasters: bay length, clear height, morning drop-off and steel for heavy vehicles. Free site survey, call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "School bus & van parking",
      h1: "School Bus and Van Parking Shade",
      lead: "A school bus or van parking shade keeps vehicles cool and dry while they wait for the morning drop-off, and protects seats and paint from sun. These vehicles are long and tall, so the bays need more length and clear height than a car shade. The layout is set on a free site survey before any steel is cut, and we give a written quotation afterwards.",
      image: "/images/project_cantilever_parking.webp",
      sections: [
        { h2: "Bay length and layout", items: [
          "Measure the longest bus or coaster you will park, then add space at both ends for doors and turning.",
          "Place posts between bays, not in the line of the doors.",
          "Plan entry and exit so vehicles can leave without reversing across the walkway.",
        ] },
        { h2: "Clear height for buses and vans", paras: [
          "Measure the tallest vehicle, including roof racks and luggage, then add clearance above it. Our high vehicle shade guide explains the minimum we plan for vans and buses, and the survey confirms the final height.",
        ] },
        { h2: "Steel and footings for heavy vehicles", items: [
          "Buses and coasters are heavy, so steel sections and footings are chosen for the load.",
          "Where a vehicle might touch a column, guard posts or a kerb are discussed during the survey.",
          "Wind exposure on an open ground is checked before the frame is designed.",
        ] },
        { h2: "Morning drop-off and student walkways", items: [
          "Keep a clear walkway beside the bays so students do not walk behind moving vehicles.",
          "A walkway canopy can link the bays to the school gate.",
          "Lighting and drainage along the walkway are planned together with the shade.",
        ] },
        { h2: "Fabric and drainage", paras: [
          "PVC coated fabric keeps rain and sun off parked vehicles. The roof is sloped so water runs away from the bays and the walkway, not onto the children waiting there.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "What clear height does a school bus shade need?", a: "Measure the tallest vehicle that will park there and add clearance above it. The survey confirms the final height, and our high vehicle shade guide explains the minimum we plan for vans and buses." },
        { q: "School bus ke liye parking shade mein kitni lambai chahiye?", a: "Sab se lambi gaari ki lambai naap kar us mein aage peechhe thodi jagah rakhi jati hai taake darwaza khul sake aur gaari asani se nikal sake. Exact layout free survey ke baad tay hota hai. Call: 0302 4001063." },
        { q: "Can posts be placed near a school bus bay without blocking the doors?", a: "Yes. Posts are placed between bays and away from the door line, and guard posts can be added where a vehicle might touch a column." },
      ],
      links: [["/high-vehicle-parking-shade", "High vehicle parking shade"], ["/walkway-canopy", "Walkway canopies"], ["/school-and-mosque-shades", "School and mosque shades"], ["/shade-selector", "Shade selector"]],
    },
  },
  {
    path: "/ev-charging-shade",
    title: "EV Charging Shade and Canopy | TSP Tensile",
    description: "Shade for an EV charging point: charger position, cable routing, night lighting and a canopy that keeps the car and charger dry. Free survey, call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "EV charging shade",
      h1: "Shade for EV Charging Points",
      lead: "A canopy over an EV charging point keeps the car, the cable and the charger dry in rain and out of direct sun, which is kinder to the charging unit. The layout depends on where the charger is mounted and how the cable reaches the car, so we plan those details on a free site survey before any steel is cut.",
      image: "/images/project_ev_charging_canopy.jpg",
      sections: [
        { h2: "Where the charger sits", items: [
          "Mount the charger on a wall or post clear of the car door.",
          "Keep it within easy reach of the cable, without stretching the cable across a walkway.",
          "Plan the roof so rain does not run down onto the charger face.",
        ] },
        { h2: "Cable routing", paras: [
          "The charging cable should reach the car inlet without kinks or sharp bends. We plan the path for the supply cable through conduit inside the posts or along the beam, with an accessible box at each joint. The electrician chooses the cable size for your charger.",
        ] },
        { h2: "Lighting for night charging", items: [
          "Lighting under the canopy helps when charging after dark.",
          "Fixtures and their wiring are planned together with the charger supply.",
          "Keep the light out of the driver’s eyes when parking.",
        ] },
        { h2: "Fabric and heat", paras: [
          "Coated PVC fabric shades the car and the charging unit from direct sun. Light colours reflect more heat, which keeps the bay cooler while the car charges.",
        ] },
        { h2: "Who does the electrical work", paras: [
          "We build the steel and fabric. A licensed electrician makes the charger connection and should confirm earthing and the isolator before the charger is switched on.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can you build a shade over an EV charger at my home?", a: "Yes. We plan the canopy around the charger position and the car bay during the free site survey, then give a written quotation. The electrical connection is done by a licensed electrician." },
        { q: "EV charger ke upar shade kaise lagta hai?", a: "Shade ka frame charger ki jagah aur gaari ki bay ke hisaab se banta hai. Cable ka rasta aur light ka plan survey mein tay hota hai, aur charger ka connection licensed electrician karta hai. Call ya WhatsApp: 0302 4001063." },
        { q: "Will rain reach the charger under the shade?", a: "The fabric is sloped to shed rain away from the bay. Where the charger faces the prevailing wind, its position is checked on the survey so water does not run down onto its face." },
      ],
      links: [["/shade-selector", "Shade selector"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-parking-shades", "Car parking shades"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"]],
    },
  },
  {
    path: "/illuminated-tensile-shade",
    title: "Illuminated Tensile Shade with Night Lighting | TSP Tensile",
    description: "Tensile shades with night lighting: where the lights go, cable routing in the frame and the electrician's scope. Free site survey, call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Tensile shade · Night lighting",
      h1: "Illuminated Tensile Shade for Night Use",
      lead: "A tensile shade can be lit at night so the seating, entrance or parking bay stays usable after dark. Lighting is planned together with the frame, not added afterwards: fixtures are placed so they do not glare into the eyes of visitors, and cables run inside the posts or along the beam. The layout is settled on a free site survey before any steel is fixed.",
      image: "/images/project_night_illuminated_canopy.jpg",
      sections: [
        { h2: "Where the lights go", items: [
          "Fixtures sit under the fabric, so the canopy glows softly rather than showing bare lamps.",
          "Positions are chosen to light the walkway, seating or bay, not the road outside.",
          "Glare is checked from the seating or driving position during the survey.",
        ] },
        { h2: "Cable routing", paras: [
          "The supply cable runs through conduit inside the posts or along the beam, with an accessible box at each joint. If a fault ever happens, the cable can be reached without taking down the fabric.",
        ] },
        { h2: "Fabric colour and light", paras: [
          "Light coloured PVC fabric diffuses lamp light well and gives an even glow. Darker colours give deeper shadow and less glow. Ask for a colour sample before you choose.",
        ] },
        { h2: "Who does the electrical work", paras: [
          "We build the steel and fabric. A licensed electrician makes the supply connection, sets the circuit and earthing, and should confirm the isolator before the lights are switched on.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a tensile shade be lit at night?", a: "Yes. Lighting is planned with the frame during the free site survey, and a licensed electrician makes the supply connection." },
        { q: "Raat ko tensile shade ki light kaise lagti hai?", a: "Light shade ke frame ke saath plan hoti hai: fixtures fabric ke neeche lagte hain jo aankhon mein nahi chubhte, aur cable post ya beam ke andar conduit mein jata hai. Electrician ka connection alag se hota hai. Survey ke liye call ya WhatsApp: 0302 4001063." },
        { q: "Will the lights damage the fabric?", a: "Fixtures are mounted on the frame, not pressed against the fabric, so they do not rub or load the cover. The position is confirmed on the survey." },
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/ev-charging-shade", "EV charging shade"], ["/shade-selector", "Shade selector"]],
    },
  },
  {
    path: "/shade-installation-time",
    title: "Shade Installation Time: Survey to Handover | TSP Tensile",
    description: "How long a shade installation takes, step by step from free site survey to handover, and what can delay a job. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Shade installation · Timeline",
      h1: "How Long Shade Installation Takes",
      lead: "Installation time depends on the size of the shade, the type of foundation and how ready the site is, so we do not promise a fixed number of days before the survey. The work moves through clear steps: survey, quotation, workshop fabrication, foundation, erection and fabric fitting, then handover. Each step is planned with you in advance so you know what happens next.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Steps from survey to handover", items: [
          "Free site survey: measurements, ground or wall check, and the shade type agreed.",
          "Written quotation: scope, fabric grade and warranty terms listed.",
          "Workshop fabrication: steel cut and welded in our Lahore and Islamabad workshops.",
          "Foundation and fixing: footings or wall plates prepared on site.",
          "Erection and fabric fitting: frame raised, fabric tensioned and seams checked.",
          "Handover: walk-through with you and the warranty terms explained.",
        ] },
        { h2: "What can delay a job", items: [
          "Site not cleared, or access blocked for the crew and materials.",
          "Society or building approval still pending when work is due to start.",
          "Underground pipes or cables found at the footing position.",
          "Changes to size or height after fabrication has started.",
        ] },
        { h2: "How to keep the job on schedule", items: [
          "Confirm the survey date and clear the parking bay or roof area beforehand.",
          "Decide the fabric colour and grade before fabrication starts.",
          "Book the electrician early if lights or a charger are included.",
        ] },
        { h2: "Why we give a date in the quotation", paras: [
          "A small porch and a long school walkway need very different work. The planned timeline goes into the written quotation after we have seen the site, and we tell you early if anything changes it.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "How many days does a shade installation take?", a: "The timeline is given in the written quotation after the free site survey, because it depends on size, foundation and site readiness." },
        { q: "Shade lagne mein kitna waqt lagta hai?", a: "Waqt shade ke size, foundation aur site ki tayari par depend karta hai. Survey ke baad likhit quotation mein planned timeline di jati hai. Call ya WhatsApp: 0302 4001063." },
        { q: "What is the first step to get a shade installed?", a: "Book a free site survey. We measure the area, check the ground or wall, agree the shade type and then send a written quotation." },
      ],
      links: [["/shade-selector", "Shade selector"], ["/car-parking-shades", "Car parking shades"], ["/pvc-fabric-shades", "PVC fabric shades"]],
    },
  },
  {
    path: "/roof-slab-shade-fixing",
    title: "Shade Fixing on Roof Slab and Terrace | TSP Tensile",
    description: "How a shade is fixed on a terrace or roof slab: slab check, waterproofing around bolts, parapet fixing and load points. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Roof and terrace shades",
      h1: "Shade Fixing on a Roof Slab or Terrace",
      lead: "A shade on a terrace or roof slab must be fixed without cutting the waterproofing or overloading the slab. Before any drilling we check the slab, the parapet and the existing layers, then choose base plates or a frame that spreads the load. Most leaks around a roof shade start at the bolt holes, so each fixing point is planned with the waterproofing in mind and confirmed on a free site survey.",
      image: "/images/detail_structure.jpg",
      sections: [
        { h2: "Check the slab first", items: [
          "Confirm the slab's age, condition and any existing cracks.",
          "Note the load the slab already carries, such as water tanks or solar panels.",
          "Check the parapet height and whether it can take a fixing.",
        ] },
        { h2: "Fixing points and waterproofing", paras: [
          "Bolts are set on base plates with the waterproofing kept intact around each point. Where the membrane has to be opened, it is sealed again with a compatible material before the frame is loaded.",
        ] },
        { h2: "Spreading the load", items: [
          "Base plates spread the load over a wider area of the slab.",
          "Fixing points are placed where the slab can carry them, not at random.",
          "Where the slab cannot take fixings, a freestanding frame on its own footings may be the better choice.",
        ] },
        { h2: "Wind and rain on a roof", paras: [
          "A roof shade catches more wind than a ground-level shade. The frame and fixings are chosen for the wind exposure of your building, and the fabric is sloped so rain runs off away from the slab edge.",
        ] },
        { h2: "Who confirms the slab", paras: [
          "Your structural engineer or builder should confirm that the slab can take the added load. We share the frame layout and fixing points so that check can be made.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Will a shade on my roof cause leaks?", a: "It can if fixings are placed carelessly. We plan each bolt position with the waterproofing in mind and seal any opened membrane again before the frame is loaded." },
        { q: "Chhat par shade lagane se slab ko nuqsan to nahi hoga?", a: "Slab ki halat, parapet aur existing waterproofing survey mein check hoti hai. Fixing points aisi jagah rakhe jate hain jo slab utha sake, aur structural engineer ya builder slab ki capacity confirm karein. Call ya WhatsApp: 0302 4001063." },
        { q: "Can you fix a shade to an existing terrace wall?", a: "Sometimes. A wall mounted shade needs a wall that can carry the fixings. We check the wall and parapet on the free site survey and tell you if a freestanding frame is the safer choice." },
      ],
      links: [["/wall-mounted-shade-lahore", "Wall mounted shade Lahore"], ["/rooftop-restaurant-shade-lahore", "Rooftop restaurant shade in Lahore"], ["/shade-selector", "Shade selector"], ["/rooftop-water-tank-solar-shade", "Rooftop water tank solar shade"]],
    },
  },
  {
    path: "/loading-bay-canopy",
    title: "Loading Bay Canopy for Factories & Warehouses | TSP Tensile",
    description: "Loading bay canopies for factories and warehouses: truck height, rain cover, dock drainage and fixing to the building. Free survey, call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Factories · Loading bays",
      h1: "Loading Bay Canopy for Factories and Warehouses",
      lead: "A loading bay canopy keeps trucks, loaders and goods dry while the bay is in use, so rain does not stop the work. We design the canopy around the tallest vehicle that uses the bay, the turning space in front and the way rain runs off away from the dock door. A free site survey confirms the height, the fixing points and the fabric before any quotation.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Clearance for the tallest truck", items: [
          "Measure the tallest vehicle that uses the bay, including its load.",
          "Keep the lowest point of the fabric above that height, with room to spare.",
          "Check the approach: a canopy set too low stops a truck from backing in.",
          "Allow for the lift height of loading equipment such as forklifts.",
        ] },
        { h2: "Rain and drainage at the dock", paras: [
          "Fabric shades a wide area, so the slope is set to carry rain to the outer edge rather than onto the dock door or the loading crew. Gutters and downpipes are placed away from the bay mouth, and the drainage fall is checked on the survey.",
        ] },
        { h2: "Fixing to the building or on posts", items: [
          "Wall fixed canopies need a sound structural wall, and the wall plates are checked on site.",
          "Freestanding frames on posts suit open yards, with footings sized for wind.",
          "Where the canopy meets an existing sheet roof, the junction is detailed so water cannot get trapped.",
        ] },
        { h2: "Fabric for daily heavy use", paras: [
          "International grade PVC coated tensile fabric is waterproof and UV protected. It flexes under impact instead of cracking like a rigid sheet. Light colours keep the bay cooler, and a PVDF top coat helps the surface stay cleaner where dust and exhaust settle.",
        ] },
        { h2: "Plan the bay with your operations", items: [
          "Note the busiest hours and the vehicles that use the bay each day.",
          "Mark the gate, the staff parking and the walking route on a plan.",
          "Tell us about any lights, cranes or signs the canopy must clear.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a canopy cover a loading bay for trucks?", a: "Yes. The canopy is designed around the tallest vehicle, the turning space and the height of loading equipment, and all of this is checked on the free site survey." },
        { q: "Loading bay ke upar shade kitni oonchi honi chahiye?", a: "Unchai sab se oonchi gaari aur loading equipment ki height par depend karti hai. Survey mein truck ki height naap kar final unchai tay ki jati hai. Call ya WhatsApp: 0302 4001063." },
        { q: "Will rain drain onto the loading dock?", a: "It should not. The slope and gutters are set so water runs to the outer edge, away from the dock door. We check the drainage on the survey and show the layout in the written quotation." },
      ],
      links: [["/factory-parking-shade", "Factory parking shade"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/shade-installation-time", "Shade installation time"]],
    },
  },
  {
    path: "/shop-front-awning",
    title: "Shop Front Awning for Markets & Plazas | TSP Tensile",
    description: "Shop front awnings and walkway canopies for markets and plazas: projection, fixing to the cladding, rain drainage and a clear walkway. Call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Shop fronts · Markets and plazas",
      h1: "Shop Front Awning for Markets and Plazas",
      lead: "A shop front awning gives customers and goods a dry walkway in front of the shop, and it still lets light reach the window. We set the projection, the fixing and the slope around the width of the walkway and the cladding behind it, so the awning does not trap water or block the entrance. The design is confirmed on a free site survey before any quotation.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "How far the awning should project", items: [
          "Walkway width: the projection leaves a clear path for people and trolleys.",
          "Shop sign and light: the awning is kept clear of the fascia and signage.",
          "Neighbouring fronts: a continuous line along a plaza looks better and drains better.",
        ] },
        { h2: "Fixing to the cladding", paras: [
          "Awnings are fixed to the building face with brackets sized for the load and the wind. Where the cladding is tile, stone or aluminium composite, the fixing points are chosen for that material and sealed so water does not run into the wall.",
        ] },
        { h2: "Drainage and monsoon rain", paras: [
          "The fabric slopes toward a gutter at the outer edge, and downpipes are placed where they do not drip onto the walkway or the entrance. In monsoon rain this keeps the footpath usable in front of the shops.",
        ] },
        { h2: "Fabric and colour", items: [
          "PVC coated tensile fabric in light colours keeps the front cooler.",
          "Colour choice affects both the look of the building and how visible the signage is.",
          "The fabric can be cleaned with water and a soft brush to keep it looking new.",
        ] },
        { h2: "Shared plazas and markets", paras: [
          "In shared plazas and markets, the awning line, height and colour are often agreed with the building owner or the plaza management before fabrication. We can work from a plan of the frontage and the walkway.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "Can a shop front awning be fixed to an existing shop?", a: "Usually yes, if the cladding or wall can take the brackets. We check the wall type and fixing points on the free site survey and tell you if a freestanding frame is the better choice." },
        { q: "Dukan ke samne awning kitna nikalna chahiye?", a: "Ye walkway ki chaurai aur sign ki jagah par depend karta hai. Survey mein walkway naap kar projection tay ki jati hai, taake log aur trolley aram se guzar sakein. Call ya WhatsApp: 0302 4001063." },
        { q: "Will the awning block my shop sign?", a: "It can if it is placed carelessly, so the height and projection are set around your fascia and signage at the survey. The written quotation shows the final layout before fabrication starts." },
      ],
      links: [["/entrance-canopy", "Entrance canopies"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/shade-installation-time", "Shade installation time"]],
    },
  },
  {
    path: "/corner-plot-car-shade",
    title: "Car Shade for Corner Plots & Two-Road Houses | TSP Tensile",
    description: "Car shade for corner plots and houses with two entrances: post positions, gate swing, turning space and wall fixing. Free survey, call 0302 4001063.",
    priority: 0.7,
    page: {
      eyebrow: "Car shades · Corner plots",
      h1: "Car Shade for a Corner Plot or House with Two Roads",
      lead: "A corner plot or a house with two road frontages often has more than one gate, so the car shade has to work with both entrances and not block either one. We plan the posts, the turning space and the height around the gate swing and the boundary wall, and choose a wall mounted or freestanding frame to suit the space. Each layout is confirmed on a free site survey before any quotation.",
      image: "/images/hero_canopy.jpg",
      sections: [
        { h2: "Plan around both gates", items: [
          "Mark each gate and how far it opens, so no post sits inside the swing.",
          "Check where a car turns in from each road.",
          "Keep the sightline clear near the corner for a safe exit.",
        ] },
        { h2: "Where the posts go", paras: [
          "Posts are kept off the driving line and out of the way of the gate hinges. Where the plot is narrow, a wall mounted frame or a cantilever design keeps the front open. The engineer checks the final post spacing on the survey.",
        ] },
        { h2: "Turning space and height", items: [
          "Allow room for a car to reverse out in one move.",
          "Set the low side high enough for SUVs and vans.",
          "Check overhead wires and street lights near the corner before fixing.",
        ] },
        { h2: "Rules and the boundary", paras: [
          "Corner plots can sit close to road setbacks and society rules. Ask about height and setbacks before work starts, and we check them with you during the survey.",
        ] },
        { h2: "Wind and rain at a corner", paras: [
          "A corner catches wind from two directions, so footings and fixings are sized for the wind exposure. The fabric is tensioned tight so that it sheds rain instead of holding it.",
        ] },
        { h2: "Book a free site survey", paras: [CALL] },
      ],
      faqs: [
        { q: "What shade works best on a corner plot with two gates?", a: "Often a cantilever or wall mounted frame, because it keeps posts away from both gates. The survey decides the best design once the gate swing and turning space are measured." },
        { q: "Do two gates mean two shades?", a: "Not always. One shade can cover a long side if the posts sit between the gates, and in other cases two smaller shades suit better. We advise after the free survey." },
        { q: "Corner plot par car shade mein posts kahan lagte hain?", a: "Posts gate ke swing aur gaari ke rasta se bahar rakhe jate hain. Wall mounted ya cantilever design se posts kam hote hain. Final jagah survey par tay hoti hai. Call ya WhatsApp: 0302 4001063." },
      ],
      links: [["/two-car-parking-shade", "Two car parking shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/shade-selector", "Shade selector"]],
    },
  },
];

// ─── Existing app pages (meta + short prerendered summary) ──────────────────
const APP_ROUTES: SeoRoute[] = [
  {
    path: "/",
    title: "Tensile Shade & Car Parking Shades in Lahore | TSP Tensile",
    description:
      "Tensile shades and car parking shades with PVC fabric and up to 15 years structural warranty. Free site survey in Lahore, Islamabad, Rawalpindi. Call 0302 4001063.",
    priority: 1,
    faqs: [...HOME_GUIDE.faqs, { q: "Shade ka sahi type kaise chunen?", a: "Pehle batayein ki kya dhakna hai, jaise gaadi, porch, rasta ya seating, phir free survey mein engineer jagah dekh kar sahi type batata hai. Tafseeli madad ke liye Which shade do I need? page kholen." }],
    summary: {
      sections: [...HOME_GUIDE.sections, { h2: "Shade types we build", paras: ["Choose the type that matches the job, then book a free site survey in Lahore, Islamabad or Rawalpindi."], links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/sail-shade", "Sail & hyper shades"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/car-porch-shade-lahore", "Car porch shade in Lahore"], ["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"]] }],
      h1: "Tensile Shades, Car Parking Shades & PVC Fabric Shades",
      text: "TSP Tensile (Tensile Shed & PVC Fabric) designs, fabricates and installs car parking shades, porch and wall mounted shades, tensile structures and steel sheds in Lahore, Islamabad and Rawalpindi. Workshops on Ferozepur Road, Lahore and in G-12/4, Islamabad. We use international grade PVC coated tensile fabric that is waterproof, heat proof and UV-protected, on steel frames made in our own workshops. Choose from cantilever shades with no front columns, wall mounted shades for narrow driveways, 4-pole and double-side parking shades for offices and plazas, and sail, arch and pyramid shapes where the look matters. Every job starts with a free site survey by our engineer, led by Engr. Shaukat Rauf, followed by a written quotation. Open 24 hours — call or WhatsApp 0302 4001063.",
      links: [...CITY_LINKS, ["/car-parking-shades", "Car parking shades"], ["/tensile-shade-lahore", "Tensile shade Lahore"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/contact", "Free site survey"]],
    },
  },
  { path: "/solutions", title: "Shade Solutions: Parking, Porch, Tensile, Sheds | TSP Tensile", description: "Car parking shades, porch shades, tensile canopies, walkways, pool and sail shades and steel sheds, in waterproof PVC fabric.", priority: 0.8, summary: { sections: TRUST_SECTIONS["/solutions"], h1: "Our Shade Solutions", text: "We build every type of fabric shade and light steel structure that homes, businesses and institutions in Lahore, Islamabad and Rawalpindi ask for. Car parking shades come as cantilever designs with no front columns, wall mounted shades for narrow driveways, simple 4-pole shades and double-side shades for offices and plazas. For houses we make porch and garage shades in arch, pyramid and sail shapes that match the elevation. For schools, mosques and hospitals we cover assembly areas, courtyards, walkways and drop-off points. For cafés, rooftops, lawns and pools we install umbrella, sail and hyper shades. For industry we build steel sheds for storage, workshops and farms. Every structure uses international grade PVC coated tensile fabric that is waterproof and heat proof, on steel frames made in our own workshops, with a structural warranty of up to 15 years.", links: [["/car-parking-shades", "Car parking shades"], ["/pvc-fabric-shades", "PVC fabric shades"], ["/walkway-canopy", "Walkway canopies"], ["/entrance-canopy", "Entrance canopies"]] } },
  { path: "/projects", title: "Projects | Car Parking & Tensile Shades | TSP Tensile", description: "Photos of car parking shades, porch shades and tensile structures built by TSP Tensile.", priority: 0.7, summary: { sections: TRUST_SECTIONS["/projects"], h1: "Projects", text: "These photos show the kind of work we do across Lahore, Islamabad and Rawalpindi: cantilever car parking shades for offices and plazas, porch and wall mounted shades for houses in DHA, Bahria Town and the city’s older neighbourhoods, walkway and entrance canopies, pool and rooftop shades, and steel sheds. Every project starts with a free site survey, where our engineer measures the space, checks walls and ground for foundations, and discusses colours and design. Frames are then fabricated and painted in our own workshop on Ferozepur Road, Lahore or in G-12/4, Islamabad, and the fabric is installed and tensioned on site so it sheds rain and does not flap in the wind. If you would like a shade like one of these, call or WhatsApp 0302 4001063." } },
  { path: "/locations", title: "Areas We Serve: Lahore, Islamabad, Rawalpindi | TSP Tensile", description: "Car parking and tensile shades across Lahore, Islamabad and Rawalpindi, with Karachi projects on request.", priority: 0.7, summary: { sections: TRUST_SECTIONS["/locations"], h1: "Areas We Serve", text: "Our Lahore workshop is on Ferozepur Road and our Islamabad workshop is in G-12/4 near Suzuki Stop, so we can survey, fabricate and install quickly in both cities and in Rawalpindi. In Lahore we work across DHA, Bahria Town, Gulberg, Model Town, Johar Town, Valencia, Wapda Town, Cantt and the industrial estates. In Islamabad we cover all F, E, G and I sectors, DHA, Bahria Town, Gulberg Greens, B-17 and the farmhouses on Park Road. In Rawalpindi we serve Bahria Town, DHA, Saddar, Chaklala, Satellite Town and Westridge. Karachi projects are taken on request with corrosion-protected frames for the coastal air. Every city page explains the local weather, the designs that suit local houses, and the society rules to check before building.", links: [...CITY_LINKS, ["/car-parking-shades-karachi", "Karachi"], ["/car-parking-shades-multan", "Multan"], ["/car-parking-shades-faisalabad", "Faisalabad"], ["/car-parking-shades-sialkot", "Sialkot"], ["/car-parking-shades-peshawar", "Peshawar"]] } },
  { path: "/car-parking-shades-lahore", title: "Car Parking Shades Lahore | Sheds & Free Survey | TSP Tensile", description:
      "Car parking sheds and shades in Lahore: waterproof, heat proof PVC fabric, up to 15 years structural warranty. Workshop on Ferozepur Road, open 24 hours.", priority: 0.95, summary: { h1: "Car Parking Sheds & Shades in Lahore", text: "Car parking shades, car porch and wall mounted shades, cantilever sheds and tensile canopies made in our own workshop on Ferozepur Road, Lahore. International grade PVC fabric: waterproof and heat proof.", links: [["/tensile-shade-lahore", "Tensile shade Lahore"], ["/pvc-fabric-shade-lahore", "PVC fabric shade Lahore"], ["/car-porch-shade-lahore", "Car porch shade Lahore"], ["/wall-mounted-shade-lahore", "Wall mounted shade Lahore"], ["/car-parking-shade-dha-lahore", "DHA Lahore"], ["/car-parking-shade-bahria-town-lahore", "Bahria Town Lahore"], ["/car-parking-shade-johar-town", "Johar Town"], ["/car-parking-shade-gulberg-lahore", "Gulberg"]] } },
  { path: "/car-parking-shades-islamabad", title: "Car Parking Shades Islamabad | Free Survey | TSP Tensile", description:
      "Car parking shades and tensile structures in Islamabad, built for wind, hail and monsoon rain. Workshop in G-12/4. Free site survey: 0302 4001063.", priority: 0.95, summary: { h1: "Car Parking Sheds & Shades in Islamabad", text: "Car parking shades, porch shades and tensile canopies for homes, offices and plazas across Islamabad, made at our G-12/4 workshop and designed for wind, hail and monsoon rain.", links: [["/apartment-parking-shade", "Apartment parking shade"], ["/arch-parking-shade", "Arch parking shade"], ["/tensile-shade-islamabad", "Tensile shade Islamabad"], ["/tensile-structure-islamabad", "Tensile structures Islamabad"], ["/car-parking-shade-dha-islamabad", "DHA Islamabad"], ["/car-parking-shade-bahria-town-islamabad", "Bahria Town"], ["/car-parking-shade-g-sectors-islamabad", "G sectors"], ["/car-porch-shade-islamabad", "Car porch shade Islamabad"], ["/hail-proof-shade-islamabad", "Hail proof shade"]] } },
  { path: "/car-parking-shades-rawalpindi", title: "Car Parking Shades in Rawalpindi | Tensile Sheds | TSP Tensile", description:
      "Car parking and porch shades in Rawalpindi: Bahria Town, DHA, Saddar, Chaklala. Waterproof PVC fabric, free site survey. Call 0302 4001063.", priority: 0.9, summary: { h1: "Car Parking Shades & Tensile Sheds in Rawalpindi", text: "TSP Tensile makes car parking shades for Rawalpindi, served from our Islamabad workshop in G-12/4. We offer a free site survey before any quotation. Car parking and porch shades for Rawalpindi homes, plus shades for schools, hospitals, showrooms and plazas, served from our Islamabad workshop in G-12/4.", links: [["/tensile-shade-rawalpindi", "Tensile shade Rawalpindi"], ["/car-porch-shade-rawalpindi", "Car porch shade Rawalpindi"]] } },
  { path: "/car-parking-shades-karachi", title: "Car Parking Shades for Karachi | Tensile Structures | TSP Tensile", description: "Car parking shades and tensile structures for Karachi projects, with rust-protected frames for the coastal climate. Call 0302 4001063 to discuss.", priority: 0.6, summary: { h1: "Car Parking Shades & Tensile Structures for Karachi", text: "We take on Karachi projects on request, with corrosion-protected frames and UV-stable fabric for the coastal climate.", links: [["/car-parking-shades", "Car parking shades in Pakistan"], ["/shade-selector", "Shade selector"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"]] } },
  { path: "/process", title: "Our Process: Survey to Installation | TSP Tensile", description: "How a TSP Tensile shade is made: free site survey, design and written quotation, workshop fabrication, installation and tensioning.", priority: 0.6, summary: { sections: TRUST_SECTIONS["/process"], h1: "Our Process", text: "Every TSP Tensile shade follows the same four steps. First, a free site survey: our engineer visits, measures the space, checks the wall or ground for foundations, notes the sun direction and drainage, and talks through designs and colours. Second, design and a written quotation: you receive the shape, size, fabric and frame details along with the warranty terms. Third, fabrication: the steel frame is cut, welded, primed and painted in our own workshop on Ferozepur Road, Lahore or in G-12/4, Islamabad, while the fabric is cut and welded to the pattern. Fourth, installation: footings and anchor bolts go in, the frame is erected, and the fabric is fitted and tensioned so it stays tight, sheds rain and does not flap in the wind. Call or WhatsApp 0302 4001063 to book step one." } },
  { path: "/engineering", title: "Engineering: Steel Frames, Foundations & Fabric | TSP Tensile", description: "How we engineer tensile shades: steel frames, foundations and anchor bolts, fabric tension, slope and wind design.", priority: 0.6, summary: { sections: TRUST_SECTIONS["/engineering"], h1: "Engineering", text: "A tensile shade looks light, but it is an engineered structure. The fabric only works in tension, so its shape is chosen to stay tight in every direction and to give rain and hail a clear path to run off. The steel frame and cables hold that shape and carry wind loads down into the foundations. Posts sit on concrete footings with anchor bolts sized for the height, the span and the wind exposure of the site, and a cantilever post carries more load than a 4-pole post, so it is designed heavier. Wall mounted shades are only fixed to solid brick or RCC; weaker walls get a steel back-frame or a slim column. Frames are primed and painted, or galvanized for coastal and humid sites. Our engineer checks all of this on site before fabrication starts." } },
  { path: "/about", title: "About TSP Tensile — Tensile Shed & PVC Fabric", description: "TSP Tensile (Tensile Shed & PVC Fabric) is led by Engr. Shaukat Rauf, with workshops in Lahore and Islamabad, open 24 hours.", priority: 0.6, summary: { sections: TRUST_SECTIONS["/about"], h1: "About TSP Tensile", text: "TSP Tensile is the Tensile Shed & PVC Fabric business led by Engr. Shaukat Rauf. We design, fabricate and install car parking shades, porch and wall mounted shades, tensile canopies, walkway and entrance shades, school and mosque shades, pool and rooftop shades, and steel sheds. Our workshops are on Ferozepur Road in Lahore and in G-12/4, Islamabad, and we are open 24 hours. We use international grade PVC coated tensile fabric that is waterproof, heat proof and UV-protected, that performs well for many years when correctly tensioned and cared for. Steel frames are made in-house, and our structural work carries a warranty of up to 15 years with the exact terms written into each quotation. Every job begins with a free site survey." } },
  { path: "/about/ceo", title: "Engr. Shaukat Rauf | TSP Tensile", description: "Engr. Shaukat Rauf leads design and engineering at TSP Tensile (Tensile Shed & PVC Fabric).", priority: 0.4, summary: { sections: TRUST_SECTIONS["/about/ceo"], h1: "Engr. Shaukat Rauf", text: "Engr. Shaukat Rauf leads design and engineering at TSP Tensile. He has 15+ years of experience in structural steel and tensile work in Saudi Arabia and Pakistan, including work with Haif Trading & Contracting in Riyadh, SAJCO, Sarwar & Company, FWO and Descon. That background shapes how TSP Tensile works: every shade starts with a site survey, foundations and wall fixings are checked before anything is fabricated, frames are made in the company’s own workshops, and the fabric is tensioned properly so it lasts. Customers in Lahore, Islamabad and Rawalpindi can reach the team any time on 0302 4001063." } },
  { path: "/faq", title: "FAQs: Car Parking & Tensile Shades | TSP Tensile", description: "Answers about car parking and tensile shades: fabric, waterproofing, heat, life, approvals, surveys and installation time.", priority: 0.6, summary: { sections: TRUST_SECTIONS["/faq"], h1: "Frequently Asked Questions", text: "Common questions we answer every day. How is the price decided? By the number of cars, the size and design, the fabric and the foundation; we give a written quotation after a free site survey. Is the fabric waterproof and heat proof? Yes, international grade PVC coated tensile fabric keeps out rain and reflects sun. How long does it last? Many years with correct tension and basic care, and our structural work carries a warranty of up to 15 years. Which design fits a narrow driveway? A wall mounted or cantilever shade. Do I need society approval? Rules differ in DHA, Bahria Town and CDA sectors, so check before work; we help. How long does installation take? A typical home shade is fabricated and installed within days of approving the design." } },
  { path: "/shade-selector", title: "Which Shade Do I Need? Shade Selector | TSP Tensile", description: "Answer four questions about your place, space, cars and priority to see which car parking, porch, tensile or sail shade suits you. Free, no prices.", priority: 0.7, summary: { h1: "Which shade do I need?", text: "A free planning tool: answer four quick questions about where the shade is going (home, office, school, factory, rooftop or pool), what the space is like (narrow driveway, along a wall or open area), how many cars it covers and what matters most (rain and hail protection, looks or free space), and see which shade type fits. Narrow driveways usually suit wall mounted or cantilever shades; one or two cars at home suit a porch shade in an arch, pyramid or sail shape; long rows of cars suit cantilever or double-side parking shades; rooftops and lawns suit umbrella and sail shades. For full rain protection choose PVC coated fabric rather than shade net. Our engineer confirms the choice at a free site survey.", links: [["/car-parking-shades", "Car parking shades"], ["/wall-mounted-shade-lahore", "Wall mounted shades"], ["/cantilever-parking-shade", "Cantilever shades"], ["/contact", "Free site survey"], ["/sloping-driveway-shade", "Sloping driveway shade"], ["/rooftop-gazebo-shade", "Rooftop gazebo shade"]], sections: [PARKING_DESIGNS] }, faqs: [
    { q: "What shade is best for a narrow driveway?", a: "A wall mounted or cantilever shade, because neither needs posts at the front where the car drives in." },
    { q: "Shade net or PVC fabric?", a: "Shade net lets air and some rain through and suits nurseries and sports areas. For cars and porches where you want to stay dry, PVC coated fabric is the right choice." },
    { q: "Ghar ke porch ke liye kaunsa shade behtar hai?", a: "Agar deewar mazboot ho to wall mounted shade, warna 2 ya 4 poles wala porch shade. Arch ya pyramid shape ghar ke front ke sath acha lagta hai. Final faisla site survey par hota hai." },
    { q: "Which parking shed design should I choose for my car?", a: "Choose a wall mounted shed when the wall is strong and the driveway is narrow, a cantilever shed when you want no post in front of the car, a 4-post shed for a free-standing bay, and a double-side shed for rows of cars. Our engineer confirms the design at a free site survey." },
  ] },
  { path: "/contact", title: "Contact TSP Tensile | Free Site Survey | 0302 4001063", description: "Call or WhatsApp 0302 4001063 (open 24 hours) for a free site survey in Lahore, Islamabad or Rawalpindi. Workshops: Ferozepur Road and G-12/4.", priority: 0.7, summary: { h1: "Contact TSP Tensile", text: "Call or WhatsApp 0302 4001063 at any time — we are open 24 hours. Tell us your city and area, roughly how many cars or how much space you want to cover, and send a photo of the space if you can. We will book a free site survey, where our engineer measures, checks the wall or ground, and discusses designs and colours, and then send a written quotation. Lahore workshop: Ferozepur Road, Lahore. Islamabad workshop: G-12/4, near Suzuki Stop, Islamabad. We serve Lahore, Islamabad and Rawalpindi, and take on Karachi projects on request.", sections: [
    { h2: "Free site survey: what happens after you call", paras: [
      "Step 1: call or WhatsApp 0302 4001063 and tell us your city, area and how many cars or how much space you want to cover. Step 2: send a photo of the spot, the gate and the boundary wall if you can. Step 3: we book a free site survey at a time that suits you.",
      "At the survey our engineer measures the space, checks the wall or ground where posts will stand, looks at drainage and wind, and discusses designs and colours. Step 4: we send a written quotation that lists the fabric, steel frame, foundations and installation, with the structural warranty terms (up to 15 years) written in it.",
    ], links: [["/shade-selector", "Which shade do I need?"], ["/tensile-shade-cost-factors", "What changes the cost of a shade"]] },
    { h2: "Where we work and when we are open", paras: [
      "Lahore: our workshop is on Ferozepur Road, Lahore. Islamabad: our workshop is in G-12/4, near Suzuki Stop, Islamabad. Rawalpindi: surveys are arranged from the Islamabad workshop. We also take on projects in other cities on request.",
      "The line 0302 4001063 is open 24 hours for calls and WhatsApp. TSP Tensile is led by Engr. Shaukat Rauf, and every quotation comes after a free site survey.",
    ], links: [["/car-parking-shades-lahore", "Car parking shades in Lahore"], ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"], ["/about", "About TSP Tensile"]] },
  ] } },
];

// Phone number in the Google result itself (title / meta description), so a searcher
// can call before opening the site. Keeps guard limits: title <= 65, description 70-160.
// 2026-12-16: phone dropped from these titles (not top-5, no change logged in the last 7 days).
const NO_TITLE_PHONE = new Set(["/about", "/about/ceo", "/double-side-parking-shade", "/padel-court-shade", "/pvc-fabric-shade-lahore", "/school-and-mosque-shades", "/swimming-pool-shade"]);
function withSerpPhone(r: SeoRoute): SeoRoute {
  let title = r.title;
  if (!NO_TITLE_PHONE.has(r.path) && !title.includes(SITE.phone) && (title + " | " + SITE.phone).length <= 60) title = `${title} | ${SITE.phone}`;
  let description = r.description;
  if (description.indexOf(SITE.phone) < 0 || description.indexOf(SITE.phone) > 60) {
    // drop a trailing sentence that only carries the phone, then lead with it
    const base = description.includes(SITE.phone)
      ? description.replace(/[^.]*\d{4} \d{7}\.?\s*$/, "").trim()
      : description;
    let d = `Call ${SITE.phone} (24/7). ${base}`;
    if (d.length > 160) {
      const cut = d.slice(0, 157);
      d = cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–—\s]+$/, "") + "…";
    }
    description = d;
  }
  return { ...r, title, description };
}
// Money pages get a "what to send" section before the final call-to-action section.
// Informational guides are left as they are.
const NO_SURVEY_SECTION = new Set([
  "/clean-tensile-shade", "/shade-installation-time", "/car-shade-society-approval", "/tensile-shade-cost-factors", "/pvc-vs-pvdf-fabric",
  "/shade-fabric-colours", "/tensile-vs-fiberglass-shade", "/shade-net-hdpe", "/monsoon-waterproof-shade", "/roof-slab-shade-fixing",
]);
const SURVEY_SECTION: Section = {
  h2: "What to send for a free survey",
  items: [
    "Two or three photos of the spot: the driveway or area, the gate and the boundary wall.",
    "The size of the plot or driveway, or a rough length and width.",
    "How many cars (or other vehicles) you want to cover, and the tallest vehicle, so the clear height is right.",
    "Your area or society name, so we can check its shade rules with you.",
    `Send these on WhatsApp or call ${SITE.phone}; the line is open 24 hours. Our engineer then books the free site survey.`,
  ],
};
function withSurveySection(r: SeoRoute): SeoRoute {
  if (!r.page || NO_SURVEY_SECTION.has(r.path)) return r;
  if (r.page.sections.some((x) => /what to (send|bring)|kya bhejein/i.test(x.h2))) return r;
  const secs = [...r.page.sections];
  const last = secs[secs.length - 1];
  if (last && /survey|quotation|book|get a/i.test(last.h2)) secs.splice(secs.length - 1, 0, SURVEY_SECTION);
  else secs.push(SURVEY_SECTION);
  return { ...r, page: { ...r.page, sections: secs } };
}

/** Call / WhatsApp band shown after every 2nd section of a keyword page (not after the last). */
export const bandAfter = (i: number, total: number) => (i + 1) % 2 === 0 && i < total - 1;
export const ROUTES: SeoRoute[] = [...APP_ROUTES, ...KEYWORD_ROUTES].map(withSerpPhone).map(withSurveySection);
export const KEYWORD_PAGES = ROUTES.filter((r) => r.page);
export const routeFor = (path: string) => ROUTES.find((r) => r.path === path);

const cityFor = (path: string) => {
  const m = path.match(/^\/car-parking-shades-(lahore|islamabad|rawalpindi|karachi)$/);
  return m ? CITIES_DATA[m[1]] : undefined;
};

// ─── JSON-LD ────────────────────────────────────────────────────────────────
export function businessNode() {
  return {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: "Tensile Shed & PVC Fabric",
    url: SITE.url,
    image: `${SITE.url}${SITE.image}`,
    logo: `${SITE.url}/favicon-512x512.png`,
    telephone: SITE.phoneIntl,
    email: SITE.email,
    founder: { "@id": `${SITE.url}/#shaukat-rauf` },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }],
    address: { "@type": "PostalAddress", streetAddress: "Ferozepur Road", addressLocality: "Lahore", addressRegion: "Punjab", postalCode: "54000", addressCountry: "PK" },
    department: [{ "@type": "LocalBusiness", "@id": `${SITE.url}/#branch-islamabad`, url: `${SITE.url}/tensile-shade-islamabad`, name: "TSP Tensile Islamabad", areaServed: ["Islamabad", "Rawalpindi"].map((name) => ({ "@type": "City", name })), parentOrganization: { "@id": `${SITE.url}/#business` }, telephone: SITE.phoneIntl, address: { "@type": "PostalAddress", streetAddress: "G-12/4, near Suzuki Stop", addressLocality: "Islamabad", addressRegion: "Islamabad Capital Territory", addressCountry: "PK" } }],
    areaServed: ["Lahore", "Islamabad", "Rawalpindi"].map((name) => ({ "@type": "City", name })),
    knowsAbout: ["car parking shades", "tensile structures", "PVC fabric shades", "car porch shades", "wall mounted shades", "steel sheds"],
  };
}

export function personNode() {
  return { "@type": "Person", "@id": `${SITE.url}/#shaukat-rauf`, name: SITE.owner, jobTitle: "Engineer, design and engineering lead", worksFor: { "@id": `${SITE.url}/#business` } };
}

export function jsonLd(route: SeoRoute) {
  const url = `${SITE.url}${route.path === "/" ? "/" : route.path}`;
  const graph: unknown[] = [businessNode(), personNode(), { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, publisher: { "@id": `${SITE.url}/#business` } }];
  const crumbs = [{ name: "Home", url: SITE.url + "/" }];
  if (route.path !== "/") crumbs.push({ name: route.page?.h1 || route.summary?.h1 || route.title, url });
  graph.push({ "@type": "WebPage", "@id": `${url}#webpage`, url, name: route.title, description: route.description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#business` }, breadcrumb: { "@id": `${url}#breadcrumb` } });
  graph.push({ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) });
  const city = cityFor(route.path);
  if (city) {
    graph.push({ "@type": "Service", "@id": `${url}#service`, name: city.h1, serviceType: "Car parking shades", provider: { "@id": `${SITE.url}/#business` }, areaServed: { "@type": "City", name: city.name }, url, description: route.description });
  } else if (route.page) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: route.page.h1,
      serviceType: route.page.h1,
      provider: { "@id": `${SITE.url}/#business` },
      areaServed: route.page.city ? { "@type": "City", name: route.page.city } : { "@type": "Country", name: "Pakistan" },
      url,
      description: route.description,
    });
  }
  const howTo = route.path === "/clean-tensile-shade" ? route.page?.sections.find((x) => x.h2 === "Cleaning step by step") : undefined;
  if (howTo?.items?.length) {
    graph.push({ "@type": "HowTo", "@id": `${url}#howto`, name: route.page!.h1, step: howTo.items.map((t, i) => ({ "@type": "HowToStep", position: i + 1, text: t })) });
  }
  const faqs = route.page?.faqs || route.faqs || city?.faqs.map((f) => ({ q: f.question, a: f.answer }));
  if (faqs?.length) {
    graph.push({ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ─── Text helpers for prerender ─────────────────────────────────────────────
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function headHtml(route: SeoRoute) {
  const url = `${SITE.url}${route.path === "/" ? "/" : route.path}`;
  const img = `${SITE.url}${(route.page?.image || SITE.image).replace(/\.webp$/, ".jpg")}`; // social crawlers get the JPG original
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${route.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(route)).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
}

/** Static HTML placed inside #root so crawlers read the content before JS runs. Same text the app renders. */
export const imgDims = (src: string): [number, number] => (/project_cantilever_parking\./.test(src) ? [1200, 896] : [1376, 768]);
const figHtml = (figs?: Fig[]) => (figs || []).map((f) => `<figure><img src="${f.src}" alt="${esc(f.alt)}" width="${imgDims(f.src)[0]}" height="${imgDims(f.src)[1]}" loading="lazy" decoding="async"><figcaption>${esc(f.caption)}${f.link ? ` <a href="${f.link[0]}">${esc(f.link[1])}</a>` : ""}</figcaption></figure>`).join("");
export function bodyHtml(route: SeoRoute) {
  const link = ([href, label]: [string, string]) => `<li><a href="${href}">${esc(label)}</a></li>`;
  const nav = `<nav><a href="/">TSP Tensile</a> · <a href="/car-parking-shades">Car parking shades</a> · <a href="/pvc-fabric-shades">PVC fabric shades</a> · <a href="/solutions">Solutions</a> · <a href="/projects">Projects</a> · <a href="/locations">Locations</a> · <a href="/contact">Contact</a> · <a href="tel:${SITE.phoneIntl}">${SITE.phone}</a></nav>`;
  const footer = `<footer><p>${esc(SITE.legalName)} — car parking shades, tensile structures, PVC fabric shades and steel sheds. Lahore: Ferozepur Road. Islamabad: G-12/4. Open 24 hours.</p><ul>${([
    ["/car-parking-shades-lahore", "Car parking shades Lahore"], ["/car-parking-shades-islamabad", "Car parking shades Islamabad"], ["/car-parking-shades-rawalpindi", "Car parking shades Rawalpindi"],
    ["/tensile-shade-lahore", "Tensile shade Lahore"], ["/tensile-shade-islamabad", "Tensile shade Islamabad"], ["/industrial-shed-lahore", "Industrial shed Lahore"],
    ["/car-parking-shades-karachi", "Car parking shades Karachi"], ["/car-parking-shades-multan", "Car parking shades Multan"], ["/car-parking-shades-peshawar", "Car parking shades Peshawar"], ["/car-parking-shades-sialkot", "Car parking shades Sialkot"], ["/car-parking-shades-faisalabad", "Car parking shades Faisalabad"],
    ["/process", "Our process"], ["/engineering", "Engineering"], ["/about", "About TSP Tensile"], ["/about/ceo", "Engr. Shaukat Rauf"], ["/faq", "FAQs"],
  ] as [string, string][]).map(link).join("")}</ul></footer>`;
  const cta = route.path === "/contact" ? "" : `<section aria-label="Call TSP Tensile"><h2>Want a shade that fits your space? Call us now.</h2><p>Free site visit and written quotation. Open 24 hours. Structural warranty up to 15 years.</p><p><a href="tel:${SITE.phoneIntl}">Call now: ${SITE.phone}</a> · <a href="https://wa.me/${SITE.whatsapp}">WhatsApp for a quotation</a> · <a href="/contact">Book a free site visit</a></p></section>`;
  const footerWithCta = cta + footer;
  if (route.page) {
    const p = route.page;
    const band = `<p><strong>Free site survey:</strong> <a href="tel:${SITE.phoneIntl}">Call ${SITE.phone}</a> · <a href="https://wa.me/${SITE.whatsapp}">WhatsApp us</a> (open 24 hours)</p>`;
    const secs = p.sections.map((s, si) => `<h2>${esc(s.h2)}</h2>${(s.paras || []).map((x) => `<p>${esc(x)}</p>`).join("")}${s.items ? `<ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}${figHtml(s.figs)}${bandAfter(si, p.sections.length) ? band : ""}`).join("");
    const faqs = p.faqs.length ? `<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` : "";
    const img = p.image ? `<img src="${p.image}" alt="${esc(p.h1)}" width="${imgDims(p.image)[0]}" height="${imgDims(p.image)[1]}" loading="eager" fetchpriority="high">` : "";
    return `${nav}<main><p>${esc(p.eyebrow)}</p><h1>${esc(p.h1)}</h1><p>${esc(p.lead)}</p>${img}${updatedLabel(route.path) ? `<p>${updatedLabel(route.path)}</p>` : ""}${secs}${faqs}<h2>Related</h2><ul>${p.links.map(link).join("")}</ul></main>${footerWithCta}`;
  }
  const city = cityFor(route.path);
  if (city) {
    const li = (x: string) => `<li>${esc(x)}</li>`;
    return `${nav}<main><p>${esc(city.tagline)}</p><h1>${esc(city.h1)}</h1><p>${esc(city.heroSub)}</p>` +
      `<img src="/images/project_cantilever_parking.webp" alt="Cantilever car parking shade" width="1200" height="800" loading="eager">` +
      `<h2>Built for ${esc(city.name)}’s weather</h2><p>${esc(city.climateChallenge)}</p>` +
      (city.extraSections || []).map((x) => `<h2>${esc(x.h2)}</h2>${(x.paras || []).map((q) => `<p>${esc(q)}</p>`).join("")}${x.items ? `<ul>${x.items.map(li).join("")}</ul>` : ""}`).join("") +
      `<h2>Why TSP Tensile in ${esc(city.name)}</h2><ul>${city.whyChoosePoints.map((w) => `<li><strong>${esc(w.title)}:</strong> ${esc(w.desc)}</li>`).join("")}</ul>` +
      `<h2>Areas we serve in ${esc(city.name)}</h2><ul>${city.serviceAreas.map(li).join("")}</ul>` +
      `<h2>Which fabric is right for your shade?</h2><ul>${city.pricingGuide.map((f) => `<li><strong>${esc(f.material)}</strong> — ${esc(f.durability)}. Best for: ${esc(f.bestFor)}.</li>`).join("")}</ul>` +
      `<h2>Frequently asked questions</h2>${city.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join("")}` +
      `<p>${esc(CALL)}</p>${route.summary?.links ? `<ul>${route.summary.links.map(link).join("")}</ul>` : ""}</main>${footerWithCta}`;
  }
  const s = route.summary;
  if (!s) return nav + footerWithCta;
  const secs = (s.sections || []).map((x) => `<h2>${esc(x.h2)}</h2>${x.paras.map((q) => `<p>${esc(q)}</p>`).join("")}${x.links ? `<ul>${x.links.map(link).join("")}</ul>` : ""}${figHtml(x.figs)}`).join("");
  const sfaqs = route.faqs?.length ? `<h2>Frequently asked questions</h2>${route.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}` : "";
  return `${nav}<main><h1>${esc(s.h1)}</h1><p>${esc(s.text)}</p>${s.links ? `<ul>${s.links.map(link).join("")}</ul>` : ""}${secs}${sfaqs}</main>${footerWithCta}`;
}

export function sitemapXml(_today?: string) {
  const urls = ROUTES.filter((r) => !r.noindex)
    .map((r) => `  <url><loc>${SITE.url}${r.path === "/" ? "/" : r.path}</loc>${lastModified(r.path) ? `<lastmod>${lastModified(r.path)}</lastmod>` : ""}<priority>${(r.priority ?? 0.6).toFixed(2)}</priority></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function llmsTxt() {
  const lines = [
    `# ${SITE.legalName}`,
    "",
    `> Car parking shades, porch and wall mounted shades, tensile structures, PVC fabric shades and steel sheds in Lahore, Islamabad and Rawalpindi. Led by ${SITE.owner}. Open 24 hours. Phone/WhatsApp: ${SITE.phone}.`,
    "",
    "## Key facts",
    `- Business: ${SITE.legalName}`,
    `- Phone/WhatsApp: ${SITE.phone}`,
    `- Led by: ${SITE.owner}`,
    "- Open 24 hours",
    "- Two workshops: Ferozepur Road, Lahore, and G-12/4, near Suzuki Stop, Islamabad",
    "- Only new shades are made and installed; old shades are not repaired.",
    "- Prices are given in writing after a free site survey.",
    "",
    "## Pages",
    ...ROUTES.filter((r) => !r.noindex).map((r) => `- [${r.page?.h1 || r.summary?.h1 || r.title}](${SITE.url}${r.path === "/" ? "/" : r.path}): ${r.description}`),
  ];
  return lines.join("\n") + "\n";
}
