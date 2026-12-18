import { PERFUMES, DETAILS, OCCASIONS, MONTHS, byId } from "./data.js";
import { rank, dose, monthWeather, defaultMoment, occasionById } from "./score.js";
import { getWeather } from "./weather.js";

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const touch = matchMedia("(hover: none)");

const W_LABEL = { cold: "Frío", mild: "Templado", hot: "Calor" };
const CHOICES = {
  weatherMode: [["auto", "Automático"], ["cold", "Frío · <17 °C"], ["mild", "Templado · 17–25 °C"], ["hot", "Calor · >25 °C"]],
  impact: [["any", "Sin preferencia"], ["clean", "Fresco y limpio"], ["elegant", "Elegante"], ["seductive", "Seductor"], ["bold", "Llamar la atención"], ["casual", "Relajado"]],
  space: [["any", "Cualquiera"], ["close", "Interior pequeño"], ["large", "Interior amplio"], ["outdoor", "Exterior / terraza"]],
  scent: [["any", "Cualquiera"], ["sweet", "Dulce"], ["fresh", "Fresco / cítrico"], ["spicy", "Especiado / amaderado"], ["tropical", "Tropical / acuático"]]
};
const FILTERS = [["all", "Todos"], ["aromante", "Aromante"], ["brand", "De marca"], ["cold", "Frío"], ["hot", "Calor"], ["versatile", "Todo el año"], ["gift", "Regalos 30 ml"], ["favorite", "Favoritos"]];

// --- Estado guardado (con protección ante datos corruptos) ---
function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
function save(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* modo privado: solo esta sesión */ } }

let favorites = load("perfumes-favorites-v2", []);
favorites = Array.isArray(favorites) ? favorites.filter(id => byId(id)) : [];
const saved = load("perfumes-ctx-v1", {});
const pick = (field, v) => CHOICES[field]?.some(([k]) => k === v) ? v : "any";
const now = new Date();
const ctx = {
  occasion: OCCASIONS.some(o => o.id === saved?.occasion) ? saved.occasion : "daily",
  impact: pick("impact", saved?.impact), space: pick("space", saved?.space), scent: pick("scent", saved?.scent),
  weatherMode: "auto", weather: monthWeather(now), moment: defaultMoment(now)
};
let wx = { bucket: ctx.weather, tempC: null, source: "estimate" };
let filter = "all", lastView = "hoy";

const persistCtx = () => save("perfumes-ctx-v1", { occasion: ctx.occasion, impact: ctx.impact, space: ctx.space, scent: ctx.scent });
const toggleFav = id => { favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id]; save("perfumes-favorites-v2", favorites); };

