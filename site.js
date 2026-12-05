/* =====================================================================
   EDIT THIS BLOCK FIRST. Everything on the sidebar, the menu and the
   home page comes from here, so you only change things in one place.
   A link with url: "" is hidden. Fill in the url to show it.
   ===================================================================== */
const SITE = {
  name: "Sophia Arora",
  title: "GIS Coordinator",
  affiliation: "GIST Graduate",
  photo: "IMG_0566.jpg",
  cv: "Sophia_Arora_Resume_Public.pdf",
  tagline: "Supporting Community Development Through GIS.",
  quote: "If we could change ourselves, the tendencies in the world would also change. As a man changes his own nature, so does the attitude of the world change towards him.",
  quoteAuthor: "Mahatma Gandhi",
  quoteSourceName: "Integral Leadership Review (Transdisciplinary Leadership)",
  quoteSourceUrl: "https://transdisciplinaryleadership.org/16872-gandhi/",
  updated: "Dec 3, 2026",              // when you last changed the site (shown in the page footer)
  cvUpdated: "December 3, 2026",       // when you last updated your resume (shown next to the CV button and on the home page)
  email: "sophia.arora561@gmail.com",   // adds an Email button next to your links. Leave "" to hide it.
  links: [
    { label: "LinkedIn",       icon: "💼", url: "https://www.linkedin.com/in/sophia-arora-914024249" },
    { label: "GitHub",         icon: "💻", url: "" },   // https://github.com/yourname
    { label: "Instagram",      icon: "📷", url: "" },
    { label: "YouTube",        icon: "▶️", url: "" },
    { label: "Google Scholar", icon: "🎓", url: "" },
    { label: "ORCID",          icon: "🆔", url: "" },
    { label: "X / Twitter",    icon: "🐦", url: "" }
  ],
  // Home page backdrop. Leave empty to show the drawn landscapes.
  // To use your own photos, upload them and list them here, for example:
  //   photos: [ { file: "yosemite.jpg", caption: "Yosemite Valley" },
  //             { file: "coast.jpg",    caption: "Big Sur coastline" } ],
  photos: [],
  slideSeconds: 7
};


/* =====================================================================
   PRESENTATIONS. Each { ... } below is one card on the Presentations page.
   To add your slides: upload the PowerPoint or PDF to your repository, then put
   its exact file name in  link: "..."  (for example link: "LTS-Analysis.pdf").
   The "View presentation" button only appears when link is filled in.
   Change linkLabel to something else (for example "Download slides") if you like.
   To add another presentation, copy a whole { ... }, block and paste it below.
   ===================================================================== */
