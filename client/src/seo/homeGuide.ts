// Single source for the home page guide: rendered visibly by Home.tsx and in the prerendered HTML.
export type GuideFig = { src: string; alt: string; caption: string; link?: [string, string] };
export type GuideSection = { h2: string; paras: string[]; links?: [string, string][]; figs?: GuideFig[] };
export const HOME_GUIDE: { sections: GuideSection[]; faqs: { q: string; a: string }[] } = {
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
        "In Lahore we work from our workshop on Ferozepur Road and cover areas such as DHA, Bahria Town, Johar Town and Gulberg. In Islamabad and Rawalpindi we work from our G-12/4 workshop near Suzuki Stop. We are open 24 hours on 0302 4001063.",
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
      ],
    },
  ],
  faqs: [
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
    { src: "/images/project_cantilever_parking.jpg", alt: "Cantilever tensile parking shed over two cars with no post in front of the cars", caption: "Cantilever parking shed: the posts stand to one side, so nothing blocks the front of the car.", link: ["/cantilever-parking-shade", "Cantilever parking shade"] },
    { src: "/images/project_residential_gate.jpg", alt: "Wall mounted fabric shade over a house gate and car in Lahore", caption: "Wall mounted shade: the house wall carries one side, so it suits a narrow driveway.", link: ["/wall-mounted-shade-lahore", "Wall mounted shade"] },
    { src: "/images/project_villa_driveway.jpg", alt: "Fabric shade over a narrow side driveway of a house", caption: "A narrow side driveway covered with a fabric shade. For one or two cars in a free-standing bay we build 4-post sheds.", link: ["/two-car-parking-shade", "Two car parking shade (4-post)"] },
    { src: "/images/luxury_car_parking.jpg", alt: "Rows of tensile parking shades over a commercial car park", caption: "Rows of tensile shades over a commercial car park. Double-side sheds cover bays on both sides of one row of posts.", link: ["/double-side-parking-shade", "Double-side parking shade"] },
  ],
};
