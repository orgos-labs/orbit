// Writes one page per product from products.js: node site/build.mjs
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APPS, FAMILIES, MOVED, SCHOOL } from "./apps.js";
import { PRODUCTS, SEPARATE } from "./products.js";

const here = dirname(fileURLToPath(import.meta.url)), SITE = "https://orbit.mawin.dev";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const two = (p) => (typeof p === "string" ? esc(p) : `<span lang="en">${esc(p[0])}</span><span lang="th">${esc(p[1])}</span>`);
const app = (id) => APPS.find((a) => a.id === id);
// What can be downloaded. Made with every release; a button appears only for what is in it.
const list = join(here, "downloads.json"), DOWNLOADS = existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : {};
const get = (d) => `<p class="get"><a class="btn" href="${esc(d.url)}">${two(["Download for Windows", "ดาวน์โหลดสำหรับ Windows"])}</a><small>${two([`Version ${d.version}, ${Math.round(d.size / 1e6)} MB. Windows 10 or newer.`, `รุ่น ${d.version} ขนาด ${Math.round(d.size / 1e6)} MB สำหรับ Windows 10 ขึ้นไป`])}</small></p><p class="now">${two(["Windows shows a warning first, because the installer has no code-signing certificate yet. Choose More info, then Run anyway.", "Windows จะแสดงคำเตือนก่อน เพราะตัวติดตั้งยังไม่มีใบรับรองผู้พัฒนา ให้เลือก More info แล้วเลือก Run anyway"])}</p>`;
const screen = (s) => {
  const card = (x) => `<li>${two(x)}</li>`;
  if (s.kind === "rows") return `<ul class="rows">${s.rows.map(([t, d, l, tone]) => `<li><span><b>${two(t)}</b><small>${two(d)}</small></span><i class="${tone}">${two(l)}</i></li>`).join("")}</ul>`;
  if (s.kind === "board") return `<div class="cols">${s.columns.map(([h, ...c]) => `<div><b>${two(h)}</b><ul>${c.map(card).join("")}</ul></div>`).join("")}</div>`;
  if (s.kind === "bars") return `<ul class="bars">${s.bars.map(([l, n]) => `<li><span>${two(l)}</span><b>${n}%</b><i style="width:${n}%"></i></li>`).join("")}</ul>`.replaceAll("%</b>", s.title[0] === "Sales by month" ? "</b>" : "%</b>");
  return `<div class="doc">${s.lines.map(([k, t]) => (k === "h" ? `<h3>${two(t)}</h3>` : k === "check" ? `<p class="check">${two(t)}</p>` : `<p>${two(t)}</p>`)).join("")}</div>`;
};
const html = (a) => {
  const p = PRODUCTS[a.id], title = `${a.name}: ${p.head[0].toLowerCase()}`, more = FAMILIES.find((f) => f.apps.includes(a)).apps.filter((x) => x !== a);
  return `<!doctype html>
<!-- Written by site/build.mjs. Change products.js instead. -->
<html lang="en" data-lang="en" data-title-en="${esc(a.name)}: ${esc(p.head[0])}" data-title-th="${esc(a.name)}: ${esc(p.head[1])}">
<head>
<meta charset="utf-8">
<title>${esc(a.name)}: ${esc(p.head[0])}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(p.intro[0])}">
<meta name="theme-color" content="${a.color}">
<link rel="canonical" href="${SITE}/${a.id}/">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(p.intro[0])}"><meta property="og:image" content="${SITE}/og.png"><meta property="og:url" content="${SITE}/${a.id}/">
<link rel="icon" href="../icons/${a.id}.svg" type="image/svg+xml">
<link rel="stylesheet" href="../style.css">
<script src="../lang.js"></script>
</head>
<body class="product" style="--app:${a.color}">
<a class="skip" href="#main">${two(["Skip to content", "ข้ามไปเนื้อหา"])}</a>
<div class="top">
  <header>
    <a class="brand" href="../"><img src="../icons/orbit.svg" alt="" width="44" height="44">Orbit</a>
    <nav><a href="#features">${two(["Features", "ความสามารถ"])}</a><a href="#with">${two(["With other apps", "ใช้ร่วมกับแอปอื่น"])}</a><a href="../#apps">${two(["All apps", "แอปทั้งหมด"])}</a></nav>
    <button id="lang" type="button"><span lang="en">ไทย</span><span lang="th">English</span></button>
  </header>
  <main id="main" class="hero">
    <div class="say">
      <p class="name"><img src="../icons/${a.id}.svg" alt="" width="64" height="64">${esc(a.name)}</p>
      <h1>${two(p.head)}</h1>
      <p>${two(p.intro)}</p>
      ${DOWNLOADS[a.id] ? get(DOWNLOADS[a.id]) : ""}
    </div>
    <figure><div class="shot"><h2>${two(p.screen.title)}</h2>${screen(p.screen)}</div><figcaption>${two(["An example with made-up data.", "ตัวอย่างจากข้อมูลสมมติ"])}</figcaption></figure>
  </main>
</div>
<section id="features" class="band"><h2>${two(["What it does", "ทำอะไรได้บ้าง"])}</h2><ul class="does">${p.features.map(([t, x, soon]) => `<li><h3>${two(t)}${soon ? ` <em>${two(["Planned", "อยู่ในแผน"])}</em>` : ""}</h3><p>${two(x)}</p></li>`).join("")}</ul></section>
<section id="with" class="band pale"><div class="split"><div><h2>${two(["Better with company", "ใช้ร่วมกันแล้วดียิ่งขึ้น"])}</h2><p class="lead">${two([`${a.name} works fully on its own. Add another app and it can do a little more.`, `${a.name} ใช้งานได้ครบในตัวเอง เมื่อเพิ่มแอปอื่นจะทำได้มากขึ้น`])}</p></div><ul class="mates">${p.with.map(([o, t]) => `<li><a href="../${o}/"><img src="../icons/${o}.svg" alt="" width="60" height="60"><span><b>${esc(app(o).name)}</b>${two(t)}</span></a></li>`).join("")}</ul></div></section>
<section class="band sun"><div class="split"><div><h2>${two([`Turn on ${a.name} in Orbit`, `เปิดใช้ ${a.name} ใน Orbit`])}</h2><p class="lead">${two(["Your organisation runs one Orbit on its own server. Add the app there, choose who may use it, and they open it in a browser.", "องค์กรมี Orbit เดียวบนเซิร์ฟเวอร์ของตัวเอง เพิ่มแอปนี้ แล้วเลือกว่าใครใช้ได้ ทุกคนเปิดผ่านเบราว์เซอร์"])}</p></div><ul class="more">${(more.length ? more : APPS.filter((x) => ["invoice", "workflow", "knowledge"].includes(x.id))).map((x) => `<li><a href="../${x.id}/"><img src="../icons/${x.id}.svg" alt="" width="44" height="44">${esc(x.name)}</a></li>`).join("")}<li><a class="all" href="../#apps">${two(["See all apps", "ดูแอปทั้งหมด"])}</a></li></ul></div></section>
<footer class="band"><img src="../icons/orbit.svg" alt="" width="64" height="64"><div><p>${two(["Orbit is a family of business apps for organisations in Thailand. Free to use, at home and at work.", "Orbit คือชุดแอปธุรกิจสำหรับองค์กรในประเทศไทย ใช้ฟรีทั้งที่บ้านและที่ทำงาน"])}</p></div><a class="btn" href="https://github.com/orgos-labs">${two(["Follow on GitHub", "ติดตามบน GitHub"])}</a></footer>
</body>
</html>
`;
};
/** SchoolOS stands alone: its own name at the top, no Orbit features, and no word about working together. */
// SchoolOS has its first release when its signed list is here. The short address only fetches SchoolOS's own installer.
const SCHOOL_OUT = existsSync(join(here, SCHOOL.id, "api/v1/feed")), SCHOOL_GET = `curl -fsSL ${SITE}/school/install.sh | sudo sh`, SCHOOL_SH = `#!/bin/sh
# Installs SchoolOS on a Linux server:  ${SCHOOL_GET}
# The installer itself is in SchoolOS's repository. Options go after "sh -s --", for example: sudo sh -s -- --dir /srv/school
set -eu
main() {
  f=$(mktemp); trap 'rm -f "$f"' EXIT
  curl -fsSL https://raw.githubusercontent.com/orgos-labs/schoolOS/main/deploy/get.sh -o "$f" || { echo "ERROR: The installer could not be downloaded. Check the internet connection and try again." >&2; exit 1; }
  sh "$f" "$@"
}
main "$@"
`;
const separate = (a) => { const p = SEPARATE[a.id]; return `<!doctype html>
<!-- Written by site/build.mjs. Change products.js instead. -->
<html lang="en" data-lang="en" data-title-en="${esc(a.name)}: ${esc(p.head[0])}" data-title-th="${esc(a.name)}: ${esc(p.head[1])}">
<head>
<meta charset="utf-8">
<title>${esc(a.name)}: ${esc(p.head[0])}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(p.intro[0])}">
<meta name="theme-color" content="${a.color}">
<link rel="canonical" href="${SITE}/${a.id}/">
<meta property="og:title" content="${esc(a.name)}"><meta property="og:description" content="${esc(p.intro[0])}"><meta property="og:url" content="${SITE}/${a.id}/">
<link rel="icon" href="../icons/${a.id}.svg" type="image/svg+xml">
<link rel="stylesheet" href="../style.css">
<script src="../lang.js"></script>
</head>
<body class="product" style="--app:${a.color}">
<a class="skip" href="#main">${two(["Skip to content", "ข้ามไปเนื้อหา"])}</a>
<div class="top">
  <header><a class="brand" href="./"><img src="../icons/${a.id}.svg" alt="" width="44" height="44">${esc(a.name)}</a><nav><a href="#features">${two(["Features", "ความสามารถ"])}</a></nav><button id="lang" type="button"><span lang="en">ไทย</span><span lang="th">English</span></button></header>
  <main id="main" class="hero"><div class="say"><h1>${two(p.head)}</h1><p>${two(p.intro)}</p>${SCHOOL_OUT ? `<p class="soon">${two(["Install it on your school's server:", "ติดตั้งบนเซิร์ฟเวอร์ของโรงเรียน:"])}</p><pre class="cmd" tabindex="0"><code>${esc(SCHOOL_GET)}</code></pre><p>${two(["You need a 64-bit Linux server with 2 GB of memory and 10 GB of free disk. Everything else is installed for you.", "ต้องมีเซิร์ฟเวอร์ Linux 64 บิต หน่วยความจำ 2 GB และพื้นที่ว่าง 10 GB ที่เหลือระบบติดตั้งให้"])}</p><p class="terms"><a href="https://github.com/orgos-labs/schoolOS/blob/main/LICENSE">${two(["Free for schools. Read the agreement", "ฟรีสำหรับโรงเรียน อ่านข้อตกลงการใช้งาน"])}</a></p>` : `<p class="now">${two(["The first version is not out yet. It will need a Linux server.", "รุ่นแรกยังไม่เปิดให้ดาวน์โหลด จะใช้กับเซิร์ฟเวอร์ Linux"])}</p>`}</div><figure><div class="shot"><h2>${two(p.screen.title)}</h2>${screen(p.screen)}</div><figcaption>${two(["An example with made-up data.", "ตัวอย่างจากข้อมูลสมมติ"])}</figcaption></figure></main>
</div>
<section id="features" class="band"><h2>${two(["What it does", "ทำอะไรได้บ้าง"])}</h2><ul class="does">${p.features.map(([t, x]) => `<li><h3>${two(t)}</h3><p>${two(x)}</p></li>`).join("")}</ul></section>
<footer class="band" style="background:#18404d"><img src="../icons/${a.id}.svg" alt="" width="64" height="64"><div><p>${two(["SchoolOS is a product of its own, made by orgos-labs.", "SchoolOS เป็นผลิตภัณฑ์แยกต่างหาก พัฒนาโดย orgos-labs"])}</p></div><a class="btn" href="../">${two(["See our other products", "ดูผลิตภัณฑ์อื่นของเรา"])}</a></footer>
</body>
</html>
`; };
// This folder also holds the signed list that schools look at (api/v1/feed), so it is never emptied.
{ const d = join(here, SCHOOL.id); mkdirSync(d, { recursive: true }); writeFileSync(join(d, "index.html"), separate(SCHOOL)); writeFileSync(join(d, "install.sh"), SCHOOL_SH); }
for (const a of APPS) { const d = join(here, a.id); rmSync(d, { recursive: true, force: true }); mkdirSync(d); writeFileSync(join(d, "index.html"), html(a)); }
// Addresses that were once public keep working on any host, without server settings.
for (const [id, to] of Object.entries(MOVED)) { const d = join(here, id); rmSync(d, { recursive: true, force: true }); mkdirSync(d); writeFileSync(join(d, "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/${to}"><meta http-equiv="refresh" content="0; url=../${to}"></head><body><p><a href="../${to}">This page has moved / หน้านี้ย้ายแล้ว</a></p></body></html>\n`); }
writeFileSync(join(here, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["", ...APPS.map((a) => `${a.id}/`), `${SCHOOL.id}/`].map((p) => `<url><loc>${SITE}/${p}</loc></url>`).join("")}</urlset>\n`);
writeFileSync(join(here, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
// How to get Orbit. It changes by itself with the first release, which puts catalog.json here.
const OUT = existsSync(join(here, "catalog.json")), INSTALL = `curl -fsSL ${SITE}/install.sh | sudo sh`, between = (f, text) => { const old = readFileSync(f, "utf8"), now = old.replace(/<!-- get -->[\s\S]*?<!-- \/get -->/, () => `<!-- get -->${text}<!-- /get -->`); if (now !== old) writeFileSync(f, now); };
between(join(here, "index.html"), OUT
  ? `<p class="soon">${two(["Install it on your server:", "ติดตั้งบนเซิร์ฟเวอร์ของคุณ:"])}</p><pre class="cmd" tabindex="0"><code>${esc(INSTALL)}</code></pre><p>${two(["You need a Linux server with Docker, 2 GB of memory and a domain name.", "ต้องมีเซิร์ฟเวอร์ Linux ที่มี Docker หน่วยความจำ 2 GB และชื่อโดเมน"])}</p><p class="terms"><a href="https://github.com/orgos-labs/orbit/blob/main/LICENSE">${two(["Read the user agreement", "อ่านข้อตกลงการใช้งาน"])}</a></p>`
  : `<p class="soon">${two(["The first version is not out yet.", "รุ่นแรกยังไม่เปิดให้ดาวน์โหลด"])} <a href="https://github.com/orgos-labs/orbit">${two(["Follow it on GitHub", "ติดตามได้ที่ GitHub"])}</a></p>`);
between(join(here, "../README.md"), OUT
  ? `\nYou need a Linux server with [Docker](https://docs.docker.com/engine/install/), 2 GB of memory and a domain name. Then run:\n\n\`\`\`sh\n${INSTALL}\n\`\`\`\n\nAt the end it shows a setup code. Open the server's address in a browser, enter the code and create the first account. A program for Windows, macOS and Linux comes later.\n\nOrbit downloads its apps from the [releases page](https://github.com/orgos-labs/orbit/releases) of this repository. The source code of the Debian packages in the server image is there too.\n`
  : `\nThere is no download yet. The first version will be for a Linux server with [Docker](https://docs.docker.com/engine/install/), 2 GB of memory and a domain name. A program for Windows, macOS and Linux comes later.\n\nEvery file will be on the [releases page](https://github.com/orgos-labs/orbit/releases) of this repository.\n`);
writeFileSync(join(here, "404.html"), readFileSync(join(here, "index.html"), "utf8").replace(/<main[\s\S]*<\/footer>/, `<main id="main" class="hero"><div class="say"><h1>${two(["This page is not here", "ไม่พบหน้านี้"])}</h1><p><a class="btn" href="/">${two(["Go to the start", "ไปหน้าแรก"])}</a></p></div></main></div>`).replace(/<script type="module".*?<\/script>/, "").replace(/<nav>[\s\S]*?<\/nav>/, "").replace(/(href|src)="(icons|style|lang)/g, '$1="/$2').replace(/<link rel="canonical".*?>\n/, "").replace("<head>", '<head>\n<meta name="robots" content="noindex">'));
console.log(`${APPS.length} product pages written`);
// The two large pictures on the organisation's GitHub page are served from here.
mkdirSync(join(here, "github"), { recursive: true });
for (const p of ["orbit.png", "approvals.png"]) copyFileSync(join(here, "../art", p), join(here, "github", p));
// Browsers keep scripts and styles for hours. An address that changes with the contents stops a new page from running an old script.
const mark = (f) => createHash("sha256").update(readFileSync(join(here, f), "utf8").replaceAll("\r", "")).digest("hex").slice(0, 8), stamp = (f, find) => { const at = join(here, f), old = readFileSync(at, "utf8"), now = old.replace(find, (_, before, name) => `${before}${name}?v=${mark(name)}"`); if (now !== old) writeFileSync(at, now); };
stamp("main.js", /(from "\.\/)(apps\.js)(?:\?v=\w+)?"/g);
for (const f of readdirSync(here, { recursive: true }).map(String).filter((x) => x.endsWith(".html"))) stamp(f, /((?:href|src)="(?:\.\.\/|\/)?)(style\.css|lang\.js|main\.js)(?:\?v=\w+)?"/g);
