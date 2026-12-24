import { APPS, FAMILIES, PICK } from "./apps.js";

const $ = (s) => document.querySelector(s), root = document.documentElement;
const two = ([en, th]) => `<span lang="en">${en}</span><span lang="th">${th}</span>`;
const app = (id) => APPS.find((a) => a.id === id);

addEventListener("lang", () => draw());

// The system. Whichever app was installed first is in the middle; each later one takes the next free place.
const SPOTS = [[-35, 205], [150, 205], [35, 300], [230, 300], [100, 300]];
const chosen = ["invoice", "workflow", "knowledge"], places = new Map(), els = new Map(), sky = $("#sky");
let turn = 0;
for (const id of PICK) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g"), w = app(id).name.length * 11.5 + 26;
  g.innerHTML = `<circle r="50" cy="4" fill="#0B1E73" opacity=".35"/><circle r="50" fill="#fff"/><clipPath id="c-${id}"><circle r="44"/></clipPath><image href="icons/${id}.svg" x="-44" y="-44" width="88" height="88" clip-path="url(#c-${id})"/><rect x="${-w / 2}" y="56" width="${w}" height="32" rx="16" fill="#fff"/><text y="78" text-anchor="middle" font-size="18" font-weight="600" fill="#14172B">${app(id).name}</text>`;
  sky.append(g);
  els.set(id, g);
}
function draw() {
  const [first, ...rest] = chosen, n = chosen.length, th = root.dataset.lang === "th", names = rest.map((id) => app(id).name);
  for (const [id] of places) if (!rest.includes(id)) places.delete(id);
  for (const id of rest) if (!places.has(id)) places.set(id, SPOTS.findIndex((_, i) => ![...places.values()].includes(i)));
  for (const [id, g] of els) {
    const [a, r] = id === first ? [0, 0] : SPOTS[places.get(id)] ?? [0, 460];
    g.style.setProperty("--a", `${a}deg`); g.style.setProperty("--r", `${r}px`); g.style.setProperty("--s", id === first ? 1.45 : 1);
    g.style.opacity = chosen.includes(id) ? 1 : 0;
  }
  sky.style.setProperty("--t", `${turn}deg`);
  $("#orbit").setAttribute("aria-label", th ? `${app(first).name} อยู่ตรงกลาง${names.length ? ` มี ${names.join(", ")} โคจรรอบ` : ""}` : `${app(first).name} in the centre${names.length ? `, with ${names.join(", ")} in orbit` : ""}`);
  $("#result").innerHTML = n === 1
    ? two([`<b>${app(first).name} is installed.</b> It works fully on its own.`, `<b>ติดตั้ง ${app(first).name} แล้ว</b> ใช้งานได้ครบในตัวเอง`])
    : two([`<b>You installed ${app(first).name}.</b> The other ${n === 2 ? "one was" : `${n - 1} were`} added from inside it.`, `<b>คุณติดตั้ง ${app(first).name}</b> ส่วนอีก ${n - 1} แอปเพิ่มจากข้างใน`]);
  for (const b of document.querySelectorAll("#pick button")) { const on = chosen.includes(b.dataset.id); b.setAttribute("aria-pressed", on); b.disabled = on && n === 1; }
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

// The planned "Add apps" screen, shown working.
const shop = $("#shop"), SHOP = ["workflow", "knowledge", "inventory"], added = new Set(["workflow"]);
const drawShop = () => {
  $("#side").innerHTML = ["invoice", ...SHOP.filter((id) => added.has(id))].map((id) => `<li><img src="icons/${id}.svg" alt="" width="32" height="32">${app(id).name}</li>`).join("");
  for (const b of shop.querySelectorAll("button")) { const on = added.has(b.dataset.id); b.setAttribute("aria-pressed", on); b.innerHTML = on ? two(["Added", "เพิ่มแล้ว"]) : two(["Add", "เพิ่ม"]); }
};
shop.innerHTML = SHOP.map((id) => `<li><img src="icons/${id}.svg" alt="" width="48" height="48"><div><strong id="s-${id}">${app(id).name}</strong><p>${two(app(id).text)}</p></div><button type="button" data-id="${id}" aria-describedby="s-${id}"></button></li>`).join("");
shop.addEventListener("click", (e) => { const id = e.target.closest("button")?.dataset.id; if (!id) return; if (!added.delete(id)) added.add(id); drawShop(); });
drawShop();

const STATUS = { ready: ["Working today", "ใช้งานได้แล้ว"], next: ["Next up", "ลำดับถัดไป"] };
$("#families").innerHTML = FAMILIES.map((f) => `<section><h3>${two(f.name)}</h3><ul>${f.apps.map((a) => `<li><img src="icons/${a.id}.svg" alt="" width="64" height="64" loading="lazy"><div><strong><a href="${a.id}/">${a.name}</a></strong><p>${two(a.text)}</p>${STATUS[a.status] ? `<em class="${a.status}">${two(STATUS[a.status])}</em>` : ""}</div></li>`).join("")}</ul></section>`).join("");
