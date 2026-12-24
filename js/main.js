(() => {
"use strict";
const D = window.MERIDIAN, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const span = (p, a, b) => ease(clamp((p - a) / (b - a)));
const wa = text => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(text)}`;

/* contact links all come from data.js */
$$("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach(a => { a.href = "tel:" + D.phone; if (/\d/.test(a.textContent)) a.textContent = D.phoneText; });
$$("[data-mail]").forEach(a => { a.href = "mailto:" + D.email; a.textContent = D.email; });
$$("[data-dir]").forEach(a => { a.href = D.directions; a.target = "_blank"; a.rel = "noopener"; });
$("#year").textContent = new Date().getFullYear();
// Clean addresses on the live site (/projects); plain files (projects.html) when opened from a folder.
if (location.protocol === "https:") $$('a[href*=".html"]').forEach(a => { const h = a.getAttribute("href"); if (!/^\w+:/.test(h)) a.setAttribute("href", h.replace(/^index\.html/, "/").replace(/\.html(?=#|$)/, "")); });

/* ---------- one frame loop for everything that follows the scroll ---------- */
let W = 0, VH = 0, queued = false;
const watchers = [];           // {el, top, h, near, run(y, dt) -> true while still moving}
let last = 0;
function measure() {
  W = document.documentElement.clientWidth; VH = innerHeight;
  for (const w of watchers) { const r = w.el.getBoundingClientRect(); w.top = r.top + scrollY; w.h = r.height; w.size && w.size(); }
  wake();
}
function wake() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
function tick(t) {
  queued = false;
  const dt = Math.min(.05, (t - last) / 1000 || .016), y = scrollY; last = t;
  let more = false;
  for (const w of watchers) if (y + VH > w.top - 200 && y < w.top + w.h + 200 && w.run(y, dt)) more = true;
  head(y);
  if (more) wake();
}
addEventListener("scroll", wake, { passive: true });
let rs; addEventListener("resize", () => { if (document.documentElement.clientWidth === W && Math.abs(innerHeight - VH) < 140 && W < 900) { VH = innerHeight; return; } clearTimeout(rs); rs = setTimeout(measure, 80); });

/* ---------- header ---------- */
const top = $("#top"), menu = $(".menu"), story = $(".story");
let lastY = 0, storyEnd = 0;
function head(y) {
  const solid = y > storyEnd - 80 && (storyEnd > 0 || y > 10);
  top.classList.toggle("solid", solid);
  if (Math.abs(y - lastY) > 6) { top.classList.toggle("away", y > lastY && y > 200 && !top.classList.contains("open") && !top.contains(document.activeElement)); lastY = y; }
}
const setMenu = o => { top.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); menu.firstElementChild.textContent = o ? "Close" : "Menu"; document.body.classList.toggle("locked", o); };
menu.onclick = () => setMenu(!top.classList.contains("open"));
$("#nav").onclick = e => { if (e.target.closest("a")) setMenu(false); };
addEventListener("keydown", e => { if (e.key === "Escape" && top.classList.contains("open")) { setMenu(false); menu.focus(); } });

/* ---------- opening: plan, construction, home ---------- */
if (story) {
  const stage = $(".stage"), win = id => { const el = $("#w-" + id); return { el, inner: el.firstElementChild, o: 9 }; };
  const plan = win("plan"), build = win("build"), real = win("real"), sunW = win("sun"), eve = win("evening");
  const night = $(".night"), ring = $(".ring"), sun = $(".sun"), line = $(".line"), grip = $(".grip"), lead = $(".lead"), note = $(".note"), says = $$(".say");
  // Moves a window and its content in opposite directions, so the picture stays still while its edge travels.
  const slide = (w, o) => { if (w.o === o) return; w.o = o; const x = o * W; w.el.style.transform = `translate3d(${x}px,0,0)`; w.inner.style.transform = `translate3d(${-x}px,0,0)`; w.el.style.visibility = Math.abs(o) >= .9995 ? "hidden" : "visible"; };
  let p = 0, drag = calm ? .5 : 1, dragTo = .5, live = calm, touched = false;
  const ranges = [[-1, -1, .03, .1], [.12, .17, .24, .29], [.32, .37, .48, .53], [.57, .62, .74, .79], [.84, .9, 2, 3]];
  const show = (r) => Math.min(r[0] < 0 ? 1 : span(p, r[0], r[1]), 1 - span(p, r[2], r[3]));
  const me = { el: story, size() { storyEnd = me.top + me.h; for (const w of [plan, build, real, sunW, eve]) w.o = 9; }, run(y, dt) {
    const goal = clamp((y - me.top) / (me.h - VH));
    p = calm ? goal : Math.abs(goal - p) < .0004 ? goal : p + (goal - p) * (1 - Math.exp(-dt * 13));
    if (live) drag = Math.abs(dragTo - drag) < .0006 ? dragTo : drag + (dragTo - drag) * (1 - Math.exp(-dt * (touched ? 26 : 4.2)));
    const a = span(p, .02, .15), b = span(p, .27, .47), c = span(p, .55, .76), n = span(p, .82, .93);
    let L;
    if (c > 0) { L = c; slide(real, L - 1); slide(sunW, L - 1); slide(build, L); slide(plan, 1); }
    else if (b > 0) { L = 1 - b; slide(plan, L - 1); slide(build, L); slide(real, 1); slide(sunW, 1); }
    else { L = mix(drag, 1, a); slide(plan, L - 1); slide(real, L); slide(sunW, L); slide(build, 1); }
    line.style.transform = `translate3d(${L * W}px,0,0)`; line.style.opacity = L > .998 || L < .002 ? 0 : 1;
    const g = 1 - clamp(p / .03); grip.style.transform = `translate3d(${L * W}px,0,0) scale(${g})`; grip.style.visibility = g ? "visible" : "hidden";
    lead.style.opacity = 1 - clamp(p / .07); lead.style.visibility = p < .07 ? "visible" : "hidden";
    ring.style.opacity = (W < VH ? span(p, .04, .13) : 1) * (1 - span(p, .2, .3));
    sun.style.transform = c > 0 ? `translate3d(0,${mix(62, 0, span(p, .58, .84))}%,0)` : "none";
    night.style.opacity = n; eve.el.style.opacity = n; eve.el.style.visibility = n ? "visible" : "hidden";
    top.classList.toggle("dusk", n > .5); note.style.opacity = 1;
    says.forEach((s, i) => { const v = show(ranges[i]); s.style.opacity = v; s.style.visibility = v ? "visible" : "hidden"; s.style.transform = calm ? "" : `translate3d(0,${(1 - v) * (p > ranges[i][1] + .02 ? -34 : 34)}px,0)`; s.style.color = i === 4 ? "#fff" : ""; });
    grip.setAttribute("aria-valuenow", Math.round(drag * 100));
    return p !== goal || (live && drag !== dragTo);
  } };
  watchers.push(me);
  // Start once the first two pictures are ready, so the line never uncovers an empty page.
  Promise.race([Promise.all(["plan", "real"].map(n => $(`#w-${n} img`).decode().catch(() => {}))), new Promise(r => setTimeout(r, 2500))]).then(() => document.documentElement.classList.contains("intro") && new Promise(r => addEventListener("sunrise", r, { once: true }))).then(() => { live = true; wake(); });
  let sx = 0, sd = 0, on = false, id = null;
  stage.addEventListener("pointerdown", e => { if (p > .05 || e.target.closest("a") || e.button) return; id = e.pointerId; sx = e.clientX; sd = e.target.closest(".grip") ? drag : null; on = false; });
  stage.addEventListener("pointermove", e => { if (e.pointerId !== id) return; if (!on && Math.abs(e.clientX - sx) > 6) { on = true; stage.setPointerCapture(id); if (sd === null) sd = drag; } if (on) { touched = true; live = true; dragTo = clamp(sd + (e.clientX - sx) / W, .04, .96); wake(); } });
  const end = e => { if (e.pointerId === id) id = null; };
  stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
  grip.addEventListener("keydown", e => { const k = { ArrowLeft: -.05, ArrowDown: -.05, ArrowRight: .05, ArrowUp: .05 }[e.key]; if (k) { e.preventDefault(); touched = true; dragTo = clamp(dragTo + k, .04, .96); wake(); } });
}