const PRESENTATIONS = [
  {
    title: "Level of Traffic Stress (LTS) Analysis of Active Transportation Feasibility for Students in CSISD",
    date: "January 2026 – May 2026",
    context: "GEOG 476: GIS Practicum · Texas A&M University",
    concept: "Assessed how safe it is for students to walk and bike to school by classifying roadway traffic stress, in order to identify neighborhoods that already support safe routes and highlight areas where transportation planning could improve.",
    did: "Road type, speed, and sidewalk presence were combined into an LTS score for every street in the Creek View and Forest Ridge Elementary attendance zones (outside the bus zone, within a two-mile buffer), and the model was applied to the road network in ArcGIS with Python. The resulting map shows which routes are comfortable for students and which are not. Lessons came from a client-driven project: scope has to be confirmed early, null entries and sidewalk classifications take careful cleaning, and the final map and database have to be handed over in a form the client can use.",
    skills: "Level of Traffic Stress analysis, network analysis, data standardization, GIS mapping, stakeholder engagement",
    link: "LTS-Analysis-CSISD.pptx", linkLabel: "View presentation (PowerPoint)"
  },

  {
    title: "Assessing School Districts in the Greater Austin Metropolitan Area",
    date: "August 2025 – December 2025",
    context: "GEOG 392: GIS Programming · Texas A&M University",
    concept: "Analyzed school district suitability across the Greater Austin area to find underserved regions and propose the best locations for future schools, supporting data-driven urban planning and educational accessibility.",
    did: "Population, income, poverty, crime, land cover, and school data were reprojected into one coordinate system, then analyzed with hotspot analysis, 1–2 mile buffers, a road-based network service area model, and weighted-overlay suitability mapping. Findings: the central urban corridor showed the highest suitability, supporting the hypothesis that denser, more developed areas suit schools best, but some central schools appear to be over-serving while outer areas have fewer houses served, pointing to a mismatch between school placement and population that future planning should address. Lessons: scripting in Python and ArcPy makes a multi-county analysis repeatable, and standardizing data first is what makes layers comparable.",
    skills: "Python, ArcPy, hotspot analysis, buffer analysis, network analysis, data cleaning, urban planning",
    link: "Austin-School-Districts.pdf", linkLabel: "View presentation (PDF)"
  },
  {
    title: "Different Types of Pollution Effects on Health Outcomes (Geodatabase Project)",
    date: "August 2025 – December 2025",
    context: "GEOG 391: Geodatabases · Presented at TxGIS Day · Texas A&M University",
    concept: "A team of five (Northgate Keepers) integrated 50+ environmental and public health datasets into two relational geodatabases, one for air pollution and one for noise, to study how pollution affects health across the contiguous United States. The project began as a look at Northgate construction noise and sleep, and grew into a national study.",
    did: "Data from the EPA, CDC, and Census was cleaned and standardized, counties were aggregated to states, and an urban/rural metric (65%+ urban) was built in SQL. Bivariate maps and two ArcGIS Online dashboards compared pollution against health outcomes. Findings: pollution clearly relates to health, but the pattern was not consistent, since some urban states looked healthier while some rural states had worse outcomes for their population. Lessons: agencies define and report pollution and health data differently, standardized definitions make comparison possible, and factors like healthcare access would strengthen the analysis. Sophia served as Team Leader.",
    skills: "Team leadership, geodatabase design, SQL, Microsoft Access, SQL Server Management, ArcGIS Online, bivariate mapping, dashboards, presenting",
    link: "Geodatabases-Pollution-Health.pdf", linkLabel: "View presentation (PDF)",
    presented: "TxGIS Day 2025 · Texas A&M University, College Station, Texas",
    extra: [{ label: "TxGIS Day session page", url: "https://txgisday.org/sessions/details/53efeeed-32bb-422a-a39c-b9a5406da68b" }]
  },
  {
    title: "Flooding Dilemma: Ruidoso, New Mexico",
    date: "August 2025 – December 2025",
    context: "URPN 361: Urban Issues · Texas A&M University",
    concept: "Examined the July 2025 flash floods in Ruidoso, New Mexico, where the Rio Ruidoso peaked above 20 feet during monsoon season and hundreds of homes were damaged.",
    did: "Severity traced back to wildfire burn scars, reduced soil absorption, steep slopes and narrow valleys, impermeable surfaces, and aging drainage. The impacts included displacement, infrastructure loss, and economic disruption, and exposed high-vulnerability zones through the fire-flood cycle. Responses were organized as immediate (FEMA aid, debris removal), short-term (burn scar clearing, drainage upgrades), and long-term (expanded drainage, limiting development in flood-prone areas, early warning). Takeaway: preparedness and planning save lives, and community spirit drives recovery.",
    skills: "Urban planning, hazard analysis, research, presenting",
    link: "NM-Flooding-Ruidoso.pdf", linkLabel: "View presentation (PDF)"
  },
  {
    title: "Haiti “Powerless” after its January 12, 2010 Earthquake",
    date: "January 2024 – May 2024",
    context: "GEOL 102: Principles of Geology Laboratory Project · Texas A&M University",
    concept: "Examined the geological, infrastructural, and humanitarian impacts of Haiti’s 2010 earthquake.",
    did: "The 7.0 quake struck along a strike-slip fault between the North American and Caribbean plates. Because Haiti had weak infrastructure, little electricity access, and a struggling education system, the damage cascaded into power outages, lost schooling for 1.5 million children, and long-term recovery setbacks. Recovery efforts included Myk Manon’s power restoration, temporary learning spaces, and earthquake-protective building methods such as rubber dampeners. Lesson: geology causes the earthquake, but infrastructure and preparedness decide how severe the disaster becomes.",
    skills: "Geology research, team collaboration, presenting",
    link: "Haiti-Earthquake-2010.pdf", linkLabel: "View presentation (PDF)"
  },
  {
    title: "Hangman",
    date: "January 2023 – May 2023",
    context: "ENGR 102: Engineering Lab I Computation · Texas A&M University",
    concept: "A word-guessing game that tests spelling, vocabulary, and critical thinking. It has Player vs Player and Player vs Computer modes with Easy and Hard difficulty, and players get 7 attempts: correct letters are revealed and each wrong guess adds to the hangman figure.",
    did: "Built in Python, the game turned programming basics (loops, conditions, and user input) into a working project, and showed how breaking a problem into small steps makes it manageable.",
    skills: "Python, programming, problem-solving",
    link: "", linkLabel: "", placeholder: "Presentation coming soon"
  },
  {
    title: "International Trade and Globalization",
    date: "August 2023 – December 2023",
    context: "IDIS 240: Introduction to Industrial Distribution · Texas A&M University",
    concept: "Explored the benefits and challenges of international trade and globalization, including the roles of foreign policy, currency exchange, tariffs, and inflation, and globalization’s effects on culture, technology, and innovation, as well as risks such as geopolitical instability.",
    did: "Trade was weighed on both sides: expanding markets and a growing economy against foreign policy tensions, managing multiple locations, currency swings, tariffs, and payroll and compliance across countries. Globalization brings access to new cultures, faster spread of technology, and lower prices, but costly overseas expansion. Proposed solutions were diversification and culturalization, pricing and payroll strategies, and diplomacy. Lesson: global growth works when strategy is adjusted to the specific issues of each market. Sophia served as the team's Marketing Manager.",
    skills: "Research, analysis, teamwork, presenting",
    link: "International-Trade-Globalization.pdf", linkLabel: "View presentation (PDF)"
  },
  {
    title: "Optimizing Trash Can Placement at Texas A&M",
    date: "January 2025 – May 2025",
    context: "GEOG 352: GNSS in the Geosciences Project · Texas A&M University",
    concept: "Optimized where trash cans are placed across Texas A&M’s main campus to improve waste management and promote a cleaner, more sustainable environment.",
    did: "A team survey with ArcGIS Field Maps recorded each trash can location and flagged overflow. A heat map showed strong coverage at the MSC, Rudder Tower, Koldus, and the Quad, but gaps at south Aggie Park, Spence Field, and around Kyle Field, where game-day crowds are largest. Recommendations: add bins in those areas, and start with a phased rollout of temporary bins. Lesson: field data collection requires coordinating a team so coverage is complete.",
    skills: "ArcGIS Field Maps, GNSS, spatial analysis, data collection",
    link: "Waste-Management-Trash-Cans.pdf", linkLabel: "View poster (PDF)"
  }
];

