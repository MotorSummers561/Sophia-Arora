/* =====================================================================
   EDIT THIS BLOCK FIRST. Everything on the sidebar, the menu and the
   home page comes from here, so you only change things in one place.
   A link with url: "" is hidden. Fill in the url to show it.
   ===================================================================== */
const SITE = {
  name: "Sophia Arora",
  title: "[Your title, e.g. Student / Analyst / Engineer]",
  affiliation: "[Your school or company]",
  location: "[Your city, State]",
  photo: "IMG_0566.jpg",
  cv: "Sophia_Arora_Resume_Public.pdf",
  tagline: "[One or two sentences about what you do and care about.]",
  quote: "[A favorite quote or personal motto.]",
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
  // Clocks on the home page. Find names at: en.wikipedia.org/wiki/List_of_tz_database_time_zones
  clocks: [
    { label: "Los Angeles, USA", tz: "America/Los_Angeles" },
    { label: "New York, USA",    tz: "America/New_York" },
    { label: "London, UK",       tz: "Europe/London" },
    { label: "Tokyo, Japan",     tz: "Asia/Tokyo" },
    { label: "Sydney, Australia", tz: "Australia/Sydney" }
  ]
};

const NAV = [
  ["home", "Homepage", "index.html"],
  ["about", "About", "about.html"],
  ["news", "News", "news.html"],
  ["publications", "Publications", "publications.html"],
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
    ${NAV.map(a).join("")}
    <a href="${esc(SITE.cv)}">CV</a>
    <div class="more">
      <button class="more-btn" type="button"${moreActive ? ' style="font-weight:700;color:var(--accent)"' : ""}>More ▾</button>
      <div class="menu">${MORE.map(a).join("")}</div>
    </div>
  </div>`;
}

function linkList() {
  const items = [];
  if (SITE.email) items.push(`<li>✉️ <a href="mailto:${esc(SITE.email)}">Email</a></li>`);
  SITE.links.filter(l => l.url).forEach(l =>
    items.push(`<li>${l.icon} <a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`));
  return items.join("");
}

function sideHTML() {
  return `<img class="avatar" src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">
    <div class="side-name">${esc(SITE.name)}</div>
    <p class="side-title">${esc(SITE.title)}<br>${esc(SITE.affiliation)}</p>
    <ul class="side-links">
      <li>📍 ${esc(SITE.location)}</li>
      ${linkList()}
    </ul>`;
}

function parts(tz) {
  const o = {};
  new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hour: "numeric", minute: "numeric", second: "numeric", hour12: false
  }).formatToParts(new Date()).forEach(p => (o[p.type] = p.value));
  return { h: (+o.hour) % 24, m: +o.minute, s: +o.second };
}

function analog(tz) {
  const { h, m, s } = parts(tz);
  const ha = ((h % 12) + m / 60) * 30, ma = (m + s / 60) * 6, sa = s * 6;
  let ticks = "";
  for (let i = 0; i < 12; i++) ticks += `<line y1="-42" y2="-46" transform="rotate(${i * 30})" class="tick"/>`;
  return `<svg viewBox="-50 -50 100 100" class="analog">
    <circle r="48" class="face"/>${ticks}
    <line y2="-26" transform="rotate(${ha})" class="hh"/>
    <line y2="-38" transform="rotate(${ma})" class="mh"/>
    <line y2="-42" transform="rotate(${sa})" class="sh"/>
    <circle r="2.5" class="pin"/></svg>`;
}

function renderHome(root) {
  const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const city = localTz.split("/").pop().replace(/_/g, " ");
  const contact = SITE.email
    ? `Let's connect · <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`
    : `Let's connect · <a href="${esc(SITE.links[0].url)}" target="_blank" rel="noopener">LinkedIn</a>`;
  root.innerHTML = `<section class="hero">
    <div class="where" id="where">${esc(city)}</div>
    <div class="bigclock" id="bigclock">--:--:--</div>
    <div class="bigdate" id="bigdate"></div>
    <div class="world" id="world"></div>
    <div class="card">
      <img class="avatar" src="${esc(SITE.photo)}" alt="Photo of ${esc(SITE.name)}">
      <h1>${esc(SITE.name)}</h1>
      <div class="role">${esc(SITE.title)} · ${esc(SITE.affiliation)}</div>
      <p class="bio">${esc(SITE.tagline)}</p>
      <p class="quote">${esc(SITE.quote)}</p>
      <div class="btns">
        <a class="btn solid" href="publications.html">Publications</a>
        <a class="btn solid" href="${esc(SITE.cv)}">CV</a>
        <a class="btn" href="about.html">About</a>
        <a class="btn" href="news.html">News</a>
        ${SITE.links.filter(l => l.url).slice(0, 2).map(l =>
          `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}
      </div>
      <div class="updated">Updated ${esc(SITE.updated)}</div>
    </div>
    <div class="connect">${contact}</div>
  </section>`;
}

function tick() {
  const now = new Date();
  const big = document.getElementById("bigclock");
  if (big) big.textContent = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" });
  const bd = document.getElementById("bigdate");
  if (bd) bd.textContent = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    + " · " + (new Intl.DateTimeFormat("en-US", { timeZoneName: "short" }).formatToParts(now).find(p => p.type === "timeZoneName") || {}).value;
  const w = document.getElementById("world");
  if (w) w.innerHTML = SITE.clocks.map(c => `<div class="wc"><div class="city">${esc(c.label)}</div>${analog(c.tz)}<div>${
    now.toLocaleTimeString("en-US", { timeZone: c.tz, hour: "numeric", minute: "2-digit" })}</div></div>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const nav = document.getElementById("nav");
  if (nav) nav.innerHTML = navHTML(page);
  const sb = document.getElementById("sidebar");
  if (sb) sb.innerHTML = sideHTML();
  const home = document.getElementById("home-root");
  if (home) { renderHome(home); tick(); setInterval(tick, 1000); }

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