/* ---------- full screen photos ---------- */
const view = $("#view"), vSnap = $("#view-snap"), vCap = $("#view-cap"), vBar = $(".view-line i");
let vList = [], vAt = 0;
function openView(list, at) {
  vList = list; vAt = at;
  vSnap.replaceChildren(...list.map((q, i) => { const li = document.createElement("li"), im = new Image(), src = q.src || `img/photos/${q.photo}.webp`; im.alt = q.name; im.decoding = "async"; if (Math.abs(i - at) > 1) im.dataset.src = src; else im.src = src; li.append(im); return li; }));
  view.showModal(); document.body.classList.add("locked");
  vSnap.scrollTo({ left: at * vSnap.clientWidth, behavior: "instant" }); vShow(at);
}
function vShow(i) {
  vAt = i; vCap.textContent = vList.length > 1 ? `${vList[i].name}, ${i + 1} of ${vList.length}` : vList[i].name; view.classList.toggle("one", vList.length < 2); vBar.style.transform = `scaleX(${(i + 1) / vList.length})`;
  [i - 1, i, i + 1, i + 2].forEach(k => { const im = vSnap.children[k]?.firstChild; if (im?.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } });
}
vSnap.addEventListener("scroll", () => { const i = Math.round(vSnap.scrollLeft / vSnap.clientWidth); if (i !== vAt && vList[i]) vShow(i); }, { passive: true });
const vGo = d => { const i = (vAt + d + vList.length) % vList.length; vSnap.scrollTo({ left: i * vSnap.clientWidth, behavior: calm || Math.abs(i - vAt) > 1 ? "instant" : "smooth" }); };
view.addEventListener("click", e => { const s = e.target.closest("[data-step]"); if (s) vGo(+s.dataset.step); else if (e.target.closest("[data-close]") || e.target.tagName === "LI") view.close(); });
view.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); vGo(e.key === "ArrowRight" ? 1 : -1); } });
view.addEventListener("close", () => { document.body.classList.remove("locked"); vSnap.replaceChildren(); });

