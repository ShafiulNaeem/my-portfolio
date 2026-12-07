// Generates an ATS-friendly CV PDF from data/portfolio.json.
// Single column, black text only, no colors/backgrounds/icons/photos, real selectable text.
// Usage: npm run cv   →  public/assets/Shafiul-Naeem-Rifat-CV.pdf
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(path.join(root, "data/portfolio.json"), "utf8"));
const { site, profile, skills, experience, projects, openSource, education, languages } = data;

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const bare = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const social = (icon) => profile.socials.find((s) => s.icon === icon);
const link = (url, text = bare(url)) => `<a href="${esc(url)}">${esc(text)}</a>`;

// Projects marked "inCv": true in the JSON (falls back to the first 6)
let cvProjects = projects.filter((p) => p.inCv);
if (!cvProjects.length) cvProjects = projects.slice(0, 6);

// Contact list with simple black line icons (SVG: no extra text for ATS parsers)
const icons = {
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  linkedin:
    '<rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>',
  github:
    '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  location: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
};
const ico = (n) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]}</svg>`;
const contacts = [
  profile.phone && ["phone", esc(profile.phone)],
  ["mail", link(`mailto:${profile.email}`, profile.email)],
  social("linkedin") && ["linkedin", link(social("linkedin").url)],
  social("github") && ["github", link(social("github").url)],
  ["globe", link(site.url)],
  ["location", esc(profile.location)],
].filter(Boolean);

const summary = `${profile.title} with ${profile.yearsOfExperience} years of experience designing and building scalable web applications, REST APIs and microservices. ${profile.about
  .slice(0, 2)
  .join(" ")
  .replace(/^I'm a highly motivated software engineer specializing in /, "Specialized in ")}`;

// Keep each heading on the same page as its first entry (no orphan headings)
// Profile photo in the header (set "photo" in the JSON; remove it to get a photo-free CV)
const photoFile = profile.photo && path.join(root, "public", profile.photo);
const photoUrl = photoFile && existsSync(photoFile) ? pathToFileURL(photoFile).href : "";

const section = (title, items) => {
  const list = Array.isArray(items) ? items : [items];
  return `<section><div class="keep"><h2>${title}</h2>${list[0] ?? ""}</div>${list.slice(1).join("")}</section>`;
};

// Top keywords shown under the title (boosts ATS keyword match, reads like a tagline)
const keyStack = ["Laravel", "NestJS", "Node.js", "Express.js", "React.js", "Next.js", "MySQL", "PostgreSQL", "MongoDB", "AWS"];

const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(profile.name)} - ${esc(profile.title)} - CV</title>
<meta name="author" content="${esc(profile.name)}">
<style>
  @page { size: A4; margin: 14mm 15mm 13mm; }
  @page :first { margin-top: 12mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-variant-ligatures: none;
         font-family: "Avenir Next", Arial, Helvetica, sans-serif; font-size: 9.6pt; line-height: 1.45; color: #000; background: #fff; }
  a { color: #000; text-decoration: none; }
  b, strong { font-weight: 600; }

  /* Header */
  header { display: flex; align-items: center; gap: 16px; padding-bottom: 12px; border-bottom: 2px solid #000; }
  .photo { width: 90px; height: 90px; border-radius: 50%; object-fit: cover; flex: none; border: 1.5px solid #000; padding: 3px; }
  .head { flex: 1; min-width: 0; }
  h1 { font-size: 22pt; font-weight: 700; letter-spacing: 0; line-height: 1.05; white-space: nowrap; }
  .title { font-size: 9.2pt; font-weight: 600; letter-spacing: 0; text-transform: uppercase; margin-top: 5px; white-space: nowrap; }
  .stack { font-size: 8.2pt; margin-top: 7px; line-height: 1.55; }
  .stack span { white-space: nowrap; }
  .contacts { list-style: none; font-size: 8.4pt; flex: none; border-left: 1px solid #000; padding-left: 12px; }
  .contacts li { display: flex; align-items: center; gap: 7px; margin-bottom: 3.2px; }
  .contacts li:last-child { margin-bottom: 0; }
  .contacts svg { width: 10.5px; height: 10.5px; flex: none; }

  /* Sections */
  section { margin-top: 13px; }
  h2 { display: flex; align-items: center; gap: 10px; font-size: 9.6pt; font-weight: 800;
       letter-spacing: 0; text-transform: uppercase; margin-bottom: 7px; }
  h2::before { content: ""; width: 14px; height: 3px; background: #000; flex: none; }
  h2::after { content: ""; flex: 1; height: 0; border-top: 0.75px solid #000; }
  .keep { break-inside: avoid; }
  .item { break-inside: avoid; margin-bottom: 9px; }
  .summary { text-align: left; }

  /* Experience timeline */
  .tl { position: relative; padding-left: 14px; }
  .tl::before { content: ""; position: absolute; left: 3px; top: 5px; bottom: 4px; border-left: 1px solid #000; }
  .tl .item { position: relative; }
  .tl .item::before { content: ""; position: absolute; left: -14px; top: 4px; width: 7px; height: 7px; border-radius: 50%; background: #000; }
  .role { font-size: 10.4pt; font-weight: 700; }
  .meta { font-size: 9pt; margin-top: 1px; }
  .meta .co { font-weight: 600; }
  ul.pts { margin: 4px 0 0 15px; }
  ul.pts li { margin-bottom: 2px; padding-left: 2px; }

  /* Skills */
  .skill { display: flex; gap: 10px; margin-bottom: 3.5px; }
  .skill b { flex: none; width: 41mm; }
  .skill span { flex: 1; }

  /* Projects / open source */
  .ptitle { font-size: 10pt; font-weight: 700; }
  .ptitle a { font-weight: 400; font-size: 9pt; }
  .tech { font-size: 8.6pt; margin-top: 2px; }
  .tech b { font-weight: 600; }

  .edu .role { font-size: 10pt; }
  .inline { display: flex; gap: 6px; flex-wrap: wrap; }
</style></head>
<body>
<header>
  ${photoUrl ? `<img class="photo" src="${photoUrl}" alt="${esc(profile.name)}">` : ""}
  <div class="head">
    <h1>${esc(profile.name)}</h1>
    <div class="title">${esc(profile.title)} &nbsp;·&nbsp; ${esc(profile.yearsOfExperience)} Years</div>
    <div class="stack">${keyStack.map((k, i) => `<span>${esc(k)}${i < keyStack.length - 1 ? " &nbsp;·" : ""}</span>`).join(" ")}</div>
  </div>
  <ul class="contacts">${contacts.map(([i, t]) => `<li>${ico(i)}<span>${t}</span></li>`).join("")}</ul>
</header>

${section("Professional Summary", `<p class="summary">${esc(summary)}</p>`)}

<section><div class="keep"><h2>Professional Experience</h2></div><div class="tl">
${experience
  .map(
    (j) => `<div class="item">
    <div class="role">${esc(j.role)}</div>
    <div class="meta"><span class="co">${esc(j.company)}</span> &nbsp;|&nbsp; ${esc(j.start)} - ${esc(j.end)}</div>
    <ul class="pts">${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  </div>`
  )
  .join("")}
</div></section>

${section(
  "Education",
  education.map(
    (e) => `<div class="item edu">
    <div class="role">${esc(e.degree)}</div>
    <div class="meta"><span class="co">${esc(e.institution)}</span> &nbsp;|&nbsp; ${esc(e.year)}</div>
  </div>`
  )
)}

${section(
  "Technical Skills",
  `<div>${skills.map((g) => `<div class="skill"><b>${esc(g.category)}:</b><span>${g.items.map(esc).join(", ")}</span></div>`).join("")}</div>`
)}

${section(
  "Key Projects",
  cvProjects.map(
    (p) => `<div class="item">
    <div class="ptitle">${esc(p.title)} &nbsp;|&nbsp; ${link(p.url)}</div>
    <div>${esc(p.description)}</div>
    <div class="tech"><b>Tech:</b> ${p.tech.map(esc).join(", ")}</div>
  </div>`
  )
)}

${section(
  "Open Source",
  openSource.map(
    (o) => `<div class="item">
    <div class="ptitle">${esc(o.title)} &nbsp;|&nbsp; ${link(o.url)}</div>
    <div>${esc(o.description)}</div>
  </div>`
  )
)}

${section("Languages", `<p>${languages.map(esc).join(", ")}</p>`)}
</body></html>`;

const outDir = path.join(root, ".cv-build");
mkdirSync(outDir, { recursive: true });
const htmlPath = path.join(outDir, "cv.html");
writeFileSync(htmlPath, html);

const pdfPath = path.join(root, "public", profile.resume || "/assets/CV.pdf");
const chrome = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
]
  .filter(Boolean)
  .find((p) => existsSync(p));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH, or open .cv-build/cv.html and print it to PDF.");
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--virtual-time-budget=6000",
    "--allow-file-access-from-files",
    `--user-data-dir=${path.join(outDir, "chrome")}`,
    `--print-to-pdf=${pdfPath}`,
    pathToFileURL(htmlPath).href,
  ],
  { stdio: "ignore" }
);
console.log("CV written to", path.relative(root, pdfPath));