// --- Piezas ---
const cells = (v, label) => `<span class="cells" role="img" aria-label="${label} ${v} de 5">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= v ? "on" : ""}"></i>`).join("")}</span>`;
const artImg = p => `<img src="${p.art}" alt="" loading="lazy" decoding="async" data-art>`;
function tile(p, { pct, brand } = {}) {
  const fav = favorites.includes(p.id);
  return `<a class="tile" href="#perfume/${p.id}" style="--acc:${p.accent}" aria-label="${esc(p.name)}${pct != null ? `, ${pct}% de afinidad` : ""}">${artImg(p)}
    ${brand && fav ? `<span class="fav-mark" aria-hidden="true"><svg><use href="#i-star"/></svg></span>` : ""}
    <span class="tile-poster" aria-hidden="true" style="--pw:${Math.max(...p.name.split(" ").map(w => w.length))}">${esc(p.name)}</span>
    <span class="tile-info"><span class="tile-name">${esc(p.name)}</span>
    ${pct != null ? `<span class="tile-pct">${pct}%</span>` : ""}
    ${brand ? `<span class="tile-brand">${esc(p.brand)}</span>` : ""}
    <span class="tile-more">${esc(p.family)} · ${esc(p.notes)}</span></span></a>`;
}

// --- Hoy ---
function wxLabel() {
  if (ctx.weatherMode !== "auto") return `${W_LABEL[ctx.weather]} · manual`;
  return wx.source === "api" ? `${Math.round(wx.tempC)} °C · ${W_LABEL[wx.bucket]}` : `${W_LABEL[wx.bucket]} · estimado`;
}
function otherOccasions() {
  const pref = ctx.weather === "hot" ? ["summerdate", "vacation", "work", "party", "friends"] : ["date", "party", "work", "friends", "dinner"];
  return pref.filter(id => id !== ctx.occasion).slice(0, 3).map(occasionById);
}
function renderToday() {
  const list = rank(ctx), top = list[0], p = top.p, o = occasionById(ctx.occasion);
  document.documentElement.style.setProperty("--acc", p.accent);
  $("hero").style.setProperty("--acc", p.accent);
  const art = $("hero-art");
  art.classList.remove("has-art"); art.style.backgroundImage = "";
  art.innerHTML = `<span class="hero-poster">${esc(p.name.split(" ").join("\n"))}</span>`;
  const img = new Image();
  img.onload = () => { if ($("hero-name").textContent !== p.name) return; art.style.backgroundImage = `url("${p.art}")`; art.classList.add("has-art"); };
  img.src = p.art;
  $("hero-name").textContent = p.name;
  $("hero-meta").innerHTML = `<strong>${top.pct}%</strong> afinidad estimada · ${esc(p.profile)} · <strong>${dose(p, ctx)}</strong> atomizaciones`;
  $("hero-open").href = `#perfume/${p.id}`;
  $("wx-label").textContent = wxLabel();
  document.querySelectorAll("[data-moment]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.moment === ctx.moment)));
  $("occ-rail").innerHTML = OCCASIONS.map(x => `<button type="button" class="chip" role="radio" aria-checked="${x.id === o.id}" data-occasion="${x.id}">${esc(x.label)}</button>`).join("");
  $("tune-dot").hidden = ctx.weatherMode === "auto" && ctx.impact === "any" && ctx.space === "any" && ctx.scent === "any";

  const rows = [`<div class="row"><div class="row-head"><h2 class="row-title">También para ${esc(o.label.toLowerCase())}</h2></div><div class="rail tiles">${list.slice(1, 8).map(x => tile(x.p, { pct: x.pct })).join("")}</div></div>`];
  const favs = list.filter(x => favorites.includes(x.p.id));
  if (favs.length) rows.push(`<div class="row"><div class="row-head"><h2 class="row-title">Tus favoritos</h2></div><div class="rail tiles">${favs.map(x => tile(x.p, { pct: x.pct })).join("")}</div></div>`);
  for (const oc of otherOccasions()) {
    const r = rank({ ...ctx, occasion: oc.id }).slice(0, 6);
    rows.push(`<div class="row"><div class="row-head"><h2 class="row-title">${esc(oc.label)}</h2><button type="button" data-occasion="${oc.id}">Usar esta ocasión</button></div><div class="rail tiles">${r.map(x => tile(x.p, { pct: x.pct })).join("")}</div></div>`);
  }
  $("rows").innerHTML = rows.join("");
  markFocus();
}
function updateToday() {
  if (document.startViewTransition && !reduced.matches && !$("view-hoy").hidden) return document.startViewTransition(renderToday).updateCallbackDone;
  renderToday();
}

// Los render reemplazan nodos con innerHTML: devolver el foco al equivalente nuevo.
const FOCUS_ATTRS = ["data-occasion", "data-moment", "data-filter", "data-set", "data-fav", "href"];
const focusKey = el => { const a = FOCUS_ATTRS.find(n => el?.hasAttribute?.(n)); return a && `[${a}="${CSS.escape(el.getAttribute(a))}"]`; };
// shortcut: si el mismo perfume sale en varias filas, vuelve a la primera coincidencia.
function refocus(key, scope = document) {
  if (key && !document.activeElement?.matches?.(key)) scope.querySelector(key)?.focus({ preventScroll: true });
}
let sheetOpener = null;