const setCap = (el, name, sub) => { if (el.dataset.k === name + sub) return; el.dataset.k = name + sub; el.textContent = name; if (sub) { const s = document.createElement("small"); s.textContent = sub; el.append(s); } };

/* Keeps a slider moving by itself. It waits while someone is using it, when it is off screen, or when paused. */
function autoSlide(btn, every, next) {
  let on = !calm, seen = false, t = 0;
  const arm = wait => { clearTimeout(t); if (on && seen && !document.hidden && !view.open) t = setTimeout(() => { next(); arm(every); }, wait); };
  const label = () => { btn.textContent = on ? "Pause" : "Play"; };
  btn.addEventListener("click", () => { on = !on; label(); arm(300); });
  document.addEventListener("visibilitychange", () => arm(every)); view.addEventListener("close", () => arm(every));
  label();
  return { hold: () => clearTimeout(t), rest: () => arm(4500), see(v) { if (v !== seen) { seen = v; arm(every); } } };
}

/* ---------- Ongoing / Completed projects: an endless loop ---------- */
if ($("#flow")) {
  const box = $("#flow"), rail = $("#flow-rail"), cap = $("#flow-cap"), N = D.projects.length; rail.max = N - 1;
  const cards = D.projects.map(q => { const f = document.createElement("figure"), im = new Image(994, 663); im.src = `img/photos/${q.photo}.webp`; im.alt = [q.name, q.place].filter(Boolean).join(", "); im.loading = "lazy"; im.decoding = "async"; f.append(im); box.append(f); return f; });
  const mod = v => ((v % N) + N) % N, near = v => mod(v + N / 2) - N / 2;   // shortest way round the loop
  let at = 1, to = 1, cw = 0, held = false, railing = false, speed = 8;
  const auto = autoSlide($("#flow-auto"), 2600, () => { speed = 4.6; go(Math.round(to) + 1); });
  const me = { el: box, size() { cw = cards[0].offsetWidth; draw(); }, run(y) { auto.see(y + VH > me.top + me.h * .35 && y < me.top + me.h * .75); } };
  function draw() {
    const gap = W < 860 ? .1 : .15, side = .5 + (W < 860 ? .22 : .25), far = N / 2;
    cards.forEach((c, i) => {
      const d = near(i - at), m = Math.abs(d), s = Math.sign(d), e = ease(Math.min(1, m)), show = clamp((far - .15 - m) / .7);
      if (!show) { c.style.visibility = "hidden"; return; }
      c.style.visibility = "visible"; c.style.opacity = show; c.style.zIndex = 50 - Math.round(m * 4);
      c.style.transform = `translate3d(${s * (e * side + Math.max(0, m - 1) * gap) * cw}px,0,${-e * cw * .47 - Math.max(0, m - 1) * 60}px) rotateY(${s * e * 61}deg)`;
      c.style.setProperty("--d", clamp((m - .5) * .14, 0, .5));
    });
    const v = mod(at), q = D.projects[Math.round(v) % N]; setCap(cap, q.name, q.place);
    if (!railing) rail.value = v > N - 1 ? (N - v) * (N - 1) : v;   // the sun glides back to the start as the loop closes
  }
  let run = false, lt = 0;
  function step(t) { const dt = Math.min(.05, (t - lt) / 1000); lt = t; at = Math.abs(to - at) < .001 ? to : at + (to - at) * (1 - Math.exp(-dt * (held || railing ? 30 : speed))); draw(); if (at !== to) requestAnimationFrame(step); else run = false; }
  function go(v) { to = v; if (calm && !held) { at = to; draw(); return; } if (!run) { run = true; lt = performance.now(); requestAnimationFrame(step); } }
  const user = v => { speed = 8; go(v); auto.rest(); };
  const open = () => { auto.hold(); openView(D.projects.map(q => ({ photo: q.photo, name: [q.name, q.place].filter(Boolean).join(", ") })), Math.round(mod(at)) % N); };
  let sx, sa, id = null, vx = 0, px = 0, pt = 0;
  box.addEventListener("pointerdown", e => { if (e.button) return; id = e.pointerId; sx = px = e.clientX; sa = at; vx = 0; pt = e.timeStamp; auto.hold(); });
  box.addEventListener("pointermove", e => { if (e.pointerId !== id) return; const dx = e.clientX - sx; if (!held && Math.abs(dx) > 6) { held = true; box.setPointerCapture(id); box.classList.add("drag"); } if (!held) return; vx = mix(vx, (e.clientX - px) / Math.max(1, e.timeStamp - pt), .5); px = e.clientX; pt = e.timeStamp; go(sa - dx / (cw * .55)); });
  const end = e => {
    if (e.pointerId !== id) return; id = null; box.classList.remove("drag");
    if (held) { held = false; user(Math.round(at - vx * .55)); return; }
    if (e.type !== "pointerup") { auto.rest(); return; }
    const r = box.getBoundingClientRect(), off = (e.clientX - r.left - r.width / 2) / cw;
    if (Math.abs(off) < .5) open(); else user(Math.round(to) + Math.sign(off));
  };
  box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
  box.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); user(Math.round(to) + (e.key === "ArrowRight" ? 1 : -1)); } if (e.key === "Enter") open(); });
  rail.addEventListener("input", () => { railing = true; auto.hold(); go(at + (+rail.value - mod(at))); });
  rail.addEventListener("change", () => { railing = false; user(Math.round(at + (+rail.value - mod(at)))); });
  watchers.push(me);
}

