// The search beside the features, the button that copies the command, and the mark on the area that is being read. Without this file everything can still be read.
(() => {
  const $ = (s) => document.querySelector(s), all = [...document.querySelectorAll(".areas dl > div")], areas = [...document.querySelectorAll(".areas section")], find = $("#find"), said = $("#found"), lang = () => document.documentElement.dataset.lang;
  const words = () => { find.placeholder = find.dataset[lang()]; look(); };
  // Both languages are searched, whichever one is shown.
  const look = () => {
    const q = find.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    for (const d of all) { const text = `${d.textContent} ${d.closest("section").querySelector(".head").textContent}`.toLowerCase(), hit = q.every((w) => text.includes(w)); d.hidden = !hit; n += hit; }
    for (const a of areas) { a.hidden = !a.querySelector("dl > div:not([hidden])"); a.querySelector(".shots").hidden = q.length > 0; }
    $("#none").hidden = n > 0; said.textContent = q.length ? said.dataset[lang()].replace("{n}", n) : "";
  };
  $("search").hidden = false; find.addEventListener("input", look); new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] }); words();
  // A link to an area also works while a search hides it.
  document.querySelectorAll(".list a").forEach((a) => a.addEventListener("click", () => { if (find.value) { find.value = ""; look(); } }));
  const mark = () => { const at = areas.filter((a) => !a.hidden && a.getBoundingClientRect().top < 160).at(-1); document.querySelectorAll(".list a").forEach((a) => (at && a.hash === `#${at.id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))); };
  addEventListener("scroll", mark, { passive: true }); mark();
  const copy = $("#copy"); if (copy && navigator.clipboard) { copy.hidden = false; const usual = copy.innerHTML; copy.addEventListener("click", async () => { try { await navigator.clipboard.writeText($(".command code").textContent); copy.innerHTML = '<span lang="en">Copied</span><span lang="th">คัดลอกแล้ว</span>'; setTimeout(() => { copy.innerHTML = usual; }, 2000); } catch { /* the command can still be selected by hand */ } }); }
})();
