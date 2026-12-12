import { useMemo, useState } from "react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";
import { SITE } from "@/seo/site";
import { PARKING_DESIGNS } from "@/seo/homeGuide";

type Place = "home" | "office" | "institution" | "factory" | "leisure";
type Space = "narrow" | "wall" | "open";
type Cars = "none" | "few" | "row" | "many";
type Priority = "rain" | "looks" | "space";

interface Rec {
  title: string;
  why: string;
  link: [string, string];
}

const Q = {
  place: [
    ["home", "Home / house"],
    ["office", "Office, plaza or showroom"],
    ["institution", "School, mosque or hospital"],
    ["factory", "Factory or warehouse"],
    ["leisure", "Rooftop, café, lawn or pool"],
  ],
  space: [
    ["narrow", "Narrow driveway, no room for front posts"],
    ["wall", "Along a strong brick or RCC wall"],
    ["open", "Open area, posts can go anywhere"],
  ],
  cars: [
    ["none", "No cars, it is for people"],
    ["few", "1–2 cars"],
    ["row", "3–10 cars in a row"],
    ["many", "More than 10 cars"],
  ],
  priority: [
    ["rain", "Full rain and hail protection"],
    ["looks", "A shape that looks good"],
    ["space", "Maximum free space, fewest posts"],
  ],
} as const;

function recommend(place: Place, space: Space, cars: Cars, priority: Priority): Rec[] {
  const recs: Rec[] = [];
  const add = (r: Rec) => { if (!recs.find((x) => x.link[0] === r.link[0])) recs.push(r); };

  if (place === "factory") {
    add({ title: "Steel shed", why: "Factories and warehouses usually need a fully covered steel shed for storage or work areas; a fabric parking shade can be added for staff cars.", link: ["/industrial-shed-lahore", "Industrial sheds"] });
    if (cars !== "none") add({ title: "Factory parking shade", why: "Long rows of staff and visitor cars are covered with cantilever or double-side frames.", link: ["/factory-parking-shade", "Factory parking shades"] });
  }
  if (place === "leisure") {
    add({ title: priority === "looks" ? "Sail or umbrella shade" : "Umbrella shade", why: "Rooftops, cafés and lawns need shade over seating with few posts; umbrella and sail shapes do this and look light.", link: [priority === "looks" ? "/sail-shade" : "/umbrella-shade", priority === "looks" ? "Sail shades" : "Umbrella shades"] });
    add({ title: "Pool or rooftop shade", why: "For pools and rooftops the fabric is chosen to block UV and handle wind on an exposed site.", link: ["/swimming-pool-shade", "Pool shades"] });
  }
  if (place === "institution") {
    add({ title: cars === "none" ? "Courtyard and walkway shades" : "School / mosque / hospital shades", why: "Assembly areas, courtyards and drop-off points need wide covered spans that stay open for people to move.", link: [cars === "none" ? "/walkway-canopy" : "/school-and-mosque-shades", cars === "none" ? "Walkway canopies" : "School and mosque shades"] });
    if (cars !== "none") add({ title: "Hospital or institution parking", why: "Staff and visitor parking is usually covered with cantilever or double-side frames.", link: ["/hospital-parking-shade", "Hospital parking shades"] });
  }

  if (cars !== "none" && place !== "leisure") {
    if (space === "narrow" || space === "wall") {
      add({ title: space === "wall" ? "Wall mounted shade" : "Cantilever shade", why: space === "wall" ? "Fixed to a strong wall on one side, it keeps the driveway free of front posts. Weak walls get a steel back-frame or slim column." : "All posts sit on one side, so cars drive in without hitting front columns.", link: [space === "wall" ? "/wall-mounted-shade-lahore" : "/cantilever-parking-shade", space === "wall" ? "Wall mounted shades" : "Cantilever shades"] });
    }
    if (cars === "few") {
      add({ title: priority === "looks" ? "Arch or pyramid porch shade" : "Car porch shade", why: "For one or two cars at home, a porch shade in an arch, pyramid or sail shape matches the house front.", link: [priority === "looks" ? "/pyramid-and-dome-shades" : "/car-porch-shade-lahore", priority === "looks" ? "Pyramid and dome shades" : "Car porch shades"] });
      add({ title: "Two-car shade", why: "Sized so both doors open on both cars.", link: ["/two-car-parking-shade", "Two-car parking shades"] });
    }
    if (cars === "row" || cars === "many") {
      if (priority === "space" || space !== "open") add({ title: "Cantilever parking shade", why: "Columns on one side only, so every bay is easy to use.", link: ["/cantilever-parking-shade", "Cantilever parking shades"] });
      if (cars === "many" || space === "open") add({ title: "Double-side parking shade", why: "Two rows of cars face to face under one roof with one line of centre columns: the most cars per column.", link: ["/double-side-parking-shade", "Double-side parking shades"] });
    }
  }
  if (cars === "none" && place === "home") {
    add({ title: "Sail or umbrella shade", why: "For a lawn, terrace or seating area at home, a sail or umbrella shade gives shade with few posts.", link: ["/sail-shade", "Sail shades"] });
  }
  if (priority === "rain") {
    add({ title: "Waterproof PVC fabric", why: "For full rain protection choose PVC coated fabric (not shade net) with enough slope and a gutter. In Islamabad, design for hail too.", link: ["/monsoon-waterproof-shade", "Monsoon waterproof shades"] });
  }
  if (recs.length === 0) add({ title: "Car parking shade", why: "A standard fabric parking shade suits most homes and businesses.", link: ["/car-parking-shades", "Car parking shades"] });
  return recs.slice(0, 3);
}

