// ---------- app.js v7 (final, robust & clean) ----------

// Constants
const AU_IN_KM = 149597870.7;
const LY_IN_KM = 9460730472580.8;

// i18n (ASCII-safe)
const I18N = {
  en:{ui:{title:"Stellar School",tagline:"Learn the cosmos—one object at a time",
    nav:{all:"All",star:"Stars",planet:"Planets",moon:"Moons",galaxy:"Galaxies",nebula:"Nebulae",comet:"Comets",spacecraft:"Spacecraft",blackhole:"Black Holes",asteroid:"Asteroids",cluster:"Clusters",dwarf:"Dwarf Planets"},
    searchPlaceholder:"Search objects, tags, facts...",sortBy:"Sort by:",sort:{featured:"Featured",name_asc:"Name (A->Z)",name_desc:"Name (Z->A)",distance_asc:"Distance (near -> far)",distance_desc:"Distance (far -> near)",type:"Type"},
    statsShowing:(f,t)=>`Showing ${f} of ${t} objects`,filterLabel:(x)=>`Filter: ${x}`,searchLabel:(q)=>`Search: "${q}"`,learnMore:"Learn more",detail:{overview:"Overview",facts:"Fast facts",distance:"Distance"},
    typeBadge:{star:"Star",planet:"Planet",moon:"Moon",galaxy:"Galaxy",nebula:"Nebula",comet:"Comet",spacecraft:"Spacecraft",blackhole:"Black Hole",asteroid:"Asteroid",cluster:"Cluster",dwarf:"Dwarf Planet"}}},
  az:{ui:{title:"Ulduz Mektebi",tagline:"Kainati oyren — addim-addim",
    nav:{all:"Hamisi",star:"Ulduzlar",planet:"Planetler",moon:"Aylar",galaxy:"Qalaktikalar",nebula:"Dumanliqlar",comet:"Kometler",spacecraft:"Kosmik aparatlar",blackhole:"Qara delikler",asteroid:"Asteroidler",cluster:"Kumeler",dwarf:"Cirdan planetler"},
    searchPlaceholder:"Obyektler, teqler, faktlar axtar...",sortBy:"Siralama:",sort:{featured:"Secilmis",name_asc:"Ad (A->Z)",name_desc:"Ad (Z->A)",distance_asc:"Mesafe (yaxin -> uzaq)",distance_desc:"Mesafe (uzaq -> yaxin)",type:"Nov"},
    statsShowing:(f,t)=>`${f} / ${t} obyekt gosterilir`,filterLabel:(x)=>`Süzgəc: ${x}`,searchLabel:(q)=>`Axtaris: "${q}"`,learnMore:"Daha cox",detail:{overview:"Icmal",facts:"Suratli faktlar",distance:"Mesafe"},
    typeBadge:{star:"Ulduz",planet:"Planet",moon:"Ay",galaxy:"Qalaktika",nebula:"Dumanliq",comet:"Komet",spacecraft:"Kosmik aparat",blackhole:"Qara delik",asteroid:"Asteroid",cluster:"Kume",dwarf:"Cirdan planet"}}},
  ru:{ui:{title:"Zvezdnaya Shkola",tagline:"Izuchai kosmos — obekt za obektom",
    nav:{all:"Vse",star:"Zvezdy",planet:"Planety",moon:"Sputniki",galaxy:"Galaktiki",nebula:"Tumannosti",comet:"Komety",spacecraft:"Kosmicheskie apparaty",blackhole:"Chernye dyry",asteroid:"Asteroidy",cluster:"Skopleniya",dwarf:"Karlikovye planety"},
    searchPlaceholder:"Iskat obekty, tegi, fakty...",sortBy:"Sortirovka:",sort:{featured:"Izbrannoe",name_asc:"Imya (A->Z)",name_desc:"Imya (Z->A)",distance_asc:"Distanciya (blizhe -> dalshe)",distance_desc:"Distanciya (dalshe -> blizhe)",type:"Tip"},
    statsShowing:(f,t)=>`Pokazano ${f} iz ${t} obektov`,filterLabel:(x)=>`Filtr: ${x}`,searchLabel:(q)=>`Poisk: "${q}"`,learnMore:"Podrobnee",detail:{overview:"Obzor",facts:"Kratkie fakty",distance:"Rasstoyanie"},
    typeBadge:{star:"Zvezda",planet:"Planeta",moon:"Sputnik",galaxy:"Galaktika",nebula:"Tumannost",comet:"Kometa",spacecraft:"Kosm. apparat",blackhole:"Chernaya dyra",asteroid:"Asteroid",cluster:"Skoplenie",dwarf:"Karlikovaya planeta"}}},
};
let LANG = localStorage.getItem("stellar.lang") || "en";
function t(path){
  const seg = path.split(".");
  let o = I18N[LANG];
  for(const s of seg){ if(!o) break; o = o[s]; }
  if(typeof o === "undefined"){
    let o2 = I18N.en; for(const s of seg){ if(!o2) break; o2 = o2[s]; }
    return o2;
  }
  return o;
}

