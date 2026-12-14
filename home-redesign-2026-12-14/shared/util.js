const fa = (n) => Number(n).toLocaleString("fa-IR");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = (el, s) => { (typeof el === "string" ? $(el) : el).innerHTML = s; };

// Lucide-style 24px stroke icons
const P = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  cart: '<path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.5h7.4a2 2 0 0 0 2-1.5L20 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-9.2-9.3C1.7 8 3.4 4.8 6.6 4.8c2 0 3.5 1.1 5.4 3.2 1.9-2.1 3.4-3.2 5.4-3.2 3.2 0 4.9 3.2 3.8 6.4-1.7 4.7-9.2 9.3-9.2 9.3z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-6h4v6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  arrowL: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  phone: '<path d="M5 4h3.5l1.6 4.2-2.1 1.5a11 11 0 0 0 6.3 6.3l1.5-2.1L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.4 20 4 13.6 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
  flame: '<path d="M12 21c4 0 6.5-2.6 6.5-6 0-2.8-1.7-4.4-3-6.2-.9-1.3-1.2-2.6-1-4.3-2.8 1.2-4.2 3.6-4.5 6-.6-.8-1-1.8-1-3-2 1.700-3 4.100-3 6.500 0 3.600 2.600 7 6 7z"/>',
  zap: '<path d="M13 3 5 13.5h6L10 21l8-10.500h-6z"/>',
  tag: '<path d="M3 12.500V4h8.500L21 13.500 13.500 21z"/><circle cx="8" cy="8.500" r="1.200"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500v1a3.500 3.500 0 0 0 3.500 3.500M16 6h3.500v1a3.500 3.500 0 0 1-3.500 3.500M12 14v4M8.500 20h7"/>',
  star: '<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.800L12 16.800l-5.200 2.800 1-5.800-4.300-4.100 5.900-.8z"/>',
  clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
  insta: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.800" cy="7.200" r=".6" fill="currentColor"/>',
  x: '<path d="m5 5 14 14M19 5 5 19"/>',
  linkedin: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 10.500V16M8.500 8v.1M12 16v-5.500M12 13c0-1.500 1-2.500 2.300-2.500S16.500 11.500 16.500 13V16"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7.500" cy="17.500" r="1.600"/><circle cx="17" cy="17.500" r="1.600"/>',
  shield: '<path d="M12 3 5 6v5.500c0 4.500 3 8 7 9.500 4-1.500 7-5 7-9.500V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
  rotate: '<path d="M20 12a8 8 0 1 1-2.800-6.100M20 4v5h-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
};
const ic = (n, s = 20, w = 1.8, cls = "") =>
  `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const icFill = (n, s = 20, cls = "") => ic(n, s, 1.8, cls).replace('fill="none"', 'fill="currentColor"');

// Mouse-drag + arrow buttons for every horizontal rail (repo rule: all overflow-x areas are drag-scrollable)
function rail(el, prev, next) {
  let down = false, sx = 0, sl = 0, moved = false;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { moved = true; el.classList.add("dragging"); }
    if (moved) el.scrollLeft = sl - dx;
  });
  window.addEventListener("pointerup", () => { down = false; setTimeout(() => el.classList.remove("dragging"), 0); });
  const step = () => Math.max(220, el.clientWidth * 0.8);
  // RTL: scrollLeft is negative; the right arrow reveals earlier items, the left one later items
  if (prev) prev.onclick = () => el.scrollBy({ left: step() });
  if (next) next.onclick = () => el.scrollBy({ left: -step() });
}
const bindRails = () => $$("[data-rail]").forEach((r) => {
  const scope = r.closest("[data-rail-scope]") || r.parentElement;
  rail(r, $("[data-prev]", scope), $("[data-next]", scope));
});

// Countdown to local midnight, Persian digits
function countdown(root) {
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    const now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999);
    const s = Math.max(0, Math.floor((end - now) / 1000));
    const v = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(pad);
    $$("[data-t]", root).forEach((e, i) => (e.textContent = v[i].replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])));
  };
  tick(); setInterval(tick, 1000);
}
// Hero slider with autoplay; slides are .slide, dots are [data-go]
function hero(root, onChange) {
  const slides = $$(".slide", root); let i = 0, timer;
  // [data-go] controls (dots and tabs) are indexed by position inside their own group
  const gos = $$("[data-go]", root).map((d) => [d, [...d.parentElement.children].indexOf(d)]);
  const go = (n) => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("on", k === i)); gos.forEach(([d, k]) => d.classList.toggle("on", k === i)); onChange && onChange(i); };
  gos.forEach(([d, k]) => (d.onclick = () => { go(k); play(); }));
  const nx = $("[data-hnext]", root), pv = $("[data-hprev]", root);
  if (nx) nx.onclick = () => { go(i + 1); play(); };
  if (pv) pv.onclick = () => { go(i - 1); play(); };
  const play = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
  go(0); play();
}
const favs = () => $$("[data-fav]").forEach((b) => (b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); b.classList.toggle("on"); }));