/* a native swipe scroller joined to a red rail */
function link(snap, rail, onAt) {
  let at = -1, byRail = false, t;
  const w = () => snap.children[1] ? snap.children[1].offsetLeft - snap.children[0].offsetLeft : 1;
  snap.addEventListener("scroll", () => { const v = snap.scrollLeft / w(); if (rail && !byRail) rail.value = v; const i = Math.round(v); if (i !== at) { at = i; onAt(i); } }, { passive: true });
  if (rail) {
    rail.addEventListener("input", () => { byRail = true; snap.style.scrollSnapType = "none"; snap.scrollLeft = rail.value * w(); });
    rail.addEventListener("change", () => { const i = Math.round(rail.value); snap.scrollTo({ left: i * w(), behavior: calm ? "instant" : "smooth" }); clearTimeout(t); t = setTimeout(() => { snap.style.scrollSnapType = ""; byRail = false; rail.value = i; }, 450); });
  }
  onAt(0); at = 0;
  return i => snap.scrollTo({ left: i * w(), behavior: calm ? "instant" : "smooth" });
}

/* ---------- Villa Projects: doors open as you arrive ---------- */
if ($("#villa-snap")) {
  const snap = $("#villa-snap"), rail = $("#villa-rail"), cap = $("#villa-cap"), dw = $(".doorway"), l = $(".door-l"), r = $(".door-r"), [t1, t2] = $$(".split span"); rail.max = D.villas.length - 1;
  snap.append(...D.villas.map((q, i) => { const li = document.createElement("li"), b = document.createElement("button"), im = new Image(994, 663); im.src = `img/photos/${q.photo}.webp`; im.alt = q.name; im.loading = "lazy"; im.decoding = "async"; b.append(im); b.setAttribute("aria-label", "Open photo: " + q.name); b.onclick = () => openView(D.villas, i); li.append(b); return li; }));
  let now = 0;
  const go = link(snap, rail, i => { now = i; setCap(cap, D.villas[i].name, "Villa"); });
  const auto = autoSlide($("#villa-auto"), 3400, () => go((now + 1) % D.villas.length));
  for (const n of ["pointerdown", "touchstart"]) for (const x of [snap, rail]) x.addEventListener(n, auto.hold, { passive: true });
  for (const n of ["pointerup", "touchend", "touchcancel", "keyup", "wheel"]) for (const x of [snap, rail]) x.addEventListener(n, auto.rest, { passive: true });
  let o = 0, room = 0;
  const me = { el: dw, size() { room = Math.max(0, W * .5 - Math.max(20, W * .04) - (t1.offsetWidth + t2.offsetWidth) / 2 - 12); }, run(y, dt) {
    const goal = calm ? 1 : span((y + VH - me.top) / VH, .4, .92);
    o = calm || Math.abs(goal - o) < .001 ? goal : o + (goal - o) * (1 - Math.exp(-dt * 11));
    l.style.transform = `translate3d(${-o * 100}%,0,0)`; r.style.transform = `translate3d(${-o * 100}%,0,0)`;
    t1.style.transform = `translate3d(${-o * room}px,0,0)`; t2.style.transform = `translate3d(${o * room}px,0,0)`;
    auto.see(o > .8 && y < me.top + me.h * .8);
    return o !== goal;
  } };
  watchers.push(me);
}