const NAV = [
  ["home", "Homepage", "index.html"],
  ["about", "About", "about.html"],
  ["education", "Education", "education.html"],
  ["experience", "Experience", "experience.html"],
  ["honors", "Leadership & Honors", "honors.html"],
  ["presentations", "Presentations", "presentations.html"],
  ["media", "Media", "media.html"]
];
/* ---------------------------- code below: no need to edit ---------------------------- */

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

document.documentElement.setAttribute("data-theme", "dark");  // dark mode only

function navHTML(page) {
  const a = ([key, label, href]) =>
    `<a href="${href}"${key === page ? ' class="active"' : ""}>${esc(label)}</a>`;
  return `<div class="nav-inner">
    <a class="brand" href="index.html">${esc(SITE.name)}</a>
    ${NAV.map(a).join("")}
    <a href="${esc(SITE.cv)}">CV</a>
  </div>`;
}

const ORDER = NAV.map(x => x[0]);

/* Big banner at the top of every inner page: a landscape (different on each page),
   with your large photo overlapping it, plus your name and link chips. */
function bannerHTML(page) {
  const i = Math.max(0, ORDER.indexOf(page));
  const art = (Array.isArray(SITE.photos) && SITE.photos.length)
    ? `<img src="${esc(SITE.photos[i % SITE.photos.length].file)}" alt="">`
    : SCENES[i % SCENES.length].svg();
  const chips = SITE.links.filter(l => l.url).map(l =>
      `<a class="chip" href="${esc(l.url)}" target="_blank" rel="noopener">${l.icon} ${esc(l.label)}</a>`)
    .concat(SITE.email ? [`<a class="chip" href="mailto:${esc(SITE.email)}">✉️ Email</a>`] : [])
    .concat([`<a class="chip" href="${esc(SITE.cv)}">📄 CV <small>· updated ${esc(SITE.cvUpdated)}</small></a>`]).join("");
  return `<div class="banner-art">${art}</div>
    <div class="banner-info">
      <img class="avatar-lg" src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">
      <div class="who">
        <h1>${esc(SITE.name)}</h1>
        <p class="who-title">${esc(SITE.title)} · ${esc(SITE.affiliation)}</p>
        <div class="chips">${chips}</div>
      </div>
    </div>`;
}