// Movimiento firma en touch: la tarjeta alineada al inicio de cada fila queda enfocada.
function markFocus() {
  if (!touch.matches) { document.querySelector("#rows .tiles .tile")?.classList.add("is-focus"); return; }
  document.querySelectorAll("#rows .tiles").forEach(rail => {
    const left = rail.getBoundingClientRect().left + 16;
    let best = null, d = Infinity;
    for (const t of rail.children) { const dd = Math.abs(t.getBoundingClientRect().left - left); if (dd < d) { d = dd; best = t; } }
    for (const t of rail.children) t.classList.toggle("is-focus", t === best);
  });
}

// --- Ajustar ---
function renderTune() {
  document.querySelectorAll("#tune-sheet [data-field]").forEach(box => {
    const f = box.dataset.field;
    box.innerHTML = CHOICES[f].map(([k, l]) => `<button type="button" class="chip" aria-pressed="${ctx[f] === k}" data-set="${f}:${k}">${l}</button>`).join("");
  });
}

// --- Colección ---
function renderCollection() {
  $("filters").innerHTML = FILTERS.map(([k, l]) => `<button type="button" class="chip" aria-pressed="${filter === k}" data-filter="${k}">${l}</button>`).join("");
  const q = norm($("search").value.trim());
  const test = { all: () => true, aromante: p => p.brand === "Aromante", brand: p => p.brand !== "Aromante", cold: p => p.weather[0] >= 4, hot: p => p.weather[2] >= 4, versatile: p => p.mtype === "all", gift: p => p.ml === "30 ml", favorite: p => favorites.includes(p.id) }[filter];
  const ps = PERFUMES.filter(p => test(p) && norm([p.name, p.brand, p.ref, p.notes, p.profile, p.use, p.family].join(" ")).includes(q));
  $("count").textContent = `${PERFUMES.length} fragancias · ${PERFUMES.filter(p => p.brand === "Aromante").length} Aromante · ${PERFUMES.filter(p => p.brand !== "Aromante").length} de marca`;
  $("grid").innerHTML = ps.length ? ps.map(p => tile(p, { brand: true })).join("") : `<p class="empty">No hay perfumes que coincidan.</p>`;
}