/* ---------- Plots for Sale ---------- */
if ($("#land") || $(".land-still")) {
  const still = $(".land-still"), land = $("#land") || still, rail = $("#plot-rail") || document.createElement("input"), cap = $("#plot-cap") || document.createElement("p"), ask = $("#plot-ask") || document.createElement("a"), P = D.plots; rail.max = P.length;
  // The site plan, turned on its side and seen at an angle.
  const pt = ([x, y], z = 0) => { const u = y - 560, v = x - 500; return [+(u * 1.04 - v * .5 + 330).toFixed(1), +(560 - v * .62 - u * .1 - z + 60).toFixed(1)]; };
  const path = (a, z) => "M" + a.map(q => pt(q, z).join(" ")).join("L") + "Z";
  const ns = "http://www.w3.org/2000/svg", el = (n, a, k = []) => { const e = document.createElementNS(ns, n); for (const i in a) e.setAttribute(i, a[i]); e.append(...k); return e; };
  const mid = a => { let A = 0, x = 0, y = 0; a.forEach((q, i) => { const n = a[(i + 1) % a.length], c = q[0] * n[1] - n[0] * q[1]; A += c; x += (q[0] + n[0]) * c; y += (q[1] + n[1]) * c; }); return [x / (3 * A), y / (3 * A)]; };
  const palm = (x, y, s) => el("g", { class: "palm", transform: `translate(${x} ${y}) scale(${s})` }, [el("path", { d: "M0 0C4 -22 2 -44 8 -66M8 -66C-4 -84 -22 -82 -32 -66M8 -66C-8 -72 -24 -62 -28 -46M8 -66C4 -90 -12 -98 -22 -92M8 -66C14 -90 30 -94 40 -86M8 -66C26 -80 42 -72 48 -58M8 -66C24 -70 36 -58 38 -42M-10 -2Q0 -8 12 -1" })]);
  const g = el("g", { class: "slide" });
  g.append(el("path", { class: "roadway", d: path([[690, 200], ...D.plotRoad.slice(0, 3), [440, 2300], [488, 2300], ...D.plotRoad.slice(3), [760, 230]], 0) }));
  const rt = pt([612, 1480]); g.append(el("text", { class: "roadtext", x: rt[0], y: rt[1], transform: `rotate(-1 ${rt[0]} ${rt[1]})` }, []));
  g.append(palm(...pt([1090, 640]), 1), palm(...pt([1130, 1000]), 1.15), palm(...pt([1120, 1130]), .85), palm(...pt([1085, 1575]), .9));
  const order = P.map((q, i) => i).sort((a, b) => mid(P[b].shape)[0] - mid(P[a].shape)[0]);
  const items = [];
  for (const i of order) {
    const sh = P[i].shape, m = mid(sh), n = el("g", { class: "plot" + (P[i].status === "sold" ? " sold" : "") }), side = el("path", { class: "side", d: "" }), topf = el("path", { class: "topf", d: path(sh, 0) }), tx = el("text", { x: pt(m)[0], y: pt(m)[1] + 9 }); tx.textContent = P[i].cents;
    n.append(side, topf, tx); n.addEventListener("click", () => pick(i)); items[i] = { n, side, topf, sh, m, z: 0 }; g.append(n);
  }
  // A small outline house that stands on the chosen plot
  const ghost = el("g", { class: "ghost" }, [el("path", { d: "M-46 8V-34L10 -26V20ZM10 20V-26L56 -44V-2ZM-46 -34L0 -52L56 -44L10 -26ZM-24 -42V-68L14 -63V-37L10 -26ZM14 -37V-63L42 -72V-46ZM-24 -68L6 -78L42 -72L14 -63ZM-30 13V-14L-12 -11V16ZM24 14V-12L42 -19V7Z" })]);
  g.append(palm(...pt([520, 760]), 1.2), palm(...pt([470, 1250]), 1.05), palm(...pt([505, 1330]), .8));
  const svg = el("svg", { viewBox: "0 0 1500 720", role: "img", "aria-label": "Drawing of the site with twelve plots. Sizes are in cents." }, [g]); land.append(svg);
  let sel = -1, off = 0, offTo = 0, seen = false, moving = false, lt = 0;
  const wall = (o, z) => { if (z < .5) return ""; return o.sh.map((q, i) => { let a = q, b = o.sh[(i + 1) % o.sh.length]; if (pt(a)[0] > pt(b)[0]) [a, b] = [b, a]; return `M${pt(a)}L${pt(b)}L${pt(b, z)}L${pt(a, z)}Z`; }).join(""); };
  function step(t) {
    const dt = Math.min(.05, (t - lt) / 1000); lt = t; let more = false;
    items.forEach((o, i) => { const goal = i === sel && seen ? 74 : 0; if (o.z === goal) return; o.z = calm || Math.abs(goal - o.z) < .3 ? goal : o.z + (goal - o.z) * (1 - Math.exp(-dt * 9)); o.topf.setAttribute("transform", `translate(0 ${-o.z})`); o.side.setAttribute("d", wall(o, o.z)); if (i === sel) place(o); more = true; });
    if (off !== offTo) { off = calm || Math.abs(offTo - off) < .4 ? offTo : off + (offTo - off) * (1 - Math.exp(-dt * 7)); g.setAttribute("transform", `translate(${off} 0)`); more = true; }
    if (more) requestAnimationFrame(step); else moving = false;
  }
  const place = o => { const c = pt(o.m, o.z); ghost.setAttribute("transform", `translate(${c[0] - 4} ${c[1] + 8}) scale(${1.3 * o.z / 74 || .001})`); };
  const go = () => { if (!moving) { moving = true; lt = performance.now(); requestAnimationFrame(step); } };
  let vw = 1500;
  function pick(i) {
    items.forEach((o, k) => { o.n.classList.toggle("shy", k === i + 1); o.n.classList.remove("on"); });
    sel = i; const o = items[i]; o.n.classList.add("on"); g.append(o.n, ghost); place(o); rail.value = i + 1;
    const sold = P[i].status === "sold"; setCap(cap, `Plot ${i + 1}: ${P[i].cents} cents`, sold ? "Sold" : "For sale");
    ask.href = wa(`Hello Meridian, I am interested in the ${P[i].cents} cent plot at Muthiyalam (plot ${i + 1} on your website).`); ask.target = "_blank"; ask.rel = "noopener";
    offTo = vw < 1400 ? clamp(vw / 2 - pt(o.m)[0], vw - 1500, 0) : 0; go();
  }
  if (still) { svg.setAttribute("viewBox", "430 40 640 640"); svg.setAttribute("preserveAspectRatio", "xMidYMid slice"); sel = 3; items[3].n.classList.add("on"); items[4].n.classList.add("shy"); g.append(items[3].n, ghost); items[3].z = 74; items[3].topf.setAttribute("transform", "translate(0 -74)"); items[3].side.setAttribute("d", wall(items[3], 74)); place(items[3]); }
  else {
  rail.addEventListener("input", () => pick(rail.value - 1));
  let sx = null; land.addEventListener("pointerdown", e => sx = e.clientX); land.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 40) pick(clamp(sel + (e.clientX < sx ? 1 : -1), 0, P.length - 1)); sx = null; }); land.addEventListener("pointercancel", () => sx = null);
  const me = { el: land, size() { const n = W < 620 ? 660 : W < 900 ? 980 : 1500; if (n !== vw || !svg.dataset.v) { vw = n; svg.dataset.v = 1; svg.setAttribute("viewBox", n < 1400 ? `0 60 ${n} 600` : "0 50 1500 610"); if (sel >= 0) pick(sel); } }, run(y) { const s = y + VH > me.top + me.h * .45; if (s !== seen) { seen = s; go(); } } };
  watchers.push(me); pick(3);
  }
}

