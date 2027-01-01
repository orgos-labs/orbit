// School Orbit has a page of its own, in the look of its admin panel: white, thin lines, small corners, and a list with a search beside the contents. The words are in school.js, the look in school.css.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { DAYS, HEAD, INTRO, NEEDS } from "./school.js";

export function schoolPage({ here, SITE, esc, two, out, get }) {
  const total = DAYS.reduce((n, d) => n + d.features.length, 0), manual = existsSync(join(here, "school/manual.pdf"));
  const shot = ([name, text, phone]) => `<figure class="${phone ? "phone" : "wide"}"><img src="img/${name}.webp" alt="${esc(text[1])}" ${phone ? 'width="780" height="1560"' : 'width="1860" height="1170"'} loading="lazy"><figcaption>${two(text)}</figcaption></figure>`;
  const install = out
    ? `<p>${two(["Install it on the school's server with one command:", "ติดตั้งบนเซิร์ฟเวอร์ของโรงเรียนด้วยคำสั่งเดียว:"])}</p><div class="command"><pre tabindex="0"><code>${esc(get)}</code></pre><button id="copy" class="btn" type="button" hidden>${two(["Copy", "คัดลอก"])}</button></div><p class="small"><a href="https://github.com/orgos-labs/schoolOrbit#agreement">${two(["Free for schools. Read the agreement", "ฟรีสำหรับโรงเรียน อ่านข้อตกลงการใช้งาน"])}</a></p>`
    : `<p class="status">${two(["The first version is not out yet. It will be free for schools.", "รุ่นแรกยังไม่เปิดให้ดาวน์โหลด โรงเรียนจะใช้ได้ฟรี"])}</p>`;
  return `<!doctype html>
<!-- Written by site/build.mjs. Change school.js or school-page.mjs instead. -->
<html lang="en" data-lang="en" data-title-en="School Orbit: ${esc(HEAD[0])}" data-title-th="School Orbit: ${esc(HEAD[1])}">
<head>
<meta charset="utf-8">
<title>School Orbit: ${esc(HEAD[0])}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(INTRO[0])}">
<meta name="theme-color" content="#ffffff">
<link rel="canonical" href="${SITE}/school/">
<meta property="og:title" content="School Orbit"><meta property="og:description" content="${esc(INTRO[0])}"><meta property="og:url" content="${SITE}/school/"><meta property="og:image" content="${SITE}/school/img/front.webp">
<link rel="icon" href="../icons/school.svg" type="image/svg+xml">
<link rel="stylesheet" href="../school.css">
<script src="../lang.js"></script>
</head>
<body>
<a class="skip" href="#main">${two(["Skip to content", "ข้ามไปเนื้อหา"])}</a>
<header><div class="bar"><a class="brand" href="./"><img src="../icons/school.svg" alt="" width="32" height="32">School Orbit</a><nav><a href="#features">${two(["Features", "ความสามารถ"])}</a><a href="#needs">${two(["What you need", "สิ่งที่ต้องมี"])}</a><a href="#manual">${two(["Manual", "คู่มือ"])}</a></nav><button id="lang" class="btn" type="button"><span lang="en">ไทย</span><span lang="th">English</span></button></div></header>
<main id="main">
<div class="intro"><div class="words"><h1><span lang="en">${esc(HEAD[0])}</span><span lang="th">${HEAD[1].split(" ").map((x) => `<span class="whole">${esc(x)}</span>`).join(" ")}</span></h1><p>${two(INTRO)}</p>${install}</div>
<div class="scene" aria-hidden="true"><div class="window"><span class="dots"><i></i><i></i><i></i></span><img src="img/front.webp" alt="" width="1860" height="1170"></div><img class="hand" src="img/attendance.webp" alt="" width="780" height="1560"></div></div>
<div id="features" class="features">
<div class="list"><h2>${two([`${total} things it does`, `ทำได้ ${total} อย่าง`])}</h2><search hidden><label class="sr" for="find">${two(["Find a feature", "ค้นหาความสามารถ"])}</label><input id="find" type="search" autocomplete="off" data-en="Find a feature" data-th="ค้นหาความสามารถ" placeholder="Find a feature"><p id="found" class="small" role="status" data-en="{n} found" data-th="พบ {n} อย่าง"></p></search>
<nav aria-label="Features / ความสามารถ"><ul>${DAYS.map((d) => `<li><a href="#${d.id}" style="--day:${d.colour}"><i></i>${two(d.title)}<b>${d.features.length}</b></a></li>`).join("")}</ul></nav></div>
<div class="areas">${DAYS.map((d) => `<section id="${d.id}" style="--day:${d.colour}"><div class="head"><i></i><div><h2>${two(d.title)}</h2><p>${two(d.who)}</p></div></div><div class="shots${d.shots.every((s) => s[2]) ? " phones" : ""}">${d.shots.map(shot).join("")}</div><dl>${d.features.map((x, i) => `<div id="${d.id}-${i + 1}"><dt>${two(x.name)}</dt><dd>${two(x.text)}</dd></div>`).join("")}</dl></section>`).join("\n")}<p id="none" class="card" hidden>${two(["Nothing found. Try a shorter word.", "ไม่พบ ลองใช้คำที่สั้นลง"])}</p></div>
</div>
<section id="needs" class="plain"><div class="head"><div><h2>${two(["What you need", "สิ่งที่ต้องมี"])}</h2><p>${two(["Only the first three are needed to start.", "เริ่มใช้งานได้ด้วยสามอย่างแรก"])}</p></div></div><ul class="needs">${NEEDS.map(([n, t, must]) => `<li><div><b>${two(n)}</b><span class="tag${must ? " must" : ""}">${two(must ? ["Needed", "จำเป็น"] : ["Optional", "มีหรือไม่มีก็ได้"])}</span></div><p>${two(t)}</p></li>`).join("")}</ul></section>
<section id="manual" class="plain"><div class="card manual"><div><h2>${two(["The manual", "คู่มือ"])}</h2><p>${two(["Every workflow, step by step, in Thai. The red numbers in each picture match the lines below it.", "ทุกขั้นตอนการทำงาน ทีละขั้น ตัวเลขสีแดงในภาพตรงกับคำอธิบายใต้ภาพ"])}</p><ol><li>${two(["Choose who considers the memo", "เลือกผู้พิจารณา"])}</li><li>${two(["Send it. Your signature is added", "เสนอแฟ้ม ลายเซ็นใส่ให้เอง"])}</li><li>${two(["See how it will be printed", "ดูตัวอย่างที่จะพิมพ์"])}</li></ol>${manual ? `<p><a class="btn primary" href="manual.pdf">${two(["Open the manual (PDF, Thai)", "เปิดคู่มือ (PDF)"])}</a></p>` : `<p class="small">${two(["It comes with the first version.", "มาพร้อมรุ่นแรก"])}</p>`}</div><figure><img src="img/manual.webp" alt="ตัวอย่างหน้าคู่มือที่มีหมายเลขกำกับ" width="1240" height="700" loading="lazy"></figure></div></section>
</main>
<footer><div class="bar"><p>${two(["Pictures show a made-up school. School Orbit is made by orgos-labs.", "ภาพทั้งหมดเป็นโรงเรียนสมมติ School Orbit พัฒนาโดย orgos-labs"])}</p><a href="../">${two(["Our other products", "ผลิตภัณฑ์อื่นของเรา"])}</a></div></footer>
<script src="../school-find.js" defer></script>
</body>
</html>
`;
}