// --- Comparar ---
function initCompare() {
  const opts = PERFUMES.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  $("comp1").innerHTML = opts; $("comp2").innerHTML = opts; $("comp3").innerHTML = `<option value="">Ninguno</option>${opts}`;
  const top = rank(ctx); ["comp1", "comp2", "comp3"].forEach((id, i) => $(id).value = top[i].p.id);
}
function renderCompare() {
  const ps = [...new Set(["comp1", "comp2", "comp3"].map(id => $(id).value).filter(Boolean))].map(byId);
  const r = rank(ctx);
  const rows = [
    ["Referencia", p => esc(p.ref)],
    ["Afinidad con tu salida", p => { const x = r.find(t => t.p.id === p.id); return x ? `${x.pct}%` : "No apto para esta ocasión"; }],
    ["Familia", p => esc(p.family)], ["Notas", p => esc(p.notes)],
    ["Dulzura", p => cells(p.sweet, "Dulzura")], ["Frescura", p => cells(p.fresh, "Frescura")], ["Intensidad", p => cells(DETAILS[p.id].strength, "Intensidad")],
    ["Clima", p => esc(p.season)], ["Mejor para", p => esc(p.use)], ["Atomizaciones", p => dose(p, ctx)], ["Cuándo elegir otro", p => esc(DETAILS[p.id].avoid)]
  ];
  $("comparison").innerHTML = `<table class="compare"><thead><tr><td></td>${ps.map(p => `<th scope="col" style="--c:${p.accent}">${esc(p.name)}</th>`).join("")}</tr></thead><tbody>${rows.map(([n, f]) => `<tr><th scope="row">${n}</th>${ps.map(p => `<td>${f(p)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}

// --- Guía ---
function renderGuide() {
  $("occ-table").innerHTML = OCCASIONS.map(o => `<tr><td>${esc(o.label)}</td><td><a href="#perfume/${o.ids[0]}">${esc(byId(o.ids[0]).name)}</a></td><td><a href="#perfume/${o.ids[1]}">${esc(byId(o.ids[1]).name)}</a></td></tr>`).join("");
  $("cal-head").innerHTML = `<th scope="col">Perfume</th>${MONTHS.map(m => `<th scope="col">${m}</th>`).join("")}`;
  $("cal-body").innerHTML = PERFUMES.map(p => `<tr><th scope="row">${esc(p.name)}</th>${MONTHS.map((m, i) => { const on = p.months.includes(i); return `<td><span class="m ${on ? p.mtype : ""}" role="img" aria-label="${m}: ${on ? "recomendado" : "fuera de temporada"}"></span></td>`; }).join("")}</tr>`).join("");
  $("sources").innerHTML = PERFUMES.map(p => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`).join("");
}

// --- Ficha ---
function renderSheet(p) {
  const d = DETAILS[p.id], x = rank(ctx).find(t => t.p.id === p.id), fav = favorites.includes(p.id);
  const inspired = p.brand === "Aromante" && p.id !== "eclipse" ? "Inspirado en " : "";
  $("sheet").style.setProperty("--acc", p.accent);
  $("sheet-body").innerHTML = `
    <div class="sheet-art" style="background-image:url('${p.art}')"><button class="icon-btn" type="button" data-close aria-label="Cerrar"><svg><use href="#i-close"/></svg></button></div>
    <div class="sheet-title"><h2 id="sheet-title">${esc(p.name)}</h2><p>${esc(p.brand)}${p.ml ? ` · ${p.ml}` : ""} · ${inspired}${esc(p.ref)}</p></div>
    ${x ? `<div class="sheet-sec"><h3>Para ${esc(occasionById(ctx.occasion).label.toLowerCase())}: ${x.pct}% afinidad estimada</h3><ul>${x.why.map(w => `<li>${w}</li>`).join("")}</ul></div>` : ""}
    <div class="sheet-sec"><h3>${esc(p.season)} · ${esc(p.family)}</h3><p>${esc(p.notes)}. ${esc(d.depth)}</p></div>
    <div class="sheet-sec"><dl class="facts">
      <dt>Dulzura</dt><dd>${cells(p.sweet, "Dulzura")}</dd><dt>Frescura</dt><dd>${cells(p.fresh, "Frescura")}</dd><dt>Intensidad</dt><dd>${cells(d.strength, "Intensidad")}</dd>
      <dt>Atomizaciones</dt><dd><strong>${dose(p, ctx)}</strong> para empezar</dd></dl></div>
    <div class="sheet-sec"><h3>Mejor para</h3><p>${esc(p.profile)}. ${esc(p.use)}</p></div>
    <div class="sheet-sec"><h3>Evitar</h3><p>${esc(d.avoid)}</p></div>
    <div class="sheet-actions"><button type="button" class="btn btn-quiet fav-btn" data-fav="${p.id}" aria-pressed="${fav}"><svg><use href="#i-star"/></svg>${fav ? "Favorito" : "Marcar favorito"}</button>
    <a class="btn btn-quiet" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Fuente</a></div>`;
}

// --- Rutas ---
const VIEWS = ["hoy", "coleccion", "comparar", "guia"];
function route() {
  const h = location.hash.slice(1) || "hoy";
  if (h.startsWith("perfume/")) {
    const p = byId(h.slice(8));
    if (!p) return location.replace(`#${lastView}`);
    renderSheet(p);
    if (!$("sheet").open) { sheetOpener = focusKey(document.activeElement); $("sheet").showModal(); }
    return;
  }
  if ($("sheet").open) $("sheet").close();
  const v = VIEWS.includes(h) ? h : "hoy";
  if (v !== lastView || $(`view-${v}`).hidden) window.scrollTo(0, 0);
  lastView = v;
  VIEWS.forEach(n => $(`view-${n}`).hidden = n !== v);
  document.querySelectorAll("[data-tab]").forEach(a => a.dataset.tab === v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (v === "hoy") renderToday();
  if (v === "coleccion") renderCollection();
  if (v === "comparar") renderCompare();
  if (sheetOpener) { refocus(sheetOpener, $(`view-${v}`)); sheetOpener = null; }
}

// --- Eventos ---
document.addEventListener("click", e => {
  const t = e.target.closest("[data-occasion],[data-moment],[data-filter],[data-set],[data-fav],[data-close]");
  if (!t) return;
  const key = document.activeElement === t ? focusKey(t) : null;
  let done;
  if (t.dataset.occasion) { ctx.occasion = t.dataset.occasion; persistCtx(); done = updateToday(); if (t.closest(".row-head")) window.scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" }); }
  else if (t.dataset.moment) { ctx.moment = t.dataset.moment; done = updateToday(); }
  else if (t.dataset.filter) { filter = t.dataset.filter; renderCollection(); }
  else if (t.dataset.set) {
    const [f, v] = t.dataset.set.split(":"); ctx[f] = v;
    if (f === "weatherMode") ctx.weather = v === "auto" ? wx.bucket : v;
    persistCtx(); renderTune(); renderToday();
  }
  else if (t.dataset.fav) { toggleFav(t.dataset.fav); renderSheet(byId(t.dataset.fav)); }
  else if (t.hasAttribute("data-close")) t.closest("dialog").close();
  Promise.resolve(done).then(() => refocus(key));
});
$("wx").addEventListener("click", () => { renderTune(); $("tune-sheet").showModal(); });
$("tune").addEventListener("click", () => { renderTune(); $("tune-sheet").showModal(); });
$("hero-compare").addEventListener("click", () => { const top = rank(ctx); ["comp1", "comp2", "comp3"].forEach((id, i) => $(id).value = top[i].p.id); location.hash = "#comparar"; });
["comp1", "comp2", "comp3"].forEach(id => $(id).addEventListener("change", renderCompare));
$("search").addEventListener("input", renderCollection);
$("sheet").addEventListener("close", () => {
  if (location.hash.startsWith("#perfume/")) return location.replace(`#${lastView}`); // route() re-renderiza y devuelve el foco
  if (lastView === "hoy") renderToday(); else if (lastView === "coleccion") renderCollection();
  refocus(sheetOpener, $(`view-${lastView}`)); sheetOpener = null;
});
for (const d of document.querySelectorAll("dialog")) d.addEventListener("click", e => { if (e.target === d) d.close(); });
document.addEventListener("error", e => { if (e.target.matches?.("img[data-art]")) e.target.remove(); }, true);
const focusTile = t => { for (const s of t.parentElement.children) s.classList.toggle("is-focus", s === t); };
document.addEventListener("pointerover", e => { const t = e.target.closest?.(".tiles .tile"); if (t && e.pointerType === "mouse") focusTile(t); });
document.addEventListener("focusin", e => { const t = e.target.closest?.(".tile"); if (!t?.closest(".tiles")) return; for (const s of t.parentElement.children) s.classList.toggle("is-focus", s === t); });
document.addEventListener("scrollend", e => { if (e.target.classList?.contains("tiles")) markFocus(); }, true);
addEventListener("hashchange", route);

initCompare(); renderGuide(); route();
getWeather().then(w => { wx = w; if (ctx.weatherMode === "auto") ctx.weather = w.bucket; if (!$("view-hoy").hidden) updateToday(); });
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("./sw.js").catch(() => {});