function Choice<T extends string>({ name, label, options, value, onChange }: { name: string; label: string; options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="sel-q">
      <legend>{label}</legend>
      <div className="sel-opts">
        {options.map(([k, t]) => (
          <label key={k} className={`sel-opt${value === k ? " is-on" : ""}`}>
            <input type="radio" name={name} checked={value === k} onChange={() => onChange(k)} />
            {t}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function ShadeSelectorPage() {
  useSEO({
    title: "Which Shade Do I Need? Shade Selector | TSP Tensile",
    description: "Answer four questions about your place, space, cars and priority to see which car parking, porch, tensile or sail shade suits you. Free, no prices.",
    path: "/shade-selector",
    breadcrumbs: [{ name: "Shade selector", url: "/shade-selector" }],
  });

  const [place, setPlace] = useState<Place>("home");
  const [space, setSpace] = useState<Space>("narrow");
  const [cars, setCars] = useState<Cars>("few");
  const [priority, setPriority] = useState<Priority>("rain");
  const recs = useMemo(() => recommend(place, space, cars, priority), [place, space, cars, priority]);

  const label = (arr: readonly (readonly [string, string])[], k: string) => arr.find(([x]) => x === k)?.[1] ?? k;
  const wa = encodeURIComponent(
    `Assalam-o-Alaikum TSP Tensile! Shade selector: ${label(Q.place, place)}, ${label(Q.space, space)}, ${label(Q.cars, cars)}, priority: ${label(Q.priority, priority)}. Suggested: ${recs[0]?.title}. Please arrange a free site survey.`
  );

  return (
    <div className="inner-page">
      <section className="page-hero" style={{ background: "var(--ink)" }}>
        <div className="container page-hero-content">
          <p className="eyebrow" style={{ color: "var(--sage)" }}>Free planning tool</p>
          <h1>Which shade do I need?</h1>
          <p className="page-hero-sub">Answer four quick questions and see which shade type fits your place, then book a free site survey to confirm it.</p>
        </div>
      </section>

      <section className="container sel-wrap">
        <div className="sel-form">
          <Choice name="place" label="1. Where is the shade going?" options={Q.place} value={place} onChange={setPlace} />
          <Choice name="space" label="2. What is the space like?" options={Q.space} value={space} onChange={setSpace} />
          <Choice name="cars" label="3. How many cars?" options={Q.cars} value={cars} onChange={setCars} />
          <Choice name="priority" label="4. What matters most?" options={Q.priority} value={priority} onChange={setPriority} />
        </div>

        <div className="sel-result" aria-live="polite">
          <h2>Our suggestion</h2>
          {recs.map((r, i) => (
            <div key={r.link[0]} className={`sel-card${i === 0 ? " is-top" : ""}`}>
              <h3>{i === 0 ? "Best fit: " : "Also consider: "}{r.title}</h3>
              <p>{r.why}</p>
              <Link href={r.link[0]}>Read about {r.link[1].toLowerCase()} →</Link>
            </div>
          ))}
          <p className="sel-note">This is general guidance. Our engineer checks walls, ground, drainage, wind and society rules at a free site survey before anything is made.</p>
          <div className="sel-cta">
            <a className="cta-btn cta-btn-call" href={`tel:${SITE.phoneIntl}`}>Call now: {SITE.phone}</a>
            <a className="cta-btn cta-btn-wa" href={`https://wa.me/${SITE.whatsapp}?text=${wa}`} target="_blank" rel="noopener noreferrer">Send my answers on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="container sel-faq" aria-label="Parking shed designs">
        <h2>{PARKING_DESIGNS.h2}</h2>
        {PARKING_DESIGNS.paras.map((p) => <p key={p}>{p}</p>)}
        {PARKING_DESIGNS.figs?.map((f) => (
          <figure key={f.src} style={{ margin: "20px 0" }}>
            <img src={f.src} alt={f.alt} width={1024} height={449} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: 8 }} />
            <figcaption style={{ fontSize: 14, marginTop: 6 }}>{f.caption}{f.link && <> <Link href={f.link[0]}>{f.link[1]}</Link></>}</figcaption>
          </figure>
        ))}
      </section>

      <section className="container sel-faq">
        <h2>Questions people ask</h2>
        <h3>What shade is best for a narrow driveway?</h3>
        <p>A wall mounted or cantilever shade, because neither needs posts at the front where the car drives in.</p>
        <h3>Shade net or PVC fabric?</h3>
        <p>Shade net lets air and some rain through and suits nurseries and sports areas. For cars and porches where you want to stay dry, PVC coated fabric is the right choice.</p>
        <h3>Ghar ke porch ke liye kaunsa shade behtar hai?</h3>
        <p>Agar deewar mazboot ho to wall mounted shade, warna 2 ya 4 poles wala porch shade. Arch ya pyramid shape ghar ke front ke sath acha lagta hai. Final faisla site survey par hota hai.</p>
        <h3>Which parking shed design should I choose for my car?</h3>
        <p>Choose a wall mounted shed when the wall is strong and the driveway is narrow, a cantilever shed when you want no post in front of the car, a 4-post shed for a free-standing bay, and a double-side shed for rows of cars. Our engineer confirms the design at a free site survey.</p>
      </section>
    </div>
  );
}