/* ---------- Walk through Mafaz ---------- */
if ($("#rooms")) {
  const list = $("#rooms"), slides = $$(".room", list), spots = $$(".spot"), dot = $(".route circle"), way = $(".route path"), ids = slides.map(s => s.dataset.room);
  const len = way.getTotalLength(), at = [.015, .13, .24, .34, .475, .555, .645, .715, .775, .865, .945, 1];
  let d = 0, dTo = 0, mv = false, lt = 0;
  const put = () => { const q = way.getPointAtLength(d * len); dot.setAttribute("cx", q.x); dot.setAttribute("cy", q.y); };
  const step = t => { const dt = Math.min(.05, (t - lt) / 1000); lt = t; d = calm || Math.abs(dTo - d) < .001 ? dTo : d + (dTo - d) * (1 - Math.exp(-dt * 7)); put(); if (d !== dTo) requestAnimationFrame(step); else mv = false; };
  const go = link(list, null, i => { spots.forEach(s => { const on = s.dataset.room === ids[i]; s.classList.toggle("on", on); s.setAttribute("aria-pressed", on); }); dTo = at[i]; if (!mv) { mv = true; lt = performance.now(); requestAnimationFrame(step); } });
  put();
  spots.forEach(s => s.onclick = () => go(ids.indexOf(s.dataset.room)));
  list.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (!b) return; const r = D.rooms.find(r => r.id === b.dataset.open); openView(r.photos.map(q => ({ photo: q[0], name: r.name })), 0); });
  list.addEventListener("keydown", e => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; e.preventDefault(); const w = slides[1].offsetLeft - slides[0].offsetLeft; go(clamp(Math.round(list.scrollLeft / w) + (e.key === "ArrowRight" ? 1 : -1), 0, slides.length - 1)); });
}

