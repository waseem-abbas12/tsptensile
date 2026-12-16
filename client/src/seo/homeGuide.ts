// Single source for the home page guide: rendered visibly by Home.tsx and in the prerendered HTML.
export type GuideFig = { src: string; alt: string; caption: string; link?: [string, string] };
export type GuideSection = { h2: string; paras: string[]; links?: [string, string][]; figs?: GuideFig[] };
export const HOME_GUIDE: { sections: GuideSection[]; faqs: { q: string; a: string; links?: [string, string][] }[] } = {
  sections: [
    {
      h2: "What is a tensile shade?",
      paras: [
        "A tensile shade is PVC coated fabric pulled tight over a steel frame, so it sheds rain and blocks the sun. It is used for car parking, porches, walkways and rooftops in Lahore, Islamabad and Rawalpindi.",
      ],
      links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"]],
    },
    {
      h2: "Tensile shades we make",
      paras: [
        "Tensile shades are steel-framed structures covered with tensioned PVC coated fabric that is waterproof, heat proof and UV-protected. We make tensile shades in several shapes, and the right one depends on your space, the number of cars and where the columns can stand.",
      ],
      links: [
        ["/cantilever-parking-shade", "Cantilever parking shade: no column in front of the car"],
        ["/sail-shade", "Sail shade"],
        ["/arch-parking-shade", "Arch parking shade"],
        ["/wall-mounted-shade-lahore", "Wall mounted shade for narrow driveways"],
        ["/car-porch-shade-lahore", "Car porch shade for homes"],
        ["/two-car-parking-shade", "Two car parking shade"],
        ["/pyramid-and-dome-shades", "Pyramid and dome shades"],
        ["/umbrella-shade", "Umbrella shade"],
        ["/walkway-canopy", "Walkway canopy"],
        ["/entrance-canopy", "Entrance canopy"],
      ],
    },
    {
      h2: "Tensile shade fabric: PVC coated or HDPE shade net?",
      paras: [
        "PVC coated fabric is waterproof, so it keeps off rain as well as sun, and it is what we use for car parking and porch shades. HDPE shade net is breathable and only cuts the sun, so it suits gardens and open seating where rain cover is not needed.",
      ],
      links: [["/pvc-vs-pvdf-fabric", "PVC and PVDF fabric compared"], ["/shade-net-hdpe", "HDPE shade net"]],
    },
    {
      h2: "How a project runs from survey to handover",
      paras: [
        "First, our engineer visits for a free site survey and measures the space. Second, we prepare the design and a written quotation. Third, the steel frame and fabric are fabricated in our own workshop. Fourth, the team installs the frame, tensions the fabric and checks drainage before handover. Not sure which shape you need? Try the free shade selector.",
      ],
      links: [["/shade-selector", "Shade selector"], ["/process", "Our process in detail"]],
    },
    {
      h2: "Areas we serve in Lahore, Islamabad and Rawalpindi",
      paras: [
        "In Lahore we work from our workshop on Ferozepur Road and cover areas such as DHA, Bahria Town, Johar Town and Gulberg. In Islamabad and Rawalpindi we work from our G-12/4 workshop near Suzuki Stop. We also take projects in Karachi, Multan, Peshawar, Sialkot and Faisalabad, served from those two workshops with no local office there. We are open 24 hours on 0302 4001063.",
      ],
      links: [
        ["/tensile-shade-lahore", "Tensile shade in Lahore"],
        ["/tensile-shade-islamabad", "Tensile shade in Islamabad"],
        ["/car-parking-shade-dha-lahore", "Car parking shade DHA Lahore"],
        ["/car-parking-shade-bahria-town-lahore", "Car parking shade Bahria Town Lahore"],
        ["/car-parking-shade-johar-town", "Car parking shade Johar Town"],
        ["/car-parking-shade-gulberg-lahore", "Car parking shade Gulberg Lahore"],
        ["/car-parking-shades-lahore", "Car parking shades in Lahore"],
        ["/car-parking-shades-islamabad", "Car parking shades in Islamabad"],
        ["/car-parking-shades-rawalpindi", "Car parking shades in Rawalpindi"],
        ["/car-parking-shades-karachi", "Car parking shades in Karachi"],
        ["/car-parking-shades-multan", "Car parking shades in Multan"],
        ["/car-parking-shades-peshawar", "Car parking shades in Peshawar"],
        ["/car-parking-shades-sialkot", "Car parking shades in Sialkot"],
        ["/car-parking-shades-faisalabad", "Car parking shades in Faisalabad"],
      ],
    },
    {
      h2: "Which tensile shade suits your place?",
      paras: [
        "Homes: a car porch or driveway is usually covered with a wall mounted, cantilever, arch or 4-pole shade. A wall mounted shade uses your boundary or house wall for one side, so it needs fewer posts. A cantilever keeps the space in front of the car free of posts, which helps in a narrow driveway or next to a gate.",
        "Offices, plazas and apartment buildings: long rows of cars suit double-side or cantilever parking shades, with equal bays so each tenant or flat has a clearly covered space. Schools, mosques and bus stops use walkway and entrance canopies that keep rain and sun off the people who wait or walk under them.",
        "Factories, warehouses and workshops: a tensile fabric roof can cover staff and visitor parking, loading bays and open yards, while a steel shed roof suits storage that needs full enclosure. Restaurants, rooftops, farmhouses and swimming pools use sail, umbrella and pyramid shapes to create shaded seating and lawns.",
        "If you are not sure which design fits, answer four short questions in our free shade selector, then book a free site survey so the engineer can confirm the choice on site.",
      ],
      links: [
        ["/shade-selector", "Free shade selector"],
        ["/cantilever-parking-shade", "Cantilever parking shade"],
        ["/wall-mounted-shade-lahore", "Wall mounted shade"],
        ["/double-side-parking-shade", "Double-side parking shade"],
        ["/factory-parking-shade", "Factory parking shade"],
      ],
      figs: [{ src: "/images/project_cantilever_parking.webp", alt: "Cantilever car parking shade in PVC tensile fabric built by TSP Tensile", caption: "A cantilever car parking shade: posts on one side keep the front of the car free." }],
    },
    {
      h2: "Fabric shade or sheet roof over your car?",
      paras: [
        "A PVC fabric shade is tensioned over a steel frame and sheds rain and sun. Polycarbonate or metal sheet roofs are the other common choice for a car shed. The main differences are how hot it gets under the roof, how loud rain sounds on it, how it copes with hail, how it looks, and how many posts it needs.",
        "Fabric gives a lighter look and usually needs fewer or slimmer posts for the same span, while sheets suit buyers who want a rigid flat roof. Our engineer explains both options at the free survey and helps you choose on the basis of your site, not a fixed preference.",
      ],
      links: [
        ["/tensile-vs-fiberglass-shade", "Tensile vs fiberglass shade"],
        ["/waterproof-car-shade", "Waterproof car roof shade"],
      ],
    },
    {
      h2: "Looking after your tensile shade",
      paras: [
        "A tensile shade needs simple care: rinse dust and smog off the fabric with water and a soft cloth or brush, keep gutters and drains clear before the monsoon, and have the bolts, tension and fabric edges checked from time to time. Avoid harsh chemicals and sharp tools on the fabric.",
        "If a fabric is old or damaged, it can often be replaced on the existing steel frame after a survey of the frame and footings. Call 0302 4001063 and our team will advise.",
      ],
      links: [
        ["/clean-tensile-shade", "How to clean a tensile shade"],
        ["/tensile-fabric-replacement", "New shade to replace an old one"],
        ["/monsoon-waterproof-shade", "Monsoon waterproof shade guide"],
      ],
    },
    {
      h2: "What to prepare before you call for a free site survey",
      paras: [
        "You do not need drawings. Tell us your city and area, how many cars or how much space you want to cover, and the tallest vehicle that will park under the shade, including vans and buses if any. A few photos of the spot and of the gate and boundary wall help us suggest a design before we visit.",
        "If your society or authority has given any rules in writing, keep them handy; we check height, boundary and gate clearance against them at the survey. At the survey our engineer measures the space, checks the wall or ground where the posts will stand, notes drainage and wind exposure, and talks through designs and colours with you.",
        "After the survey we send a written quotation that lists the fabric, steel frame, foundations and installation, so you can compare it line by line with any other offer. Call or WhatsApp 0302 4001063 at any time; we are open 24 hours.",
      ],
      links: [
        ["/tensile-shade-cost-factors", "What changes the cost of a shade"],
        ["/car-shade-society-approval", "Society approval for car shades"],
        ["/contact", "Book a free site survey"],
      ],
    },
    {
      h2: "Why customers choose TSP Tensile",
      paras: [
        "Our own workshops. We fabricate in our own workshop on Ferozepur Road, Lahore and another in G-12/4, Islamabad, so the steel and the welded fabric are made by our team rather than outsourced, and Rawalpindi surveys are quick to arrange from Islamabad.",
        "International-grade PVC fabric. We use international-grade PVC coated tensile fabric that is waterproof and blocks sun, welded and tensioned over a steel frame designed for the wind and rain at your site.",
        "Engineer-led work. The company is led by Engr. Shaukat Rauf, and every job starts with a free site survey and a written quotation, with the warranty terms written in it. We offer a structural warranty of up to 15 years, with exact terms in the quotation.",
        "Always reachable. Our phone line, 0302 4001063, is open 24 hours for calls and WhatsApp, so you can send photos of your space in the evening and get an answer without waiting for office hours.",
      ],
      links: [
        ["/about", "About TSP Tensile"],
        ["/projects", "Our projects"],
        ["/pvc-fabric-shades", "PVC fabric shades"],
      ],
    },
  ],
  faqs: [
    { q: "Tensile shade kya hai?", a: "Tensile shade PVC coated fabric hota hai jo steel frame par khinch kar lagaya jata hai. Isse car parking, porch aur walkway ko dhoop aur barish se cover kiya jata hai; Lahore aur Islamabad ke pages neeche link hain.", links: [["/tensile-shade-lahore", "Tensile shade in Lahore"], ["/tensile-shade-islamabad", "Tensile shade in Islamabad"]] },
    { q: "Is a tensile shade waterproof?", a: "Yes, when it is made from PVC coated tensile fabric on a sloped, properly tensioned frame, rain runs off instead of pooling. HDPE shade net is different: it is breathable and does not stop rain. Free site survey on 0302 4001063 (open 24 hours)." },
    { q: "Where can I get a tensile shade near me?", a: "We have a workshop on Ferozepur Road, Lahore and another in G-12/4, Islamabad, and we also work in Rawalpindi. Call or WhatsApp 0302 4001063 (open 24 hours) and our engineer will arrange a free site survey." },
    { q: "Which shade shape is best for a home car park?", a: "A cantilever shade keeps the space in front of the car free of columns, a wall mounted shade suits a narrow driveway, and a porch shade covers the car and the entrance together. The survey decides which fits your gate, wall and driveway width." },
    { q: "What fabric do you use for tensile shades?", a: "We use international grade PVC coated tensile fabric that is waterproof, heat proof and UV-protected, on steel frames made in our own workshop. Structural warranty is up to 15 years." },
    { q: "Kya aap Lahore aur Islamabad dono shehron me tensile shade lagate hain?", a: "Ji haan. Lahore me Ferozepur Road workshop se aur Islamabad/Rawalpindi me G-12/4 workshop se kaam hota hai. Free site survey ke liye 0302 4001063 par call ya WhatsApp karein, hum 24 ghante khule hain." },
  ],
};

