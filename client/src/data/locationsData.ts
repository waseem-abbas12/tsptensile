// City service pages for TSP Tensile (Tensile Shed & PVC Fabric).
// House rules: no prices anywhere, no invented projects, clients, warranties or brand claims.
// Phone: 0302 4001063 only. Owner / engineer: Engr. Shaukat Rauf. Open 24 hours.

export interface CityPricing {
  material: string;
  priceRange: string; // kept for type compatibility; not rendered (no prices policy)
  durability: string;
  warranty: string; // kept for type compatibility; not rendered
  bestFor: string;
}

export interface CityProject {
  title: string;
  type: string;
  area: string;
  location: string;
  image: string;
  description: string;
}

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityData {
  slug: string;
  name: string;
  region: string;
  h1: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  heroSub: string;
  phone: string;
  whatsapp: string;
  address: string;
  serviceAreas: string[];
  stats: {
    projects: string;
    experience: string;
    warranty: string;
    rating: string;
  };
  pricingGuide: CityPricing[];
  localProjects: CityProject[];
  climateChallenge: string;
  whyChoosePoints: { title: string; desc: string }[];
  faqs: CityFaq[];
  extraSections?: { h2: string; paras?: string[]; items?: string[]; links?: [string, string][] }[];
}

const PHONE = "0302 4001063";
const WA = "923024001063";

const FABRICS: CityPricing[] = [
  {
    material: "International grade PVC coated tensile fabric",
    priceRange: "",
    durability: "Long life with correct tension and care",
    warranty: "",
    bestFor: "Car parking shades, porch and wall mounted shades, school and mosque courtyards",
  },
  {
    material: "PVDF top-coated PVC fabric",
    priceRange: "",
    durability: "Self-cleaning top coat, stays whiter for longer",
    warranty: "",
    bestFor: "Commercial plazas, hospitals, showrooms and premium homes",
  },
  {
    material: "HDPE shade net (breathable)",
    priceRange: "",
    durability: "Shade only, not waterproof",
    warranty: "",
    bestFor: "Nurseries, gardens, poultry and areas that need air flow more than rain cover",
  },
];

const gallery = (city: string): CityProject[] => [
  { title: "Cantilever car parking shade", type: "Car parking", area: "", location: city, image: "/images/project_cantilever_parking.webp", description: "Posts on one side only, so cars drive in freely and doors open without hitting a column." },
  { title: "Porch shade for a house", type: "Residential", area: "", location: city, image: "/images/project_residence_porch.jpg", description: "Wall mounted or free-standing porch shade sized to the driveway and matched to the elevation." },
  { title: "Tensile walkway canopy", type: "Commercial", area: "", location: city, image: "/images/walkway.webp", description: "Covered walkways for entrances, schools and hospitals: shade in summer, dry path in the monsoon." },
];