// Dataset (broad, ASCII-safe; ~60 entries)
function entry(o){ return o; }
const DATA = [
  // Stars
  entry({id:"sun", name:"The Sun", type:"star", distance:{value:1, unit:"AU", ref:"From Earth (avg)"}, summary:"G-type main-sequence star powering the solar system.", facts:["Diameter about 1,390,000 km","Surface temp about 5,778 K","Holds most of the solar system mass"], tags:["G-type","Main Sequence","Heliophysics"]}),
  entry({id:"betelgeuse", name:"Betelgeuse", type:"star", distance:{value:642, unit:"ly"}, summary:"Red supergiant nearing the end of its life.", facts:["M-type","Radius about 1000x the Sun","Variable brightness"], tags:["Red Supergiant","Orion","Variable"]}),
  entry({id:"rigel", name:"Rigel", type:"star", distance:{value:860, unit:"ly"}, summary:"Blue supergiant and the brightest star in Orion.", facts:["B8Ia","High mass","Very luminous"], tags:["Blue Supergiant","Orion"]}),
  entry({id:"proxima", name:"Proxima Centauri", type:"star", distance:{value:4.24, unit:"ly"}, summary:"Closest star to the Sun; hosts Proxima b.", facts:["Flare star","M-dwarf"], tags:["Closest Star"]}),
  entry({id:"barnards", name:"Barnard's Star", type:"star", distance:{value:5.96, unit:"ly"}, summary:"Nearby red dwarf with high proper motion.", facts:["M4","Old star"], tags:["Red Dwarf","Nearby"]}),
  entry({id:"vega", name:"Vega", type:"star", distance:{value:25, unit:"ly"}, summary:"Bright A-type star in Lyra.", facts:["Rapid rotation","Debris disk"], tags:["A-type","Bright"]}),

  // Planets
  entry({id:"mercury", name:"Mercury", type:"planet", distance:{value:0.39, unit:"AU", ref:"From Sun"}, summary:"Smallest, fastest-orbiting planet with extreme temperature swings.", facts:["Orbital period 88 days","No thick atmosphere","Heavily cratered"], tags:["Terrestrial","Cratered","Extreme"]}),
  entry({id:"venus", name:"Venus", type:"planet", distance:{value:0.72, unit:"AU", ref:"From Sun"}, summary:"Earth-sized planet with a strong greenhouse effect.", facts:["Surface temp around 465 C","Thick CO2 clouds","Retrograde rotation"], tags:["Terrestrial","Greenhouse"]}),
  entry({id:"earth", name:"Earth", type:"planet", distance:{value:1, unit:"AU", ref:"From Sun"}, summary:"Our home world with liquid water and life.", facts:["Diameter 12,742 km","One natural satellite","Habitable zone"], tags:["Terrestrial","Habitable"]}),
  entry({id:"mars", name:"Mars", type:"planet", distance:{value:1.52, unit:"AU", ref:"From Sun"}, summary:"Red planet with the largest volcano, Olympus Mons.", facts:["Two moons Phobos and Deimos","Thin CO2 atmosphere","Dust storms"], tags:["Terrestrial","Exploration"]}),
  entry({id:"jupiter", name:"Jupiter", type:"planet", distance:{value:5.2, unit:"AU", ref:"From Sun"}, summary:"Largest planet, a gas giant with a Great Red Spot.", facts:["Diameter about 139,820 km","Many moons","Rapid rotation"], tags:["Gas Giant","Moons"]}),
  entry({id:"saturn", name:"Saturn", type:"planet", distance:{value:9.58, unit:"AU", ref:"From Sun"}, summary:"Gas giant famous for its ring system.", facts:["Low density","Many moons","Rings of ice and rock"], tags:["Gas Giant","Rings"]}),
  entry({id:"uranus", name:"Uranus", type:"planet", distance:{value:19.2, unit:"AU", ref:"From Sun"}, summary:"Ice giant tipped on its side.", facts:["Axial tilt about 98 degrees","Very cold atmosphere","Many moons"], tags:["Ice Giant","Tilted"]}),
  entry({id:"neptune", name:"Neptune", type:"planet", distance:{value:30.05, unit:"AU", ref:"From Sun"}, summary:"Farthest known planet with strong winds.", facts:["Great Dark Spot","Many moons"], tags:["Ice Giant","Winds"]}),

  // Dwarf planets
  entry({id:"pluto", name:"Pluto", type:"dwarf", distance:{value:39.5, unit:"AU"}, summary:"Dwarf planet in the Kuiper Belt.", facts:["Tombaugh Regio heart shape","Thin nitrogen atmosphere","Moon Charon"], tags:["Kuiper Belt","Dwarf Planet"]}),
  entry({id:"ceres", name:"Ceres", type:"dwarf", distance:{value:2.77, unit:"AU"}, summary:"Dwarf planet in the asteroid belt.", facts:["Diameter about 940 km","Occator bright spots","Water-bearing minerals"], tags:["Asteroid Belt","Dawn mission"]}),
  entry({id:"eris", name:"Eris", type:"dwarf", distance:{value:68, unit:"AU"}, summary:"Massive Kuiper Belt dwarf planet.", facts:["More massive than Pluto","Moon Dysnomia"], tags:["Scattered Disk"]}),
  entry({id:"haumea", name:"Haumea", type:"dwarf", distance:{value:43, unit:"AU"}, summary:"Elongated, fast-rotating dwarf planet.", facts:["Has a ring","Moons Hiiaka and Namaka"], tags:["Kuiper Belt"]}),
  entry({id:"makemake", name:"Makemake", type:"dwarf", distance:{value:45.7, unit:"AU"}, summary:"Bright Kuiper Belt dwarf planet.", facts:["Possible methane ice","Moon MK2"], tags:["Kuiper Belt"]}),

  // Moons
  entry({id:"moon", name:"The Moon", type:"moon", distance:{value:384400, unit:"km", ref:"From Earth"}, summary:"Earth's only natural satellite, tidally locked.", facts:["Period about 27.3 days","Synchronous rotation"], tags:["Lunar","Cratered"]}),
  entry({id:"io", name:"Io", type:"moon", distance:{value:5.2, unit:"AU", ref:"Orbits Jupiter"}, summary:"Most volcanically active body in the solar system.", facts:["Sulfur volcanoes","Tidal heating"], tags:["Galilean","Volcanic"]}),
  entry({id:"europa", name:"Europa", type:"moon", distance:{value:5.2, unit:"AU", ref:"Orbits Jupiter"}, summary:"Icy world with a subsurface ocean.", facts:["Potential habitability","Ice cracks"], tags:["Galilean","Ocean"]}),
  entry({id:"ganymede", name:"Ganymede", type:"moon", distance:{value:5.2, unit:"AU", ref:"Orbits Jupiter"}, summary:"Largest moon in the solar system.", facts:["Bigger than Mercury","Has magnetic field"], tags:["Galilean"]}),
  entry({id:"callisto", name:"Callisto", type:"moon", distance:{value:5.2, unit:"AU", ref:"Orbits Jupiter"}, summary:"Heavily cratered, ancient surface.", facts:["Valhalla basin","Thin atmosphere"], tags:["Galilean"]}),
  entry({id:"titan", name:"Titan", type:"moon", distance:{value:9.58, unit:"AU", ref:"Orbits Saturn"}, summary:"Thick atmosphere with methane lakes.", facts:["Huygens landing","Rivers and deltas"], tags:["Methane","Atmosphere"]}),
  entry({id:"enceladus", name:"Enceladus", type:"moon", distance:{value:9.58, unit:"AU", ref:"Orbits Saturn"}, summary:"Icy moon with geysers feeding Saturn's E-ring.", facts:["Subsurface ocean","Organics found"], tags:["Plumes","Ocean"]}),
  entry({id:"triton", name:"Triton", type:"moon", distance:{value:30.05, unit:"AU", ref:"Orbits Neptune"}, summary:"Captured Kuiper Belt object with geysers.", facts:["Retrograde orbit","Cold nitrogen jets"], tags:["Captured","KBO"]}),
  entry({id:"charon", name:"Charon", type:"moon", distance:{value:39.5, unit:"AU", ref:"Orbits Pluto"}, summary:"Large moon forming a binary dwarf system.", facts:["Tidal lock with Pluto","Red polar cap"], tags:["Binary System"]}),

  // Asteroids
  entry({id:"vesta", name:"Vesta", type:"asteroid", distance:{value:2.36, unit:"AU"}, summary:"Second-most massive asteroid.", facts:["Rheasilvia basin","Differentiated body"], tags:["Asteroid Belt","Dawn"]}),
  entry({id:"pallas", name:"Pallas", type:"asteroid", distance:{value:2.77, unit:"AU"}, summary:"One of the largest asteroids.", facts:["Inclined orbit","B-type"], tags:["Asteroid Belt"]}),
  entry({id:"psyche", name:"Psyche", type:"asteroid", distance:{value:3, unit:"AU"}, summary:"Metal-rich asteroid; NASA mission.", facts:["Likely iron-nickel core","Mission in flight"], tags:["M-type"]}),
  entry({id:"ceresOccator", name:"Occator Crater (Ceres)", type:"asteroid", distance:{value:2.77, unit:"AU"}, summary:"Famous bright spot region on Ceres.", facts:["Sodium carbonates","Possible cryovolcanism"], tags:["Bright Spots"]}),

  // Comets
  entry({id:"halley", name:"1P/Halley", type:"comet", distance:{value:0.586, unit:"AU", ref:"Perihelion"}, summary:"Short-period comet, about 76-year period.", facts:["Nucleus about 11 km","Last perihelion 1986"], tags:["Periodic"]}),
  entry({id:"hale-bopp", name:"C/1995 O1 (Hale-Bopp)", type:"comet", distance:{value:0.914, unit:"AU", ref:"Perihelion"}, summary:"Exceptionally bright comet of 1997.", facts:["Huge coma","Visible for months"], tags:["Great Comet"]}),
  entry({id:"67p", name:"67P/Churyumov-Gerasimenko", type:"comet", distance:{value:1.24, unit:"AU", ref:"Perihelion"}, summary:"Visited by Rosetta; rubber-duck shape.", facts:["Philae landing","Jets and pits"], tags:["Jupiter-family"]}),

  // Nebulae
  entry({id:"orion", name:"Orion Nebula (M42)", type:"nebula", distance:{value:1344, unit:"ly"}, summary:"Stellar nursery visible in Orion.", facts:["Trapezium cluster","Emission nebula"], tags:["Starbirth","M42"]}),
  entry({id:"eagle", name:"Eagle Nebula (M16)", type:"nebula", distance:{value:7000, unit:"ly"}, summary:"Home to the Pillars of Creation.", facts:["H II region","Active star formation"], tags:["Pillars","M16"]}),
  entry({id:"crab", name:"Crab Nebula (M1)", type:"nebula", distance:{value:6500, unit:"ly"}, summary:"Supernova remnant recorded in 1054 CE.", facts:["Pulsar at center","Filamentary structure"], tags:["SNR","M1"]}),
  entry({id:"rosette", name:"Rosette Nebula", type:"nebula", distance:{value:5200, unit:"ly"}, summary:"Large star-forming region in Monoceros.", facts:["Central cluster NGC 2244","Emission nebula"], tags:["Starbirth"]}),
  entry({id:"lagoon", name:"Lagoon Nebula (M8)", type:"nebula", distance:{value:4100, unit:"ly"}, summary:"Bright emission nebula in Sagittarius.", facts:["Hourglass region","Young stars"], tags:["M8"]}),

  // Clusters
  entry({id:"pleiades", name:"Pleiades (M45)", type:"cluster", distance:{value:444, unit:"ly"}, summary:"Bright open cluster in Taurus.", facts:["Blue reflection nebulae","Young hot stars"], tags:["Seven Sisters","M45"]}),
  entry({id:"omegaCen", name:"Omega Centauri", type:"cluster", distance:{value:17000, unit:"ly"}, summary:"Massive globular cluster.", facts:["Millions of stars","Multiple populations"], tags:["Globular"]}),
  entry({id:"hyades", name:"Hyades", type:"cluster", distance:{value:153, unit:"ly"}, summary:"Nearest open cluster to Earth.", facts:["V-shaped in Taurus","Older cluster"], tags:["Open Cluster"]}),

  // Galaxies
  entry({id:"milkyway", name:"Milky Way", type:"galaxy", distance:{value:0, unit:"ly", ref:"We live here"}, summary:"Our barred spiral galaxy.", facts:["Very many stars","About 100k to 200k ly across"], tags:["Barred Spiral","Local Group"]}),
  entry({id:"andromeda", name:"Andromeda Galaxy (M31)", type:"galaxy", distance:{value:2500000, unit:"ly"}, summary:"Nearest large spiral; future merger partner.", facts:["About one trillion stars","Roughly 220k ly across"], tags:["Spiral","Local Group"]}),
  entry({id:"triangulum", name:"Triangulum Galaxy (M33)", type:"galaxy", distance:{value:2730000, unit:"ly"}, summary:"Small spiral galaxy in the Local Group.", facts:["Rich H II regions","Face-on spiral"], tags:["Spiral","M33"]}),
  entry({id:"sombrero", name:"Sombrero Galaxy (M104)", type:"galaxy", distance:{value:29000000, unit:"ly"}, summary:"Edge-on galaxy with a striking dust lane.", facts:["Large bulge","Classic silhouette"], tags:["Spiral","M104"]}),
  entry({id:"whirlpool", name:"Whirlpool Galaxy (M51)", type:"galaxy", distance:{value:23000000, unit:"ly"}, summary:"Grand-design spiral interacting with NGC 5195.", facts:["Well-defined arms","Starburst regions"], tags:["Spiral","M51"]}),

  // Black holes
  entry({id:"sgrA", name:"Sagittarius A*", type:"blackhole", distance:{value:26700, unit:"ly"}, summary:"Supermassive black hole at the Milky Way center.", facts:["About 4 million solar masses","EHT shadow image"], tags:["SMBH","Galactic Center"]}),
  entry({id:"m87", name:"M87*", type:"blackhole", distance:{value:53000000, unit:"ly"}, summary:"First black hole imaged by the EHT.", facts:["Jet spanning thousands of ly","Billions of solar masses"], tags:["SMBH","EHT"]}),

  // Spacecraft
  entry({id:"iss", name:"International Space Station", type:"spacecraft", distance:{value:400, unit:"km", ref:"Above Earth"}, summary:"Modular station in low Earth orbit for research.", facts:["Orbits about every 93 minutes","Crew 3 to 7","Since 1998"], tags:["LEO","Research"]}),
  entry({id:"jwst", name:"James Webb Space Telescope", type:"spacecraft", distance:{value:1.5, unit:"million_km", ref:"Sun-Earth L2"}, summary:"Infrared observatory revealing the early universe.", facts:["Launched 2021","Mirror 6.5 m","Large sunshield"], tags:["Infrared","Deep Sky","L2"]}),
  entry({id:"hubble", name:"Hubble Space Telescope", type:"spacecraft", distance:{value:540, unit:"km", ref:"Low Earth orbit"}, summary:"Optical and UV telescope since 1990.", facts:["Five servicing missions","Deep Field images"], tags:["LEO","Optical"]}),
  entry({id:"voyager1", name:"Voyager 1", type:"spacecraft", distance:{value:161, unit:"AU", ref:"Approx as of 2025"}, summary:"Farthest human-made object; now in interstellar space.", facts:["Launched 1977","Golden Record"], tags:["Heliosphere","Interstellar"]}),
];