/* ------------------------- drawn landscapes for the home page ------------------------- */

function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const svgWrap = inner => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const sky = (id, a, b) => `<defs>${grad(id, a, b)}</defs><rect width="1600" height="900" fill="url(#${id})"/>`;
const sun = (x, y, r, c, o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o || 0.9}"/>`;

function hills(seed, base, amp, step, fill) {
  const r = rnd(seed), pts = [];
  for (let x = -step; x <= 1600 + step; x += step) pts.push([x, base + (r() - 0.5) * 2 * amp]);
  let d = `M${pts[0][0]} 900 L${pts[0][0]} ${pts[0][1].toFixed(0)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q${pts[i][0]} ${pts[i][1].toFixed(0)} ${mx} ${my.toFixed(0)}`;
  }
  d += ` L${pts[pts.length - 1][0]} 900 Z`;
  return `<path d="${d}" fill="${fill}"/>`;
}

function pine(x, y, s, fill) {
  return `<path d="M${x} ${y - 4 * s} L${x + 1.1 * s} ${y - 1.5 * s} L${x + 0.5 * s} ${y - 1.5 * s} L${x + 1.4 * s} ${y + 0.2 * s} L${x + 0.6 * s} ${y + 0.2 * s} L${x + 1.6 * s} ${y + 1.8 * s} L${x - 1.6 * s} ${y + 1.8 * s} L${x - 0.6 * s} ${y + 0.2 * s} L${x - 1.4 * s} ${y + 0.2 * s} L${x - 0.5 * s} ${y - 1.5 * s} L${x - 1.1 * s} ${y - 1.5 * s} Z" fill="${fill}"/>`;
}
function pines(seed, count, yMin, yMax, fill, scale) {
  const r = rnd(seed); let o = "";
  for (let i = 0; i < count; i++) o += pine(Math.round(r() * 1700 - 50), Math.round(yMin + r() * (yMax - yMin)), scale * (0.75 + r() * 0.5), fill);
  return o;
}

function peak(x, top, w, fill, snow) {
  const h = 900 - top;
  let o = `<path d="M${x - w} 900 L${x} ${top} L${x + w} 900 Z" fill="${fill}"/>`;
  if (snow) o += `<path d="M${x} ${top} L${x + w * 0.3} ${top + h * 0.3} L${x + w * 0.14} ${top + h * 0.25} L${x} ${top + h * 0.36} L${x - w * 0.15} ${top + h * 0.25} L${x - w * 0.3} ${top + h * 0.3} Z" fill="${snow}"/>`;
  return o;
}

function mesa(x, y, w, fill) {
  return `<path d="M${x} 900 L${x} ${y + 70} L${x + w * 0.06} ${y + 70} L${x + w * 0.06} ${y} L${x + w * 0.94} ${y} L${x + w * 0.94} ${y + 70} L${x + w} ${y + 70} L${x + w} 900 Z" fill="${fill}"/>`;
}

function waves(y, color, op) {
  let d = `M-100 ${y} Q-50 ${y - 14} 0 ${y}`;
  for (let x = 100; x <= 1700; x += 100) d += ` T${x} ${y}`;
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" opacity="${op}"/>`;
}

function stars(seed, n) {
  const r = rnd(seed); let o = "";
  for (let i = 0; i < n; i++) o += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * 420).toFixed(0)}" r="${(0.6 + r() * 1.6).toFixed(1)}" fill="#f4ecd8" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
  return o;
}