export const CITIES_DATA: Record<string, CityData> = {
  lahore: {
    slug: "lahore",
    name: "Lahore",
    region: "Punjab",
    h1: "Car Parking Shades & Tensile Sheds in Lahore",
    tagline: "PVC fabric car parking shades, porch shades and tensile sheds / Lahore",
    metaTitle: "Car Parking Shades in Lahore | Tensile Shed & PVC Fabric | TSP Tensile",
    metaDescription:
      "Car parking shades and tensile sheds in Lahore, made in our Ferozepur Road workshop. Free site survey and written quotation. Call 0302 4001063.",
    heroSub:
      "Car parking shades, car porch and wall mounted shades, cantilever sheds and tensile canopies made in our own workshop on Ferozepur Road, Lahore. International grade PVC fabric: waterproof, heat proof and built for Lahore’s summer.",
    phone: PHONE,
    whatsapp: WA,
    address: "Ferozepur Road, Lahore, Punjab",
    serviceAreas: [
      "DHA Lahore (all phases)",
      "Bahria Town Lahore",
      "Gulberg & Main Boulevard",
      "Model Town & Garden Town",
      "Johar Town & Faisal Town",
      "Valencia, Lake City & Raiwind Road",
      "Wapda Town & Township",
      "Cantt & Cavalry Ground",
      "Ferozepur Road, Kahna & Ashiana",
      "Sundar & Quaid-e-Azam Industrial Estates",
    ],
    stats: { projects: "24 Hours", experience: "Engineer-led", warranty: "Free", rating: "" },
    pricingGuide: FABRICS,
    localProjects: gallery("Lahore"),
    climateChallenge:
      "Lahore’s summer regularly crosses 45°C and the afternoon sun comes hard from the west, so a car left in the open turns into an oven. Then the monsoon arrives with heavy, sudden rain. A Lahore shade has to do both jobs: reflect heat and shed water. We use light-coloured, coated PVC fabric that blocks UV and is fully waterproof, set the height so hot air escapes, and build in a slope so rain runs off instead of ponding.",
    whyChoosePoints: [
      { title: "Own workshop on Ferozepur Road", desc: "Frames are cut, welded and painted in our Lahore workshop, so quality and timelines stay in our hands." },
      { title: "Heat proof and waterproof fabric", desc: "International grade PVC coated fabric that reflects sun and keeps out monsoon rain." },
      { title: "Engineer on every job", desc: "Engr. Shaukat Rauf’s team checks walls, foundations and wind before anything is fabricated." },
      { title: "Open 24 hours", desc: "Call or WhatsApp 0302 4001063 any time to book a free site survey anywhere in Lahore." },
    ],
    extraSections: [
      {
        h2: "Survey se quotation tak: kya hota hai",
        paras: ["The free site survey covers the number of cars, the bay size, the gate and the boundary wall, and the ground or wall where the posts or brackets will go. After the survey we send a written quotation that lists steel, fabric, foundation and installation separately, so you can compare like with like."],
        links: [["/shade-installation-time", "Shade installation time: survey to handover"], ["/tensile-shade-cost-factors", "What changes the cost of a shade"]],
      },
      {
        h2: "Which car parking shade is best for a Lahore house?",
        paras: [
          "For most Lahore houses the best car parking shade is a waterproof PVC fabric shade on a steel frame, with the design chosen by driveway width: wall mounted when the boundary or house wall is solid, cantilever when you want no post in front of the car, and a 4-post frame when the space is wide and you want to cover two or more cars.",
        ],
        links: [["/wall-mounted-shade-lahore", "Wall mounted shade in Lahore"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/two-car-parking-shade", "Two car parking shade"]],
      },
      {
        h2: "Parking sheds in Lahore: how many cars and what size",
        paras: ["Most Lahore parking sheds are planned by the number of cars first, then by the bay size and the design that fits the plot. The final layout follows your driveway, gate and wall after the free site survey."],
        items: [
          "One car: a wall mounted or 2-post cantilever shade usually fits a narrow driveway.",
          "Two cars: a wide cantilever or 4-post shade gives each car its own bay.",
          "Plan about 2.5 to 3 metres of width and 5 to 6 metres of depth per car, plus overhang on the open side.",
        ],
      },
      {
        h2: "Lahore monsoon, heat and storms: what the design has to handle",
        items: [
          "Rain: the fabric needs a clear slope, with the low edge falling towards a drain or lawn and not towards the gate or a neighbour's wall.",
          "Wind and dust storms: tight fabric flaps less, and posts need foundations suited to the ground and the size of the roof.",
          "Summer heat: a light coloured roof reflects more sun, and open sides with enough height let hot air escape.",
          "Hail: a sloped, tensioned surface helps hailstones roll off instead of collecting.",
          "After a heavy storm: look for pooled water, a loose edge or cable, and rust or movement at the base plates, and call for a check if you see any.",
        ],
        links: [["/monsoon-waterproof-shade", "Monsoon waterproof shade guide"], ["/tensile-shade-lahore", "Tensile shade in Lahore"]],
      },
      {
        h2: "Tensile parking shed or steel sheet shed: what to ask before choosing",
        paras: ["Buyers in Lahore often ask for a parking shed without deciding between a tensile fabric roof and a steel sheet roof. Both sit on a steel frame; the difference is the roof, so ask how each behaves under the sun, rain and a storm on your own plot."],
        items: [
          "Heat: a light coloured PVC fabric roof reflects sun, while a bare metal sheet roof can radiate heat onto the car below, so ask what colour and finish each option comes with.",
          "Rain: a tensioned fabric roof sheds water on a clear slope and is quiet in rain; any roof needs a planned fall to a drain or lawn.",
          "Wind: tight fabric flaps less and the frame is sized to the roof area, so ask what foundation and anchor bolts are included.",
          "Look: a fabric roof can be shaped (arch, cone or flat tensioned) to suit the house front, which a flat sheet roof cannot.",
          "Check the quotation lists the fabric type, steel sections, paint and foundation so two offers can be compared like for like.",
        ],
        links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/pvc-fabric-shade-lahore", "PVC fabric shade in Lahore"], ["/arch-parking-shade", "Arch parking shade"]],
      },
      {
        h2: "Before you order: what to measure and what to ask",
        paras: ["A few details make the first drawing and the written quotation much closer to what you need."],
        items: [
          "Measure driveway width, depth and the gate opening, and note how the gate swings.",
          "List the cars to cover now and later, including SUVs and double cabins that need more height.",
          "Mark drains, gas and water meters and any underground line near a possible post.",
          "Ask which fabric and weight, which steel sections, what paint or rust protection and what foundation the quotation includes.",
          "Ask what the structural warranty covers: ours is up to 15 years on the structure.",
        ],
        links: [["/tensile-shade-cost-factors", "What changes the cost of a shade"], ["/high-vehicle-parking-shade", "Shade height for high vehicles"], ["/shade-selector", "Which shade do I need?"]],
      },
    ],
    faqs: [
      { question: "Survey ke waqt kya tayar rakhein?", answer: "Gaadiyon ki tadad, jagah ki photos, gate ki jagah aur boundary ka simple plan tayar rakhein. Engineer survey par naap kar layout batata hai aur uske baad likhit quotation milti hai. Call ya WhatsApp: 0302 4001063." },
      { question: "Parking shed ka size kaise decide hota hai?", answer: "Pehle gaariyon ki tadaad aur har gaari ki bay ki chaurai dekhi jati hai, phir design (wall mounted, 4 pole ya cantilever) aur plot ki jagah. Aam taur par har gaari ke liye 2.5 se 3 meter chaurai aur 5 se 6 meter gehraai rakhi jati hai. Final size free site survey ke baad tay hota hai." },
      { question: "Lahore mein car parking shade ki qeemat kaise tay hoti hai?", answer: "Qeemat gaariyon ki tadaad, shade ke size, design (wall mounted, 4 pole ya cantilever), fabric aur foundation par depend karti hai. Hum free site survey ke baad likhit quotation dete hain. Call ya WhatsApp: 0302 4001063." },
      { question: "Do you install car parking shades in DHA and Bahria Town Lahore?", answer: "Yes. We work across DHA, Bahria Town, Gulberg, Johar Town, Model Town, Valencia and the rest of Lahore. Check your society’s rules on height and projection before work starts; we can guide you." },
      { question: "Kya ye shade barish mein leak karta hai?", answer: "Nahi. Coated PVC fabric poori tarah waterproof hai aur design mein slope rakha jata hai taake paani beh jaye aur kahin jama na ho." },
      { question: "How long does installation take in Lahore?", answer: "A typical home porch or 2-car shade is fabricated in our workshop and installed in a few days after the design is approved. Larger commercial jobs get a written schedule with the quotation." },
      { question: "Can you fix a shade to my house wall?", answer: "Yes, if the wall is solid brick or RCC. Our engineer checks it during the survey; for weak walls we add a steel back-frame or a slim column." },
      { question: "What size car parking shed do I need in Lahore for 1, 2 or 3+ cars?", answer: "Plan roughly 2.5 to 3 metres of width and 5 to 6 metres of depth per car, plus a little overhang on the open side. One car usually fits a wall mounted or 2-post cantilever shade, two cars suit a wide cantilever or 4-post shade, and three or more cars are laid out as a double-side or multi-bay structure. Column positions are fixed at the free survey so gates and turning space stay clear." },
      { question: "Which Lahore society or area should I choose a design for: DHA, Bahria Town or Johar Town?", answer: "DHA and Bahria Town homes usually have wide frontages, so cantilever and porch designs work well; Johar Town plots are often narrower, so wall mounted shades are common. Rules on height and projection differ by society, so confirm them first. See our DHA, Bahria Town, Johar Town and Gulberg Lahore pages for area notes." },
      { question: "Lahore mein free survey kaise hota hai?", answer: "Hamara engineer aapki site par aata hai, jagah ki measurements leta hai aur deewar ya zameen check karta hai, phir aapko likhit quotation di jati hai. Survey ke dauran design, fabric aur colour par bhi baat hoti hai; survey free hai. Booking ke liye call ya WhatsApp karein: 0302 4001063." },
      { question: "Shade net ya PVC fabric, car parking ke liye kya behtar hai?", answer: "Agar gaari ko dhoop aur barish dono se bachana hai to coated PVC fabric behtar hai, kyun ke ye waterproof hota hai. Shade net dhoop kam karta hai lekin barish ka pani neeche aata hai." },
      { question: "What is a tensile parking shed and how is it different from a steel sheet shed?", answer: "A tensile parking shed uses tensioned PVC coated fabric as the roof on a steel frame, while a steel sheet shed uses metal sheets. The fabric roof can be shaped to the house front and, in a light colour, reflects sun; the survey decides which suits your driveway, wall and budget." },
      { question: "Tensile parking shed aur steel sheet shed mein se Lahore ke ghar ke liye kaun sa behtar hai?", answer: "Agar aap ko halka rang, achi shape aur kam garmi chahiye to PVC tensile fabric shed theek rehta hai. Survey mein engineer deewar, driveway aur hawa ka rukh dekh kar batata hai ke kaun sa design aap ki jagah par fit hoga." },
      { question: "How high should a car parking shade be?", answer: "The low edge should clear your tallest car, including an open boot or a roof rack if you use one, with extra margin for SUVs and vans. The final height is fixed at the site survey together with the slope, the gate and the wall." },
      { question: "Lahore mein tensile fabric ki qeemat kaise tay hoti hai?", answer: "Tensile fabric ki qeemat size, fabric grade aur structure par depend karti hai. Ferozepur Road workshop se free site survey ke baad aapko likhit quotation di jati hai." },
      { question: "Parking shed ki maintenance kaise hoti hai?", answer: "Fabric ko waqt waqt par narm kapre aur paani se saaf karein, tension aur bolts ko dekhte rahein, aur drainage ke rastay saaf rakhein taake paani jama na ho. Survey mein engineer batata hai ke kis cheez ki dekh bhaal zaroori hai." },
    ],
  },

  islamabad: {
    slug: "islamabad",
    name: "Islamabad",
    region: "Islamabad Capital Territory",
    h1: "Car Parking Sheds & Shades in Islamabad",
    tagline: "Wind and hail-ready tensile shades / Islamabad",
    metaTitle: "Car Parking Shades in Islamabad | Tensile Structures | TSP Tensile",
    metaDescription:
      "Car parking shades, tensile structures and PVC fabric canopies in Islamabad, designed for wind, hail and heavy rain. Workshop in G-12/4. Free site survey, call 0302 4001063.",
    heroSub:
      "TSP Tensile designs, fabricates and installs car parking sheds and shades across Islamabad: wall mounted, 2-post, 4-post and cantilever designs in international grade PVC fabric. Every Islamabad shade is tensioned and sloped for Margalla wind, spring hail and monsoon rain, starts with a free site survey and carries a structural warranty of up to 15 years.",
    phone: PHONE,
    whatsapp: WA,
    address: "G-12/4 (near Suzuki Stop), Islamabad",
    serviceAreas: [
      "F-6, F-7, F-8, F-10, F-11",
      "E-7, E-11",
      "G-9, G-10, G-11, G-12, G-13",
      "I-8, I-9, I-10, I-14",
      "DHA Islamabad",
      "Bahria Town Islamabad",
      "Gulberg Greens & Gulberg Residencia",
      "B-17 & Multi Gardens",
      "Blue Area & Jinnah Avenue",
      "Park Road & Chak Shahzad",
    ],
    stats: { projects: "24 Hours", experience: "Engineer-led", warranty: "Free", rating: "" },
    pricingGuide: FABRICS,
    localProjects: gallery("Islamabad"),
    climateChallenge:
      "Islamabad gets strong gusts off the Margalla Hills, hailstorms in spring and very heavy monsoon rain. A shade that works in Lahore can flap or pond here if it is not designed for it. We size foundations for wind, keep the fabric properly tensioned so it cannot flutter, and give the roof enough slope for hail and water to slide off.",
    whyChoosePoints: [
      { title: "Workshop in G-12/4", desc: "Local fabrication near Suzuki Stop means faster surveys and installation across Islamabad and Rawalpindi." },
      { title: "Designed for wind and hail", desc: "Proper tension, slope and foundations for the capital’s storms." },
      { title: "CDA and society rules", desc: "We help you check sector and society rules on height and setbacks before work starts." },
      { title: "Open 24 hours", desc: "Call or WhatsApp 0302 4001063 for a free site survey." },
    ],
    faqs: [
      { question: "Islamabad mein plaza ya apartment parking ke liye shade lagane se pehle kya poochna chahiye?", answer: "Pehle plaza management ya society se height, colour aur fire lane ki ijazat lein, phir parking shed ki naap aur drainage ka plan likhwa lein. TSP Tensile free site survey mein ye sab check karta hai. Call 0302 4001063." },
      { question: "Parking shade mein single post ya cantilever: kaunsa chunein?", answer: "Agar gaari ke aage koi post nahi chahiye to cantilever design behtar hota hai, aur posts side par rakhne hon to doosra design munasib hota hai. Faisla gate ki chaurai, gaari mudne ki jagah aur clear height se hota hai, jo free survey par dekhi jati hai." },
      { question: "Is a tensile parking shed better than a tin or chadar shed in Islamabad?", answer: "For a car at home, usually yes. Coated PVC fabric keeps rain out, is much quieter than metal sheet in rain and hail, and does not rust. A metal sheet shed can still suit a store or a work area, so compare both at the site survey." },
      { question: "How do I choose a parking shed manufacturer in Islamabad?", answer: "Choose one that visits the site, gives a written quotation naming the fabric, steel sections and foundation, and fabricates the frame itself. TSP Tensile does the survey free and fabricates at G-12/4, near Suzuki Stop." },
      { question: "Islamabad mein sardi ya barish ke baad parking shed ki dekh bhaal kaise karein?", answer: "Fabric se patte aur kachra hataein, gutter saaf rakhein aur dekhein ke paani kahin jama to nahi. Fabric dheela lage ya bolt hilta ho to khud na chherein, 0302 4001063 par call karein." },
      { question: "Islamabad mein shade lagwane se pehle CDA ki ijazat chahiye?", answer: "Ghar ki boundary ke andar halka porch shade aam tor par masla nahi hota, lekin har sector aur society ke apne rules hain. Kaam shuru hone se pehle hum aap ke saath ye check kar lete hain." },
      { question: "Will a tensile shade survive hail in Islamabad?", answer: "A correctly tensioned shade with enough slope lets hail bounce and slide off. Loose or flat fabric is what gets damaged, so tension and slope are part of every Islamabad design." },
      { question: "Do you cover DHA and Bahria Town Islamabad?", answer: "Yes, along with all F, E, G and I sectors, B-17, Gulberg Greens and Park Road." },
      { question: "Where is your Islamabad workshop?", answer: "In G-12/4, near Suzuki Stop. Call 0302 4001063 before visiting." },
      { question: "What size car parking shed do I need in Islamabad for 1, 2 or 3+ cars?", answer: "Plan roughly 2.5 to 3 metres of width and 5 to 6 metres of depth per car, plus overhang on the open side. One car usually suits a wall mounted or 2-post shade, two cars a 4-post or cantilever shade about 5.5 to 6 metres wide, and three or more cars a cantilever or double-side row. Our engineer confirms the size at the free site survey." },
      { question: "Islamabad mein hawa aur ole (hail) ke liye parking shed kaisa hona chahiye?", answer: "Fabric poori tarah tight (tensioned) ho aur us mein munasib slope ho taake ole aur paani phisal kar gir jayein. Foundation hawa ke hisaab se design hoti hai aur khule ilaqon (DHA, Bahria Town, Park Road) mein posts aur bolts zyada mazboot rakhe jaate hain." },
    ],
    extraSections: [
      {
        h2: "Which tensile parking shed is best for Islamabad?",
        paras: ["For most Islamabad homes a tensile parking shed in coated PVC fabric works best: wall mounted if the house wall is sound and the driveway is narrow, cantilever if both car doors must open freely, and 4-post if there is room for posts and you want a free-standing roof. Choose the posts and slope first and the colour last, because wind, hail and monsoon water decide how the shed performs."],
        items: [
          "Hail season: ask for a steep, tight roof with no flat pocket where hailstones or melt water can sit.",
          "Monsoon: ask where the whole roof will drain in a downpour, and whether a gutter and downpipe are in the quotation.",
          "Margalla wind: ask for the post section, base plate, anchor bolts and footing size in writing, especially on open corner plots.",
          "Summer: a light coloured roof with open sides feels cooler than a low, closed-in one.",
          "Winter: clear wet leaves and pine needles off the fabric and out of any gutter, so water does not back up.",
          "Buying from a parking shed manufacturer: ask who fabricates the frame and where it is made. Ours is fabricated at our G-12/4 workshop.",
        ],
        links: [["/hail-proof-shade-islamabad", "Hail proof shade in Islamabad"], ["/monsoon-waterproof-shade", "Monsoon waterproof shade"], ["/cantilever-parking-shade", "Cantilever parking shed"], ["/tensile-shade-cost-factors", "What changes the cost of a parking shed"]],
      },
      {
        h2: "Car parking sheds in Islamabad by number of cars",
        paras: ["These are typical starting sizes; the final layout follows your driveway, gate and wall after the free site survey."],
        items: [
          "1 car: about 3 m wide x 5.5 m deep. Wall mounted (no posts) if the house wall is brick or RCC, otherwise a slim 2-post frame.",
          "2 cars: about 5.5 to 6 m wide x 5.5 m deep. 4-post frame for open lawns, or a cantilever with posts on one side so both doors open freely.",
          "3 or more cars: cantilever row with posts every 5 to 6 m along the back, or a double-side shade from a central spine for plazas, offices and apartment parking.",
          "Clear height: usually 2.4 to 2.7 m at the low side so SUVs and vans fit, more if a delivery vehicle uses the space.",
          "Slope and drainage: a fall toward the lawn or a drain, never toward the gate or the neighbour’s wall.",
        ],
      },
      {
        h2: "Parking sheds for plazas, offices and apartments in Islamabad",
        paras: ["For commercial parking in Islamabad we plan the bays first and the roof second: about 2.5 to 3 m of width and 5 to 6 m of depth per car, a clear height of 2.7 m or more where vans and pickups use the lot, and a double-side shade from a central spine when cars park nose to nose."],
        items: [
          "Blue Area, Jinnah Avenue and I-8 plazas: keep the shade clear of fire lanes, hydrants and entrance ramps, and confirm the plaza management's rules before fabrication.",
          "Apartment blocks and societies (B-17, Multi Gardens, DHA, Bahria Town): get the society's approval for height and colour in writing first.",
          "Offices and schools: a walkway-style roof that joins the parking to the entrance keeps people dry as well as cars.",
          "Staff bikes: give motorcycles their own low bay so they do not block car bays or pedestrian paths.",
          "Drainage: slope the roof toward a drain or gutter, never toward the entrance or a neighbour's wall.",
        ],
        links: [["/shade-selector", "Which shade do I need?"], ["/car-shade-society-approval", "Society approval for car shades"], ["/double-side-parking-shade", "Double-side parking shade"], ["/car-parking-shade-g-sectors-islamabad", "Car parking shade in G sectors"]],
      },
      {
        h2: "What changes for a parking shed in Islamabad",
        items: [
          "Wind: open plots in DHA, Bahria Town, Gulberg Greens and Park Road catch Margalla gusts, so footings and anchor bolts are sized for wind, not just the fabric weight.",
          "Hail: tight, curved or sloped fabric lets hail bounce off; flat or loose fabric is what tears.",
          "Rules: CDA sectors and private societies set their own limits on height and setbacks, so we check them with you before fabrication.",
          "Shady sectors (F-6, F-7, E-7) often need rain cover more than sun cover, so slope and gutters get extra attention.",
        ],
      },
    ],
  },

  rawalpindi: {
    slug: "rawalpindi",
    name: "Rawalpindi",
    region: "Punjab",
    h1: "Car Parking Shades & Tensile Sheds in Rawalpindi",
    tagline: "Car parking, porch and commercial shades / Rawalpindi",
    metaTitle: "Car Parking Shades in Rawalpindi | Tensile Sheds | TSP Tensile",
    metaDescription:
      "Car parking shades, porch shades, tensile sheds and PVC fabric canopies in Rawalpindi: Bahria Town, DHA, Saddar, Chaklala and more. Free site survey, call 0302 4001063.",
    heroSub:
      "TSP Tensile makes car parking shades for Rawalpindi, served from our Islamabad workshop in G-12/4. We offer a free site survey before any quotation. Car parking and porch shades for Rawalpindi homes, plus shades for schools, hospitals, showrooms and plazas, served from our nearby Islamabad workshop in G-12/4.",
    phone: PHONE,
    whatsapp: WA,
    address: "Served from G-12/4, Islamabad",
    serviceAreas: [
      "Bahria Town Rawalpindi (all phases)",
      "DHA Rawalpindi / DHA Phase 1–2",
      "Saddar & Cantt",
      "Chaklala Scheme III",
      "Satellite Town",
      "Westridge & Peshawar Road",
      "Gulraiz & Adiala Road",
      "PWD & Police Foundation",
      "Murree Road & Committee Chowk",
      "Gulistan Colony & Airport Road",
    ],
    stats: { projects: "24 Hours", experience: "Engineer-led", warranty: "Free", rating: "" },
    pricingGuide: FABRICS,
    localProjects: gallery("Rawalpindi"),
    climateChallenge:
      "Rawalpindi’s narrow streets and tight driveways leave little room for columns, and the summer heat is intense. Wall mounted and cantilever designs keep the driveway clear, while coated PVC fabric handles both the heat and the monsoon rain.",
    extraSections: [
      {
        h2: "Which design fits a narrow Rawalpindi driveway",
        paras: [
          "Many Rawalpindi houses sit on narrow plots where the driveway is only a little wider than the car. Measure the clear width between the side wall and the gate pillar, and the length from the gate to the house. One car needs about 3 m of width and 5 to 5.5 m of depth, and two cars side by side need about 5.5 to 6 m.",
          "A wall mounted shade is fixed to a solid brick or RCC wall and leaves the floor free. A cantilever shade puts the posts on one side, so the car drives in without a column in front. A slim two-post frame is the fallback when a wall is too weak. Our engineer confirms the choice on site.",
        ],
        links: [["/wall-mounted-shade-lahore", "Wall mounted shade"], ["/cantilever-parking-shade", "Cantilever parking shade"], ["/car-porch-shade-rawalpindi", "Car porch shade in Rawalpindi"]],
      },
      {
        h2: "Older houses and wall strength",
        paras: [
          "Houses in Saddar, Cantt, Satellite Town and Westridge were built over many decades, and wall quality varies from house to house. Before a shade is designed, the engineer checks the brickwork, the wall height and whether the wall is shared with a neighbour. A weak or shared wall gets a steel back-frame or a separate column instead of a bracket fixing.",
        ],
      },
      {
        h2: "How a survey works when we come from Islamabad",
        paras: [
          "Rawalpindi is served from our Islamabad workshop in G-12/4, near Suzuki Stop. We book the free site survey at a time that suits you. The engineer measures the space, checks the wall or ground for footings, notes the sun direction and rain run-off, and discusses design and fabric colour. A written quotation follows, with the structural warranty terms up to 15 years.",
          "The steel frame is then made and painted in the Islamabad workshop, while the international grade PVC fabric is cut and welded to pattern. On site the footings go in first, then the frame, and the fabric is tensioned last so it sheds rain and does not flap.",
        ],
        links: [["/car-parking-shades-islamabad", "Car parking shades in Islamabad"], ["/tensile-shade-rawalpindi", "Tensile shade in Rawalpindi"], ["/shade-installation-time", "How long installation takes"]],
      },
      {
        h2: "Society and cantonment rules: ask first",
        paras: [
          "Bahria Town, DHA and cantonment areas each have their own rules on height and projection. Ask the society office for its written requirements before work starts, and bring them to the survey. We design the shade to what is allowed.",
        ],
        links: [["/car-shade-society-approval", "Car shade and society approval"]],
      },
      {
        h2: "What to send for a free survey",
        items: [
          "Two or three photos of the spot: the driveway, the gate and the boundary wall.",
          "The size of the plot or driveway, and how many cars you want to cover.",
          "Your area or society name, such as Bahria Town, DHA, Chaklala or Satellite Town.",
          "Send them on WhatsApp or call 0302 4001063; the line is open 24 hours.",
        ],
      },
    ],
    whyChoosePoints: [
      { title: "Close to you", desc: "Our G-12/4 workshop serves Rawalpindi quickly for surveys and installation." },
      { title: "Designs for tight spaces", desc: "Wall mounted and cantilever shades that keep narrow driveways clear." },
      { title: "Waterproof and heat proof", desc: "International grade coated PVC fabric." },
      { title: "Open 24 hours", desc: "Call or WhatsApp 0302 4001063 any time." },
    ],
    faqs: [
      { question: "Kya aap Bahria Town Rawalpindi mein kaam karte hain?", answer: "Ji haan, Bahria Town ke tamam phases, DHA, Chaklala, Saddar, Satellite Town aur baqi Rawalpindi mein." },
      { question: "My driveway is narrow. Which shade fits?", answer: "A wall mounted or cantilever shade, because neither puts a column in the middle of the driveway. Our engineer confirms on site." },
      { question: "How do I get a quote?", answer: "Call or WhatsApp 0302 4001063 to book a free site survey; you get a written quotation after it." },
    ],
  },

  karachi: {
    slug: "karachi",
    name: "Karachi",
    region: "Sindh",
    h1: "Car Parking Shades & Tensile Structures for Karachi",
    tagline: "Projects in Karachi on request",
    metaTitle: "Car Parking Shades for Karachi | Tensile Structures | TSP Tensile",
    metaDescription:
      "Car parking shades and tensile structures for Karachi projects, with corrosion-protected frames for the coastal climate. Call 0302 4001063 to discuss your project.",
    heroSub:
      "We take on Karachi projects on request. The coastal air is salty and humid, so frames get extra corrosion protection and fabric is chosen for UV and humidity.",
    phone: PHONE,
    whatsapp: WA,
    address: "Projects on request (workshops in Lahore and Islamabad)",
    serviceAreas: ["DHA Karachi", "Clifton", "Bahria Town Karachi", "Gulshan-e-Iqbal", "PECHS & Shahrah-e-Faisal", "Korangi & SITE industrial areas"],
    stats: { projects: "24 Hours", experience: "Engineer-led", warranty: "Free", rating: "" },
    pricingGuide: FABRICS,
    localProjects: gallery("Example design"),
    climateChallenge:
      "Sea air speeds up rust on bare steel, and the humidity and strong sun age cheap fabric fast. For Karachi we specify galvanized or properly primed and painted steel, stainless fittings where they matter, and UV-stable coated fabric.",
    extraSections: [
      {
        h2: "What is a tensile shade, and does it suit Karachi?",
        paras: [
          "A tensile shade is a roof of PVC coated fabric pulled tight over a steel frame. It keeps direct sun and rain off cars, bikes and walkways, and because the fabric is light, the frame can be slim with fewer posts. It suits Karachi when two things are right: the frame is protected against salt air, and the fabric is properly tensioned and sloped so sea breezes do not make it flap and rinse water does not sit on it.",
          "Compared with a flat metal sheet roof, a tight fabric roof is lighter on the frame, quieter in rain and easier to rinse. It is not a solid concrete roof, so in severe storms it needs correct tension and anchoring, and we say plainly at the survey how the site's exposure affects the design.",
        ],
        items: [
          "Fabric: international grade PVC, waterproof and heat proof, welded and tensioned to the pattern.",
          "Frame: steel with galvanizing or a multi-coat paint system, and stainless or galvanized fixings near the sea.",
          "Shape: a sloped or curved roof with a defined low edge, never a flat or slack sheet.",
          "Cover: house frontages, apartment lanes, offices, showrooms and industrial staff parking.",
        ],
        links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"]],
      },
      {
        h2: "Why coastal air changes the steel, not just the fabric",
        paras: [
          "Salt in the air settles on every exposed surface and, with humidity, attacks bare or thinly painted steel from the inside out. The most vulnerable points are weld joints, cut edges, bolt holes and the base of each post, where water and salt sit longest. For a Karachi car parking shade we therefore treat the frame as the main design decision and the fabric as the second.",
          "A tensile frame is a light structure, so the steel sections are slim and every weld matters. We prefer to galvanize or to prime and paint in a full multi-coat system in the workshop, rather than finish the steel on site, because workshop conditions are dry and controlled.",
        ],
      },
      {
        h2: "Fixings, fittings and wind",
        items: [
          "Anchor bolts and base plates: stainless or hot-dip galvanized, with the base kept above standing water.",
          "Cable ends, shackles and turnbuckles: stainless where the shade is close to the sea.",
          "Weld seams and cut edges: sealed and repainted before the frame travels.",
          "Wind: open plots near the coast catch steady sea breezes, so footings and post sections are sized for wind uplift and the fabric is kept tight.",
          "Drainage: slope the roof so rinse water and rain run away from posts and the wall.",
        ],
      },
      {
        h2: "Fabric for sun, humidity and salt",
        paras: [
          "Strong sun and humid air ask the fabric to resist UV and keep its colour. A coated PVC fabric with a UV-stable top coat suits most car parking shades; PVDF coating is considered where a cleaner surface is wanted. Light colours reflect more sun, and a smooth coated surface rinses clean, so we suggest a fresh-water rinse from time to time to remove salt film.",
        ],
      },
      {
        h2: "Which design suits which Karachi site",
        items: [
          "Houses in DHA and Clifton: cantilever or wall mounted shades that keep the driveway clear.",
          "Apartments and societies: double-side rows for resident and visitor parking.",
          "Offices, showrooms and plazas: front-of-building canopies with brand colours.",
          "Industrial areas such as SITE and Korangi: long wide-span staff parking rows.",
        ],
      },
      {
        h2: "Questions to ask any contractor about a coastal shade",
        items: [
          "Is the steel galvanized, or primed and painted in a multi-coat system, and where is it done?",
          "Which fixings are stainless or galvanized?",
          "How are weld seams and cut edges sealed?",
          "What slope and drainage is planned so water does not sit at the posts?",
          "Is the structural warranty (up to 15 years with us) clearly stated in writing, and what does it cover?",
        ],
      },
      {
        h2: "Car parking shade in Karachi: size, height and entry planning",
        paras: [
          "Most Karachi buyers ask the same thing first: how big should the shade be? Measure the cars, not the plot. Allow roughly the car's width plus door-opening space on each side, and the car's length plus a margin beyond the bumpers so low sun and slanting rain do not reach the paint. A cantilever design removes posts from the car's side, which matters on narrow house frontages and in apartment lanes where doors open into a tight space.",
          "Height decides how the shade feels. Keep the lowest edge clear of SUVs and roof racks, and slope the roof so rain and rinse water run to one side, away from the gate, the wall and the neighbour. Photos of the entry, the gate swing and any overhead cable help us suggest a layout on WhatsApp before the survey.",
        ],
        items: [
          "Cars to cover now, and whether a second or third car may be added later.",
          "Width and depth available, and where the gate and boundary wall are.",
          "Tallest vehicle that will park under the shade, including roof rack or carrier.",
          "Which side the afternoon sun and the sea breeze come from.",
        ],
        links: [["/shade-selector", "Shade selector"], ["/two-car-parking-shade", "2 car and 3 car parking shade"], ["/high-vehicle-parking-shade", "High vehicle parking shade"]],
      },
      {
        h2: "What to check before building a shade in Karachi",
        items: [
          "Distance from the sea: the closer the plot, the more the frame depends on galvanizing or a full coating system and stainless fixings.",
          "Wind exposure: open plots and rooftops catch steady sea breezes, so ask how footings, post sections and fabric tension are sized for wind.",
          "Humidity and standing water: check roof slope and drainage so salt water does not sit at the posts and base plates.",
          "Society rules: if you live in a society or cantonment area, confirm with your management whether a structure needs their permission before work starts.",
        ],
        links: [["/car-parking-shades", "Car parking shades in Pakistan"], ["/shade-selector", "Shade selector"], ["/pvc-vs-pvdf-fabric", "PVC vs PVDF fabric"]],
      },
      {
        h2: "How a Karachi project is surveyed",
        paras: [
          "We do not have an office in Karachi. Our workshops are on Ferozepur Road in Lahore and in G-12/4, Islamabad, and Karachi projects are taken on request. Start with photos and rough measurements on WhatsApp 0302 4001063; we confirm the design direction and arrange the free site survey and written quotation from there. Our quotation lists the frame steel and coating system, fixings, fabric, foundations and structural warranty up to 15 years.",
        ],
      },
    ],
    whyChoosePoints: [
      { title: "Corrosion protection", desc: "Galvanized or epoxy-primed frames for the coastal climate." },
      { title: "UV-stable fabric", desc: "Coated PVC/PVDF fabric that handles strong sun and humidity." },
      { title: "Engineer-led", desc: "Design checked for wind and the site before fabrication." },
      { title: "Talk to us first", desc: "Call 0302 4001063 to discuss scope and timing for Karachi." },
    ],
    faqs: [
      { question: "What is a tensile shade and is it suitable for Karachi?", answer: "A tensile shade is a tight PVC coated fabric roof on a steel frame. It suits Karachi when the frame is galvanized or fully coated with stainless or galvanized fixings, and the roof has a clear slope and proper tension for sea breezes. Call 0302 4001063 to discuss your site." },
      { question: "Karachi mein tensile shade ke liye kaun si cheez sab se zaroori hai?", answer: "Frame ki corrosion protection, fixings, roof ka dhalwan aur fabric ki tension. Photos aur naap 0302 4001063 par WhatsApp karein, design survey se pehle suggest ho jata hai." },
      { question: "Karachi mein car parking shade kitna bara hona chahiye?", answer: "Car ki chorai ke saath darwaza kholne ki jagah aur lambai ke saath bumper se bahar thora margin rakhein, taake dhoop aur barish paint tak na pahunche. Photos aur naap 0302 4001063 par WhatsApp karein, design survey se pehle suggest ho jata hai." },
      { question: "Which parking shade design suits a narrow house frontage in Karachi?", answer: "A cantilever or wall mounted shade keeps posts away from the car doors and the gate. The final choice depends on the wall, the footing position and the sun direction, which our engineer checks at the survey." },
      { question: "Do you work in Karachi?", answer: "We take on Karachi projects on request. Our workshops are in Lahore and Islamabad, so call 0302 4001063 to discuss the scope and timing." },
      { question: "How do you stop rust near the sea?", answer: "By using galvanized steel or a proper epoxy primer and paint system, and stainless fittings in exposed spots." },
      { question: "Which parts of a shade rust first in coastal air?", answer: "Weld joints, cut edges, bolt holes and the base of the posts, where salt and water stay longest. Those get sealing and extra coating, and stainless or galvanized fixings." },
      { question: "Do you have an office in Karachi?", answer: "No. Our workshops are in Lahore (Ferozepur Road) and Islamabad (G-12/4). Karachi projects start with photos and measurements on WhatsApp 0302 4001063, followed by a free survey." },
      { question: "Does salt air damage a tensile shade frame?", answer: "It can rust bare or thinly painted steel, mainly at welds, cut edges, bolt holes and post bases. Galvanized or multi-coat painted steel with stainless fixings is the usual protection. Call 0302 4001063 for a site visit arrangement." },
      { question: "Karachi mein shed lagwane se pehle kya check karein?", answer: "Samandar se faasla, hawa ka zor, paani ke nikas ka dhalwan, aur society ki ijazat agar zaroori ho. 0302 4001063 par photos WhatsApp karein." },
      { question: "Karachi mein samandari hawa se shed ko kaise bachate hain?", answer: "Frame galvanized ya epoxy primer aur paint se tayyar hota hai, fittings stainless lagti hain aur fabric UV-stable hota hai. Free survey ke liye 0302 4001063 par call/WhatsApp karein." },
    ],
  },
};