// Shared by /shade-selector (visible page in ShadeSelector.tsx and prerendered HTML).
export const PARKING_DESIGNS: GuideSection = {
  h2: "Parking shed designs we build",
  paras: [
    "We build four parking shed designs, and the right one depends on the wall, the driveway width and how many cars you park. Our engineer confirms the choice at a free site survey.",
  ],
  figs: [
    { src: "/images/project_cantilever_parking.webp", alt: "Cantilever tensile parking shed over two cars with no post in front of the cars", caption: "Cantilever parking shed: the posts stand to one side, so nothing blocks the front of the car.", link: ["/cantilever-parking-shade", "Cantilever parking shade"] },
    { src: "/images/project_residential_gate.jpg", alt: "Wall mounted fabric shade over a house gate and car in Lahore", caption: "Wall mounted shade: the house wall carries one side, so it suits a narrow driveway.", link: ["/wall-mounted-shade-lahore", "Wall mounted shade"] },
    { src: "/images/project_villa_driveway.jpg", alt: "Fabric shade over a narrow side driveway of a house", caption: "A narrow side driveway covered with a fabric shade. For one or two cars in a free-standing bay we build 4-post sheds.", link: ["/two-car-parking-shade", "Two car parking shade (4-post)"] },
    { src: "/images/luxury_car_parking.webp", alt: "Rows of tensile parking shades over a commercial car park", caption: "Rows of tensile shades over a commercial car park. Double-side sheds cover bays on both sides of one row of posts.", link: ["/double-side-parking-shade", "Double-side parking shade"] },
  ],
};
