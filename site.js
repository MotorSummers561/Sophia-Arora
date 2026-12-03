/* =====================================================================
   EDIT THIS BLOCK FIRST. Everything on the sidebar, the menu and the
   home page comes from here, so you only change things in one place.
   A link with url: "" is hidden. Fill in the url to show it.
   ===================================================================== */
const SITE = {
  name: "Sophia Arora",
  title: "GIS Coordinator",
  affiliation: "GIST Graduate",
  location: "[Your city, State]",
  photo: "IMG_0566.jpg",
  cv: "Sophia_Arora_Resume_Public.pdf",
  tagline: "Supporting Community Development Through GIS.",
  quote: "If we could change ourselves, the tendencies in the world would also change. As a man changes his own nature, so does the attitude of the world change towards him.",
  quoteAuthor: "Mahatma Gandhi",
  quoteSourceName: "Integral Leadership Review (Transdisciplinary Leadership)",
  quoteSourceUrl: "https://transdisciplinaryleadership.org/16872-gandhi/",
  updated: "Dec 1, 2026",
  email: "",                                   // e.g. "you@example.com"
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

const NAV = [
  ["home", "Homepage", "index.html"],
  ["about", "About", "about.html"],
  ["news", "News", "news.html"],
  ["education", "Education", "education.html"],
  ["experience", "Experience", "experience.html"],
  ["honors", "Honors", "honors.html"],
  ["presentation", "Presentation", "presentation.html"],
  ["service", "Service", "service.html"],
  ["industry", "Industry", "industry.html"]
];
const MORE = [
  ["media", "Media", "media.html"],
  ["blog", "Blog", "blog.html"],
  ["videos", "Videos", "videos.html"],
  ["gallery", "Gallery", "gallery.html"],
  ["misc", "Misc.", "misc.html"]
];

/* ---------------------------- code below: no need to edit ---------------------------- */

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  try { localStorage.setItem("theme", t); } catch (e) {}
}
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  document.documentElement.setAttribute("data-theme", saved || "dark");
})();

function navHTML(page) {
  const a = ([key, label, href]) =>
    `<a href="${href}"${key === page ? ' class="active"' : ""}>${esc(label)}</a>`;
  const moreActive = MORE.some(m => m[0] === page);
  return `<div class="nav-inner">
    <a class="brand" href="index.html">${esc(SITE.name)}</a>
    ${NAV.map(a).join("")}
    <a href="${esc(SITE.cv)}">CV</a>
    <div class="more">
      <button class="more-btn" type="button"${moreActive ? ' style="font-weight:700;color:var(--accent)"' : ""}>More ▾</button>
      <div class="menu">${MORE.map(a).join("")}</div>
    </div>
  </div>`;
}

const ORDER = NAV.concat(MORE).map(x => x[0]);

/* Big banner at the top of every inner page: a landscape (different on each page),
   with your large photo overlapping it, plus your name and link chips. */
function bannerHTML(page) {
  const i = Math.max(0, ORDER.indexOf(page));
  const art = (Array.isArray(SITE.photos) && SITE.photos.length)
    ? `<img src="${esc(SITE.photos[i % SITE.photos.length].file)}" alt="">`
    : SCENES[i % SCENES.length].svg();
  const chips = (SITE.email ? [`<a class="chip" href="mailto:${esc(SITE.email)}">✉️ Email</a>`] : [])
    .concat(SITE.links.filter(l => l.url).map(l =>
      `<a class="chip" href="${esc(l.url)}" target="_blank" rel="noopener">${l.icon} ${esc(l.label)}</a>`))
    .concat([`<a class="chip" href="${esc(SITE.cv)}">📄 CV</a>`]).join("");
  return `<div class="banner-art">${art}</div>
    <div class="banner-info">
      <img class="avatar-lg" src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">
      <div class="who">
        <h1>${esc(SITE.name)}</h1>
        <p class="who-title">${esc(SITE.title)} · ${esc(SITE.affiliation)}</p>
        <p class="who-loc">📍 ${esc(SITE.location)}</p>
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
          <a class="btn" href="news.html">News</a>
          ${SITE.links.filter(l => l.url).slice(0, 2).map(l =>
            `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
        </div>
        <div class="updated">Updated ${esc(SITE.updated)}</div>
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
  const home = document.getElementById("home-root");
  if (home) renderHome(home);

  const btn = document.createElement("button");
  btn.className = "theme-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Toggle light and dark mode");
  btn.textContent = "🌓";
  btn.onclick = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  document.body.appendChild(btn);

  const more = document.querySelector(".more");
  if (more) {
    more.querySelector(".more-btn").onclick = e => { e.stopPropagation(); more.classList.toggle("open"); };
    document.addEventListener("click", () => more.classList.remove("open"));
  }
});