const SCENES = [
  { name: "Pine forest at dawn", svg: () => svgWrap(
    sky("g1", "#f3e2bd", "#e3a977") + sun(1150, 330, 90, "#fff3d6", 0.85) +
    hills(11, 520, 50, 160, "#9aa57a") + hills(12, 600, 45, 140, "#6f8559") +
    pines(21, 60, 560, 640, "#4d6a43", 22) + hills(13, 720, 30, 200, "#3b5538") +
    pines(22, 46, 700, 800, "#2d4730", 40) + pines(23, 24, 830, 900, "#1c3022", 72) +
    `<rect y="870" width="1600" height="30" fill="#1c3022"/>`) },
  { name: "Alpine peaks", svg: () => svgWrap(
    sky("g2", "#bcd0d4", "#f2d9b0") + sun(430, 300, 70, "#fff3d6", 0.8) +
    peak(250, 330, 360, "#8a9ca8", "#f4f1ea") + peak(760, 220, 430, "#6d8394", "#f8f5ee") + peak(1280, 300, 400, "#7b8f9d", "#f4f1ea") +
    peak(1520, 420, 260, "#5d7384", "#efece4") + hills(31, 760, 40, 180, "#4d6a43") +
    pines(32, 40, 760, 840, "#2d4730", 34) + pines(33, 20, 850, 900, "#1c3022", 64)) },
  { name: "Desert mesas at sunset", svg: () => svgWrap(
    sky("g3", "#f6cf94", "#e8a066") + sun(800, 520, 120, "#fff0c4", 0.9) +
    mesa(60, 470, 340, "#c9774a") + mesa(1050, 430, 420, "#c9774a") + mesa(520, 560, 260, "#b5603a") +
    mesa(-60, 600, 420, "#a95430") + mesa(1180, 610, 520, "#a95430") +
    hills(41, 790, 22, 200, "#d4975f") + hills(42, 850, 14, 160, "#8a4a2b")) },
  { name: "Rocky coastline", svg: () => svgWrap(
    sky("g4", "#cfe3e1", "#f4e8d0") + sun(1100, 300, 70, "#fff3d6", 0.85) +
    `<defs>${grad("g4s", "#3b7d86", "#1d4a55")}</defs><rect y="560" width="1600" height="340" fill="url(#g4s)"/>` +
    `<rect x="1060" y="570" width="80" height="6" rx="3" fill="#fff3d6" opacity=".5"/><rect x="1040" y="600" width="120" height="5" rx="2" fill="#fff3d6" opacity=".35"/>` +
    waves(620, "#d9ece8", 0.5) + waves(700, "#d9ece8", 0.4) + waves(790, "#d9ece8", 0.3) +
    `<path d="M0 900 L0 420 C150 400 300 470 420 560 C520 640 560 760 640 900 Z" fill="#5a4632"/>` +
    `<path d="M0 420 C150 400 300 470 420 560 L380 566 C280 505 150 458 0 462 Z" fill="#4f6b3a"/>` +
    pine(90, 440, 24, "#2d4730") + pine(170, 450, 30, "#2d4730") + pine(260, 478, 22, "#2d4730")) },
  { name: "River valley", svg: () => svgWrap(
    sky("g5", "#dfe6cf", "#f3e3bf") + sun(1300, 260, 60, "#fff6dc", 0.9) +
    hills(51, 470, 40, 170, "#a7b58a") + hills(52, 560, 40, 150, "#7f9566") +
    `<path d="M-50 720 C300 600 520 820 820 690 S1300 590 1700 700" fill="none" stroke="#8fb3b5" stroke-width="46" stroke-linecap="round"/>` +
    `<path d="M-50 720 C300 600 520 820 820 690 S1300 590 1700 700" fill="none" stroke="#c7dedd" stroke-width="10" stroke-linecap="round" opacity=".6"/>` +
    hills(53, 840, 24, 200, "#4d6a43") + pines(54, 30, 835, 900, "#2d4730", 44)) },
  { name: "Forest lake at night", svg: () => svgWrap(
    sky("g6", "#0f1a17", "#27392f") + stars(61, 90) + sun(1200, 200, 46, "#f3ecd2", 0.95) +
    `<circle cx="1200" cy="200" r="80" fill="#f3ecd2" opacity=".07"/>` +
    hills(62, 590, 40, 170, "#1a2a22") + pines(63, 70, 600, 650, "#0f1a15", 26) +
    `<defs>${grad("g6l", "#1d2f2b", "#0b1411")}</defs><rect y="650" width="1600" height="250" fill="url(#g6l)"/>` +
    `<ellipse cx="1200" cy="700" rx="46" ry="6" fill="#f3ecd2" opacity=".5"/><ellipse cx="1200" cy="730" rx="70" ry="4" fill="#f3ecd2" opacity=".25"/>` +
    pines(64, 8, 660, 700, "#0b1411", 60)) }
];