/* ---------- the staircase from the logo ---------- */
if ($(".stairs")) {
  const box = $(".stairs"), svg = $(".stair"), steps = $$(".step");
  const ns = "http://www.w3.org/2000/svg"; let sunDot, curve = [], H = 0;
  function draw() {
    const w = box.clientWidth, h = H = box.clientHeight, small = W <= 860; if (!w) return;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    const cx = small ? w * .175 : w * .5, amp = small ? w * .055 : w * .075, wide = small ? w * .17 : Math.min(w * .15, 200), turns = 2.5;
    const X = t => cx + Math.sin(t * Math.PI * 2 * turns + .6) * amp * (.35 + t * .65), Wd = t => wide * (.05 + .95 * Math.pow(t, .72)), slope = t => Math.cos(t * Math.PI * 2 * turns + .6);
    const n = 160, lft = [], rgt = [], blk = []; curve = [];
    for (let i = 0; i <= n; i++) { const t = i / n, x = X(t), ww = Wd(t), y = t * h; lft.push([x - ww / 2, y]); rgt.push([x + ww / 2, y]); blk.push([x - ww / 2 - ww * (.34 + .26 * slope(t)), y]); curve.push([x, y]); }
    const poly = (a, b) => "M" + a.map(q => q.map(v => v.toFixed(1)).join(" ")).join("L") + "L" + b.slice().reverse().map(q => q.map(v => v.toFixed(1)).join(" ")).join("L") + "Z";
    let rungs = "", y = 10; while (y < h - 8) { const t = y / h, x = X(t), ww = Wd(t) / 2, k = slope(t) * ww * .22; rungs += `M${(x - ww).toFixed(1)} ${(y + k).toFixed(1)}L${(x + ww).toFixed(1)} ${(y - k).toFixed(1)}`; y += 10 + Wd(t) * .3; }
    svg.innerHTML = `<path d="${poly(blk, lft)}" fill="#141414"/><path d="${poly(lft, rgt)}" fill="#efdcb2" stroke="#141414" stroke-width="2"/><path d="${rungs}" stroke="#141414" stroke-width="${small ? 2.5 : 4}"/>`;
    sunDot = document.createElementNS(ns, "circle"); sunDot.setAttribute("r", small ? 13 : 24); sunDot.setAttribute("fill", "#db0a0a"); svg.append(sunDot);
  }
  const me = { el: box, size: draw, run(y) { const t = clamp((y + VH * .55 - me.top) / me.h, .004, .996), i = t * 160, a = curve[i | 0], b = curve[Math.min(160, (i | 0) + 1)], f = i % 1; if (a) sunDot.setAttribute("transform", `translate(${mix(a[0], b[0], f)} ${mix(a[1], b[1], f)})`); } };
  watchers.push(me);
}

