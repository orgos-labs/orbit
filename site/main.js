import { APPS, FAMILIES, PICK } from "./apps.js?v=d2e2abd4";

const $ = (s) => document.querySelector(s), root = document.documentElement;
const two = ([en, th]) => `<span lang="en">${en}</span><span lang="th">${th}</span>`;
const app = (id) => APPS.find((a) => a.id === id);

addEventListener("lang", () => draw());

// The system. Orbit is in the middle, and each app that is turned on takes the next free place around it.
const SPOTS = [[-45, 205], [135, 300], [15, 300], [195, 205], [75, 205], [255, 300]];
const chosen = ["invoice", "workflow", "knowledge"], places = new Map(), els = new Map(), sky = $("#sky");
let turn = 0;
for (const id of ["orbit", ...PICK]) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"), name = app(id)?.name ?? "Orbit", w = name.length * 11.5 + 26;
  g.innerHTML = `<circle r="50" cy="4" fill="#0B1E73" opacity=".35"/><circle r="50" fill="#fff"/><clipPath id="c-${id}"><circle r="44"/></clipPath><image href="icons/${id}.svg" x="-44" y="-44" width="88" height="88" clip-path="url(#c-${id})"/><rect x="${-w / 2}" y="56" width="${w}" height="32" rx="16" fill="#fff"/><text y="78" text-anchor="middle" font-size="18" font-weight="600" fill="#14172B">${name}</text>`;
  sky.append(g);
  if (id === "orbit") { g.style.setProperty("--a", "0deg"); g.style.setProperty("--r", "0px"); g.style.setProperty("--s", 1.45); } else els.set(id, g);
}
function draw() {
  const n = chosen.length, th = root.dataset.lang === "th", names = chosen.map((id) => app(id).name);
  for (const [id] of places) if (!chosen.includes(id)) places.delete(id);
  for (const id of chosen) if (!places.has(id)) places.set(id, SPOTS.findIndex((_, i) => ![...places.values()].includes(i)));
  for (const [id, g] of els) {
    const [a, r] = SPOTS[places.get(id)] ?? [0, 460];
    g.style.setProperty("--a", `${a}deg`); g.style.setProperty("--r", `${r}px`); g.style.setProperty("--s", 1);
    g.style.opacity = chosen.includes(id) ? 1 : 0;
  }
  sky.style.setProperty("--t", `${turn}deg`);
  $("#orbit").setAttribute("aria-label", th ? `Orbit อยู่ตรงกลาง${n ? ` มี ${names.join(", ")} อยู่รอบ ๆ` : ""}` : `Orbit in the middle${n ? `, with ${names.join(", ")} around it` : ""}`);
  $("#result").innerHTML = n
    ? n === 1 ? two(["<b>1 app is on.</b> People open it in a browser.", "<b>เปิดใช้ 1 แอป</b> ทุกคนเปิดใช้ผ่านเบราว์เซอร์"]) : two([`<b>${n} apps are on.</b> All in one website. Sign in once to use them all.`, `<b>เปิดใช้ ${n} แอป</b> ทุกแอปอยู่ในเว็บเดียวกัน เข้าสู่ระบบครั้งเดียวก็ใช้ได้ทุกแอป`])
    : two(["<b>No app is on.</b> Choose the first one.", "<b>ยังไม่ได้เปิดแอป</b> ลองเลือกแอปแรก"]);
  for (const b of document.querySelectorAll("#pick button")) b.setAttribute("aria-pressed", chosen.includes(b.dataset.id));
}
$("#pick").innerHTML = PICK.map((id) => `<button type="button" data-id="${id}"><img src="icons/${id}.svg" alt="" width="28" height="28">${app(id).name}</button>`).join("");
$("#pick").addEventListener("click", (e) => {
  const id = e.target.closest("button")?.dataset.id;
  if (!id) return;
  const i = chosen.indexOf(id);
  if (i < 0) chosen.push(id); else chosen.splice(i, 1);
  turn += 20;
  draw();
});
draw();

// The "Add apps" screen, shown working.
const shop = $("#shop"), SHOP = ["workflow", "knowledge", "inventory"], added = new Set(["workflow"]);
const drawShop = () => {
  $("#side").innerHTML = ["invoice", ...SHOP.filter((id) => added.has(id))].map((id) => `<li><img src="icons/${id}.svg" alt="" width="32" height="32">${app(id).name}</li>`).join("");
  for (const b of shop.querySelectorAll("button")) { const on = added.has(b.dataset.id); b.setAttribute("aria-pressed", on); b.innerHTML = on ? two(["Added", "เพิ่มแล้ว"]) : two(["Add", "เพิ่ม"]); }
};
shop.innerHTML = SHOP.map((id) => `<li><img src="icons/${id}.svg" alt="" width="48" height="48"><div><strong id="s-${id}">${app(id).name}</strong><p>${two(app(id).text)}</p></div><button type="button" data-id="${id}" aria-describedby="s-${id}"></button></li>`).join("");
shop.addEventListener("click", (e) => { const id = e.target.closest("button")?.dataset.id; if (!id) return; if (!added.delete(id)) added.add(id); drawShop(); });
drawShop();

$("#families").innerHTML = FAMILIES.map((f) => `<section><h3>${two(f.name)}</h3><ul>${f.apps.map((a) => `<li><img src="icons/${a.id}.svg" alt="" width="64" height="64" loading="lazy"><div><strong><a href="${a.id}/">${a.name}</a></strong><p>${two(a.text)}</p></div></li>`).join("")}</ul></section>`).join("");