function renderHome(root) {
  const usePhotos = Array.isArray(SITE.photos) && SITE.photos.length > 0;
  const slides = usePhotos
    ? SITE.photos.map(p => ({ name: p.caption || "", html: `<img src="${esc(p.file)}" alt="${esc(p.caption || "")}">` }))
    : SCENES.map(s => ({ name: s.name, html: s.svg() }));

  const contact = SITE.email
    ? `Let's connect · <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`
    : `Let's connect · <a href="${esc(SITE.links[0].url)}" target="_blank" rel="noopener">LinkedIn</a>`;

  root.innerHTML = `<div class="bg">${slides.map((s, i) => `<div class="slide${i === 0 ? " on" : ""}">${s.html}</div>`).join("")}<div class="shade"></div></div>
    <section class="hero">
      <div class="card">
        <img class="avatar-lg" src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">
        <h1>${esc(SITE.name)}</h1>
        <div class="role">${esc(SITE.title)} · ${esc(SITE.affiliation)}</div>
        <p class="bio">${esc(SITE.tagline)}</p>
        <p class="quote">“${esc(SITE.quote)}”<br><span class="by">— ${esc(SITE.quoteAuthor)}</span></p>
        <div class="btns">
          <a class="btn solid" href="experience.html">Experience</a>
          <a class="btn solid" href="${esc(SITE.cv)}">CV</a>
          <a class="btn" href="about.html">About</a>
          ${SITE.links.filter(l => l.url).slice(0, 2).map(l =>
            `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
          ${SITE.email ? `<a class="btn" href="mailto:${esc(SITE.email)}">✉️ Email</a>` : ""}
        </div>
        <div class="updated">Resume updated ${esc(SITE.cvUpdated)}</div>
      </div>
      <div class="connect">${contact}</div>
    </section>
    <div class="caption" id="cap">${esc(slides[0].name)}</div>
    <div class="dots">${slides.map((s, i) => `<button type="button" class="dot${i === 0 ? " on" : ""}" aria-label="Show ${esc(s.name || "image " + (i + 1))}"></button>`).join("")}</div>`;

  const els = root.querySelectorAll(".slide"), dots = root.querySelectorAll(".dot"), cap = root.querySelector("#cap");
  let cur = 0, timer = null;
  function show(i) {
    els[cur].classList.remove("on"); dots[cur].classList.remove("on");
    cur = (i + els.length) % els.length;
    els[cur].classList.add("on"); dots[cur].classList.add("on");
    cap.textContent = slides[cur].name;
  }
  function start() {
    if (timer || els.length < 2) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => show(cur + 1), (SITE.slideSeconds || 7) * 1000);
  }
  dots.forEach((d, i) => d.addEventListener("click", () => { show(i); clearInterval(timer); timer = null; start(); }));
  start();
}


function renderPresentations(root) {
  root.innerHTML = PRESENTATIONS.map(p => `<article class="pcard">
    ${p.date ? `<div class="p-date">${esc(p.date)}</div>` : ""}
    <h3>${esc(p.title)}</h3>
    <div class="p-ctx">${esc(p.context)}</div>
    <p class="p-row"><b>Overall concept:</b> ${esc(p.concept)}</p>
    <p class="p-row"><b>What was done &amp; learned:</b> ${esc(p.did)}</p>
    ${p.presented ? `<p class="p-row p-presented"><b>🎤 Presented at:</b> ${esc(p.presented)}</p>` : ""}
    ${p.skills ? `<div class="tl-skills"><strong>Skills:</strong> ${esc(p.skills)}</div>` : ""}
    <div class="p-actions">${p.link ? `<a class="pbtn" href="${esc(p.link)}" target="_blank" rel="noopener">📄 ${esc(p.linkLabel || "View presentation")}</a>` : (p.placeholder ? `<span class="pbtn soon">⏳ ${esc(p.placeholder)}</span>` : "")}${(p.extra || []).map(e => `<a class="pbtn alt" href="${esc(e.url)}" target="_blank" rel="noopener">🔗 ${esc(e.label)}</a>`).join("")}</div>
  </article>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const nav = document.getElementById("nav");
  if (nav) nav.innerHTML = navHTML(page);
  const bn = document.getElementById("banner");
  if (bn) bn.innerHTML = bannerHTML(page);
  const mq = document.getElementById("my-quote");
  if (mq) mq.textContent = "“" + SITE.quote + "” — " + SITE.quoteAuthor;
  const qs = document.getElementById("quote-source");
  if (qs) qs.innerHTML = `📖 Where I found this: <a href="${esc(SITE.quoteSourceUrl)}" target="_blank" rel="noopener">${esc(SITE.quoteSourceName)}</a>`;
  const ft = document.getElementById("footer");
  if (ft) ft.innerHTML = `© ${new Date().getFullYear()} ${esc(SITE.name)} · Updated ${esc(SITE.updated)}`;
  const pl = document.getElementById("presentation-list");
  if (pl) renderPresentations(pl);
  const home = document.getElementById("home-root");
  if (home) renderHome(home);
});