/* ---------- contact ---------- */
$("#ask")?.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target, v = n => f[n].value.trim(), err = $("#f-err");
  if (!v("name")) { err.textContent = "Please add your name so we know who is writing."; f.name.focus(); return; }
  err.textContent = "";
  const url = wa([`Hello Meridian, this is ${v("name")}.`, `I am planning: ${v("what")}.`, v("where") && `Place: ${v("where")}.`, v("more")].filter(Boolean).join("\n"));
  if (!window.open(url, "_blank", "noopener")) { /* noopener returns null even when it works */ }
});

/* ---------- drawing and finished house, side by side ---------- */
$$("[data-compare]").forEach(box => {
  const win = $(".cmp-win", box), inn = $(".cmp-in", box), line = $("i", box), r = $("input", box);
  const set = () => { const v = r.value; win.style.transform = `translate3d(${v}%,0,0)`; inn.style.transform = `translate3d(${-v}%,0,0)`; line.style.transform = `translate3d(${v / 100 * box.clientWidth}px,0,0)`; };
  r.addEventListener("input", set); new ResizeObserver(set).observe(box);
});

/* ---------- photo wall and single sheets ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-room-photo],[data-single]"); if (!b) return;
  if (b.dataset.single) { openView([{ src: b.dataset.single, name: b.dataset.name }], 0); return; }
  const r = D.rooms.find(r => r.id === b.dataset.roomPhoto); openView(r.photos.map(q => ({ photo: q[0], name: r.name })), +b.dataset.at);
});
const chips = $(".chips");
if (chips) {
  const links = $$("a", chips), io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => { const on = a.hash === "#" + e.target.id; a.classList.toggle("on", on); if (on) chips.scrollTo({ left: a.offsetLeft - chips.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? "auto" : "smooth" }); }); }), { rootMargin: "-30% 0px -65% 0px" });
  $$(".wall").forEach(w => io.observe(w));
}

measure(); addEventListener("load", measure); document.fonts?.ready.then(measure);
new ResizeObserver(() => { clearTimeout(rs); rs = setTimeout(measure, 120); }).observe($("main"));
  /* plots page: the list follows the same "sold" setting as the map */
  document.querySelectorAll(".plot-list a[data-plot]").forEach(a => { const p = window.MERIDIAN.plots[a.dataset.plot - 1]; if (p && p.status === "sold") { const t = document.createElement("span"); t.textContent = "Sold"; a.closest("li").classList.add("gone"); a.replaceWith(t); } });
})();