// Utils
function normalizeKm(d){
  if(!d) return Number.POSITIVE_INFINITY;
  switch(d.unit){
    case "km": return d.value;
    case "million_km": return d.value * 1000000;
    case "AU": return d.value * AU_IN_KM;
    case "ly": return d.value * LY_IN_KM;
    default: return Number.POSITIVE_INFINITY;
  }
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]));
}
function titlecase(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function iconFor(type){
  const p = {
    star: "<path d='M12 2l2.9 6.4 6.9.7-5.1 4.6 1.5 6.8L12 17l-6.2 3.5 1.5-6.8L2.1 9.1l6.9-.7L12 2z'/>",
    planet: "<circle cx='12' cy='12' r='5'/><ellipse cx='12' cy='12' rx='10' ry='5' fill='none' stroke='currentColor' stroke-width='2'/>",
    moon: "<circle cx='10' cy='12' r='5'/><circle cx='8' cy='10' r='2' fill='var(--bg)'/>",
    galaxy: "<path d='M2 12c0-4 6-6 10-6s10 2 10 6-6 6-10 6S2 16 2 12z' fill='none' stroke='currentColor' stroke-width='2'/>",
    nebula: "<path d='M4 12c0-5 6-8 8-8s8 3 8 8-6 8-8 8-8-3-8-8z' fill='none' stroke='currentColor' stroke-width='2'/>",
    comet: "<path d='M3 12c4-3 8-5 13-6l5-2-2 5c-1 5-3 9-6 13' fill='none' stroke='currentColor' stroke-width='2'/>",
    spacecraft: "<rect x='8' y='8' width='8' height='8' rx='2'/><path d='M4 12h4M16 12h4' stroke='currentColor' stroke-width='2'/>",
    blackhole: "<circle cx='12' cy='12' r='4'/><circle cx='12' cy='12' r='8' fill='none' stroke='currentColor' stroke-width='2'/>",
    asteroid: "<path d='M7 5c3-2 7-2 10 1s3 7 1 10-7 3-10 1S5 8 7 5z' fill='none' stroke='currentColor' stroke-width='2'/>",
    cluster: "<circle cx='8' cy='8' r='2'/><circle cx='14' cy='10' r='2'/><circle cx='10' cy='14' r='2'/>",
    dwarf: "<circle cx='12' cy='12' r='5'/>"
  };
  return `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">${p[type]||p.star}</svg>`;
}

// State
let filterType="all", searchQuery="", sortMode="featured";

// DOM refs (assigned in init)
let cardsEl, statsEl, searchEl, sortEl, navEl, dialogEl, dialogTitleEl, dialogBodyEl, langEl;

// Compute pipeline
function computeList(){
  let list = DATA.slice();
  if(filterType !== "all") list = list.filter(o => o.type === filterType);
  if(searchQuery){
    const q = searchQuery;
    list = list.filter(o => [o.name,o.type,o.summary,...(o.tags||[]),...(o.facts||[])].join(" ").toLowerCase().includes(q));
  }
  switch(sortMode){
    case "name_asc": list.sort((a,b)=> a.name.localeCompare(b.name)); break;
    case "name_desc": list.sort((a,b)=> b.name.localeCompare(a.name)); break;
    case "distance_asc": list.sort((a,b)=> normalizeKm(a.distance) - normalizeKm(b.distance)); break;
    case "distance_desc": list.sort((a,b)=> normalizeKm(b.distance) - normalizeKm(a.distance)); break;
    case "type": list.sort((a,b)=> a.type.localeCompare(b.type) || a.name.localeCompare(b.name)); break;
    default: list.sort((a,b)=> a.type.localeCompare(b.type) || a.name.localeCompare(b.name)); break;
  }
  return list;
}

function fmtDistance(d){
  if(!d) return "—";
  const base =
    d.unit==="km" ? `${d.value.toLocaleString()} km` :
    d.unit==="million_km" ? `${d.value.toLocaleString()} million km` :
    d.unit==="AU" ? `${d.value} AU` :
    d.unit==="ly" ? `${d.value.toLocaleString()} ly` :
    `${d.value} ${d.unit}`;
  return d.ref ? `${base} · ${d.ref}` : base;
}

function cardHtml(o){
  return `
  <article class="card" tabindex="0" data-type="${o.type}" data-id="${o.id}">
    <div class="aura"></div>
    <div class="card-header">
      <div class="iconwrap">${iconFor(o.type)}</div>
      <h3>${escapeHtml(o.name)}</h3>
      <span class="type-badge">${t("ui.typeBadge."+o.type) || titlecase(o.type)}</span>
    </div>
    <p>${escapeHtml(o.summary)}</p>
    <div class="tags">${(o.tags||[]).map(t=> `<span class="tag">#${escapeHtml(t)}</span>`).join("")}</div>
    <div class="meta"><span class="dot" aria-hidden="true"></span><span class="distance">${fmtDistance(o.distance)}</span></div>
    <div class="cta"><button class="open-detail">${t("ui.learnMore")}</button></div>
  </article>`;
}

function openDetail(id){
  const o = DATA.find(x=> x.id===id);
  if(!o) return;
  dialogTitleEl.textContent = o.name;
  dialogBodyEl.innerHTML = `
    <section class="detail-panel">
      <p class="detail-subtitle">${t("ui.detail.overview")}</p>
      <p>${escapeHtml(o.summary)}</p>
      <div class="tags" style="margin-top:8px">${(o.tags||[]).map(t=> `<span class="tag">#${escapeHtml(t)}</span>`).join("")}</div>
    </section>
    <section class="detail-panel">
      <p class="detail-subtitle">${t("ui.detail.facts")}</p>
      <ul class="facts">${(o.facts||[]).map(f=> `<li>${escapeHtml(f)}</li>`).join("")}</ul>
      <p class="detail-subtitle" style="margin-top:10px">${t("ui.detail.distance")}</p>
      <p>${fmtDistance(o.distance)}</p>
    </section>`;
  if(typeof dialogEl.showModal === "function"){ dialogEl.showModal(); } else { dialogEl.setAttribute("open","true"); }
}

// Tilt (guarded)
const DISABLE_TILT = matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)").matches;
function attachTilt(card){
  if(DISABLE_TILT) return;
  const aura = card.querySelector(".aura");
  const strength = 10;
  function onMove(e){
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (py - 0.5) * -strength;
    const ry = (px - 0.5) * strength;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    aura.style.transform = `translate(${(px-0.5)*40}px, ${(py-0.5)*40}px)`;
  }
  function onLeave(){ card.style.transform = ""; aura.style.transform = ""; }
  card.addEventListener("mousemove", onMove);
  card.addEventListener("mouseleave", onLeave);
}

function render(){
  const list = computeList();
  cardsEl.innerHTML = list.map(cardHtml).join("");
  cardsEl.querySelectorAll(".card").forEach(el=>{
    attachTilt(el);
    el.querySelector(".open-detail").addEventListener("click", ()=> openDetail(el.dataset.id));
  });
  statsEl.innerHTML = `<span class="badge">${t("ui.statsShowing")(list.length, DATA.length)}</span>`
    + (filterType!=="all" ? ` <span class="badge">${t("ui.filterLabel")(titlecase(filterType))}</span>` : "")
    + (searchQuery ? ` <span class="badge">${t("ui.searchLabel")(escapeHtml(searchQuery))}</span>` : "");
  console.log("[Stellar v7] Rendered", list.length, "of", DATA.length);
}

// Nav + UI text
function applyLanguage(){
  document.querySelector(".brand-text h1").textContent = t("ui.title");
  document.querySelector(".brand-text .tag").textContent = t("ui.tagline");
  const order = ["all","star","planet","moon","galaxy","nebula","comet","spacecraft","blackhole","asteroid","cluster","dwarf"];
  navEl.innerHTML = order.map(k=> `<button class="nav-pill" data-filter="${k}" aria-pressed="${(filterType===k || (k==="all" && filterType==="all"))?"true":"false"}">${t("ui.nav."+k)}</button>`).join("");
  navEl.querySelectorAll(".nav-pill").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      navEl.querySelectorAll(".nav-pill").forEach(b=> b.setAttribute("aria-pressed","false"));
      btn.setAttribute("aria-pressed","true");
      filterType = btn.dataset.filter;
      render();
    });
  });
  searchEl.setAttribute("placeholder", t("ui.searchPlaceholder"));
  document.querySelector(".sort-label").textContent = t("ui.sortBy");
  const labels = t("ui.sort");
  sortEl.innerHTML = `<option value="featured">${labels.featured}</option>
    <option value="name_asc">${labels.name_asc}</option>
    <option value="name_desc">${labels.name_desc}</option>
    <option value="distance_asc">${labels.distance_asc}</option>
    <option value="distance_desc">${labels.distance_desc}</option>
    <option value="type">${labels.type}</option>`;
  sortEl.value = sortMode;
  render();
}

// Starfield
(function starfield(){
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d", { alpha:true });
  let w,h,stars=[];
  function resize(){
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    const count = Math.min(700, Math.floor(w*h/3500));
    stars = new Array(count).fill(0).map(()=>({ x:Math.random()*w, y:Math.random()*h, z:Math.random()*1+0.2, s:Math.random()*1.5+0.3 }));
  }
  addEventListener("resize", resize); resize();
  function draw(){
    ctx.clearRect(0,0,w,h);
    for(const st of stars){
      st.x += st.z * 0.2; if(st.x > w+10) st.x = -10;
      const alpha = 0.5 + Math.sin((st.x+st.y)*0.02) * 0.4;
      ctx.globalAlpha = alpha; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, Math.PI*2);
      ctx.fillStyle = "white"; ctx.shadowBlur = 12 * st.z; ctx.shadowColor = "white"; ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){ draw = ()=>{}; } // noop if reduced motion
  requestAnimationFrame(draw);
})();

// Init
function init(){
  cardsEl = document.getElementById("cards");
  statsEl = document.getElementById("stats");
  searchEl = document.getElementById("search");
  sortEl = document.getElementById("sort");
  navEl = document.querySelector(".site-nav");
  dialogEl = document.getElementById("detailDialog");
  dialogTitleEl = document.getElementById("detailTitle");
  dialogBodyEl = document.getElementById("detailBody");
  langEl = document.getElementById("lang");

  window.addEventListener("keydown", (e)=>{
    if(e.key === "/" && !e.target.closest("input,textarea")){ e.preventDefault(); searchEl.focus(); }
  });
  searchEl.addEventListener("input", (e)=>{ searchQuery = e.target.value.toLowerCase().trim(); render(); });
  sortEl.addEventListener("change", (e)=>{ sortMode = e.target.value; render(); });
  if(langEl){ langEl.value = LANG; langEl.addEventListener("change", e=>{ LANG = e.target.value; localStorage.setItem("stellar.lang", LANG); applyLanguage(); }); }
  dialogEl.addEventListener("click", (e)=>{ if(e.target === dialogEl){ dialogEl.close(); } });

  applyLanguage();
  console.log("[Stellar v7] DATA length", DATA.length);
}

document.addEventListener("DOMContentLoaded", init);
