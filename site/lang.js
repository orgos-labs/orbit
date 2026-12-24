// Language: the saved choice, then the browser's. Loaded in the head so the page never flashes the other one.
{
  const root = document.documentElement;
  const set = (l) => { root.dataset.lang = root.lang = l; if (root.dataset[`title${l === "th" ? "Th" : "En"}`]) document.title = root.dataset[`title${l === "th" ? "Th" : "En"}`]; };
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  set(saved === "th" || saved === "en" ? saved : navigator.language.startsWith("th") ? "th" : "en");
  addEventListener("DOMContentLoaded", () => document.querySelector("#lang").addEventListener("click", () => { const l = root.dataset.lang === "en" ? "th" : "en"; set(l); try { localStorage.setItem("lang", l); } catch {} dispatchEvent(new Event("lang")); }));
}
