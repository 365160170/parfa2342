# App de perfumes (streaming) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `D:\Mi colección de perfumes.html` as an installable, offline, streaming-style catalog app in `D:\perfum`, ready for GitHub Pages.

**Architecture:** Static site, no build. ES modules: pure data (`js/data.js`) and pure scoring (`js/score.js`, tested with `node --test`), a weather module, and one UI module that renders four hash-routed views plus a bottom sheet. A service worker caches the shell and art for offline use.

**Tech Stack:** HTML, CSS, vanilla JS (ES modules), Open-Meteo API, Service Worker + Web App Manifest, Node 24 test runner (dev only).

**Spec:** `docs/superpowers/specs/2026-12-17-perfumes-app-design.md` (product truth: `PRODUCT.md`; visual contract: `.impeccable/surfaces/index-html.md`; chosen sketch: `.impeccable/mocks/decision/challenger-streaming.html`; craft bar: `.impeccable/reference/streaming-*.png`).

## Global Constraints

- Static files only; every path relative (`./`), so it runs from `https://<user>.github.io/<repo>/`.
- Language `es-MX`; all UI copy in Spanish.
- Removed: usage log, ratings, duration, rotation, export/import. Kept: favorites in `localStorage` key `perfumes-favorites-v2` (same key as the original, so nothing is lost).
- Copy kept verbatim in meaning: affinity is "afinidad estimada"; "no es una probabilidad de cumplidos"; "Las recomendaciones son orientativas".
- No store product images, no brand logos/bottles in art.
- Weather cutoffs: frío < 17 °C, templado 17–25 °C, calor > 25 °C. Aguascalientes coords 21.8818, -102.2916.
- AA contrast, 44 px targets, `prefers-reduced-motion`, works at 200 % zoom. Icons are inline SVG, never emoji.
- Dark world: ground ~#0b0e13, surfaces ~#151922 / #1f2430, text ~#e6e6e8 / #a4a9b3; perfume accent paints focus border and hero wash. Condensed uppercase display + quiet sans (fonts self-hosted WOFF2, < 200 KB total, `font-display: swap`).
- No kicker/eyebrow labels above headings; no gradient text; no glass decoration.

## Review Focus

1. **Offline first open after install** (no network): app must render with month-based weather and cached art, never a blank screen. → Task 5 test step.
2. **Weather fetch fails or is slow** (timeout 4 s, HTTP error, bad JSON): fall back silently to month estimate and show "Clima estimado" — never block the recommendation. → Task 3 tests.
3. **Gym occasion**: only nautica/verano/sueno are eligible and dose is "0–1". → Task 2 tests.
4. **Search with accents/no match** ("layton", "LÁVANDA", "zzz") → normalized match; empty state "No hay perfumes que coincidan." → Task 4 manual check.
5. **Corrupt favorites in localStorage** (non-JSON, non-array, unknown ids) → treated as empty / filtered, no crash. → Task 4 step.

---

### Task 1: Repo scaffold and data module

**Files:**
- Create: `js/data.js`, `.gitignore`, `tests/data.test.mjs`, `package.json` (only `{"type":"module","private":true,"scripts":{"test":"node --test tests/"}}`)

**Interfaces:**
- Produces: `export const PERFUMES` (array, the 13 objects from the original `P`, same fields: `id,name,brand,ref,ml,family,notes,profile,season,weather[3],time[2],sweet,fresh,accent,use,spray,months,mtype,url`, plus `art: "./art/<id>.webp"`); `export const DETAILS` (original `detail` object); `export const OCCASIONS` (original `O`, as `{id,label,ids}` objects); `export const MONTHS = ["Ene",…,"Dic"]`; `export const byId(id) -> perfume|undefined`.

- [ ] **Step 1:** `git init`, `.gitignore` with `.superpowers/`, `.impeccable/tmp/`, `.impeccable/mocks/`, `.impeccable/review/`, `node_modules/`.
- [ ] **Step 2: Write failing test** `tests/data.test.mjs`: `PERFUMES.length === 13`; every `OCCASIONS[*].ids` resolves with `byId`; every perfume has a `DETAILS` entry; ids unique.
- [ ] **Step 3:** Run `npm test` → FAIL (module missing).
- [ ] **Step 4:** Copy data verbatim from `D:\Mi colección de perfumes.html` lines 43–89 into `js/data.js` with the shapes above.
- [ ] **Step 5:** `npm test` → PASS. Commit `feat: datos de la colección`.

### Task 2: Scoring module

**Files:** Create `js/score.js`, `tests/score.test.mjs`

**Interfaces:**
- Consumes: Task 1 exports.
- Produces:
  - `rank(ctx) -> Array<{p, score, pct, why: string[], clim}>` sorted desc. `ctx = {occasion, weather:'cold'|'mild'|'hot', moment:'day'|'night', impact, space, scent}`.
  - `dose(p, ctx) -> string`
  - `weatherBucket(tempC: number) -> 'cold'|'mild'|'hot'`
  - `monthWeather(date: Date) -> 'cold'|'mild'|'hot'` (Dec/Jan/Feb cold; Apr–Sep hot; else mild)
  - `defaultMoment(date: Date) -> 'day'|'night'` (6 ≤ h < 18 → day)

Algorithm = original `rank()` (lines 112–124) **minus** `personal` and `rotate` terms and their `max` contributions and `why` lines:
`occ = i<0 ? 0 : max(2, 12 - i*1.1)`, `score = occ + clim*3 + tm*1.2 + fit + scent + room - penalty`, `max = 12+15+6 + (impact?7) + (style?6) + (close?10 : outdoor?4 : 0)`, `pct = clamp(round(score/max*100), 0, 100)`; gym pool = occasion ids only.

- [ ] **Step 1: Failing tests:**
  - `rank({occasion:'dinner',weather:'cold',moment:'night',impact:'any',space:'any',scent:'any'})[0].p.id === 'layton'` and `.pct === 100`
  - gym + hot + day → every result id ∈ `['nautica','verano','sueno']`, `[0].p.id === 'nautica'`
  - `dose(byId('nautica'), {occasion:'gym',…}) === '0–1'`; `dose(byId('porte'), {weather:'hot',space:'any',occasion:'date'}) === '1–2'`; `dose(byId('porte'), {weather:'cold',space:'any',occasion:'date'}) === '2–3'`
  - `weatherBucket(16.9)==='cold'`, `weatherBucket(17)==='mild'`, `weatherBucket(25)==='mild'`, `weatherBucket(25.1)==='hot'`
  - `monthWeather(new Date(2026,0,5))==='cold'`, `(…,5,…)==='hot'`, `(…,9,…)==='mild'`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implement in `js/score.js`.
- [ ] **Step 4:** `npm test` → PASS. Commit `feat: puntaje de recomendación`.

### Task 3: Weather module

**Files:** Create `js/weather.js`, `tests/weather.test.mjs`

**Interfaces:**
- Produces: `getWeather({fetchImpl = fetch, now = new Date(), timeoutMs = 4000} = {}) -> Promise<{bucket, tempC: number|null, source: 'api'|'estimate'}>`.
  URL: `https://api.open-meteo.com/v1/forecast?latitude=21.8818&longitude=-102.2916&current=temperature_2m&timezone=America%2FMexico_City`. Reads `current.temperature_2m`. Any error/timeout/non-number → `{bucket: monthWeather(now), tempC: null, source:'estimate'}`.

- [ ] **Step 1: Failing tests** with a fake `fetchImpl`: 14.2 → `{bucket:'cold',tempC:14.2,source:'api'}`; rejects → estimate; `{ok:false}` → estimate; json without temperature → estimate; never-resolving fetch with `timeoutMs:10` → estimate.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implement (AbortController). **Step 4:** PASS. Commit `feat: clima automático`.

### Task 4: App shell, views and styles

**Files:** Create `index.html`, `css/app.css`, `js/app.js`, `fonts/*.woff2`, `icons/*.svg` inline in HTML

**Interfaces:**
- Consumes: Tasks 1–3.
- Produces: hash routes `#hoy` (default), `#coleccion`, `#comparar`, `#guia`, `#perfume/<id>` (opens sheet over current view). `localStorage` keys: `perfumes-favorites-v2` (array of ids), `perfumes-ctx-v1` (last `{occasion,impact,space,scent}`).

Load and follow `impeccable` craft floor + `web-typography` before writing CSS. Match the chosen sketch's arrangement at 390×844; desktop ≥ 900 px uses a left rail instead of the bottom bar.

- [ ] **Step 1: Hoy** — top line (weather label + temp or "Clima estimado", moment toggle Día/Noche), hero (art full-bleed fading to ground, name, `pct% afinidad estimada · profile · dose atomizaciones`, buttons "Ver ficha" / "Comparar top 3"), occasion chip rail (14 occasions, horizontal scroll-snap), "Ajustar" button → sheet with impact/space/scent selects + reasons list (`why`) + "Ten en cuenta: avoid", rows: "También para esta salida" (rank 2–7), "Favoritos" (if any), then 3 rows for other occasions relevant to the current weather. Focus/hover on a tile: scale up, reveal name + pct + family, row siblings dim (signature move); reduced motion → no scale, border only.
- [ ] **Step 2: Colección** — search (normalized, accents ignored), filter chips (Todos, Aromante, De marca, Frío, Calor, Todo el año, Regalos 30 ml, Favoritos), poster grid 2 cols mobile / 4–5 desktop, empty state text.
- [ ] **Step 3: Ficha sheet** — art, name, brand · "Inspirado en ref" (Aromante except eclipse), season · family, notes, depth, use, cell meters (■■■■□) for dulzura/frescura/intensidad, "Evitar", spray, favorite toggle (aria-pressed), source link. Esc / backdrop / swipe-down closes; focus trapped and restored.
- [ ] **Step 4: Comparar** — three selects (third optional "Ninguno"), table of rows from the spec; "Comparar top 3" fills them from `rank()`.
- [ ] **Step 5: Guía** — occasion table (first + alternative), 12-month calendar (cold/hot/all colors with legend), "Antes de aplicar" and "Variantes por confirmar" notes, sources list.
- [ ] **Step 6:** Favorites load guards: `JSON.parse` in try/catch, non-array → `[]`, filter unknown ids.
- [ ] **Step 7: Verify** — serve `python -m http.server 8080` in `D:\perfum`, open in browser pane at 390×844 and desktop; check each route, sheet open/close, keyboard focus, search "LÁVANDA" finds lavender perfumes, "zzz" shows empty state, corrupt `localStorage['perfumes-favorites-v2']='x'` reload → no crash. Run `impeccable detect --json` on changed files and fix mechanical findings.
- [ ] **Step 8:** Commit `feat: app estilo streaming`.

### Task 5: PWA (manifest + service worker)

**Files:** Create `manifest.webmanifest`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png`, `icons/maskable-512.png`; modify `index.html` head.

- Manifest: `name` "¿Qué perfume me pongo hoy?", `short_name` "Perfumes", `start_url` "./#hoy", `scope` "./", `display` "standalone", `background_color`/`theme_color` = ground.
- SW: versioned cache `perfumes-v1`; precache shell (html, css, js, fonts, icons, art); cache-first for same-origin, network-only for Open-Meteo; delete old caches on activate.

- [ ] **Step 1:** Implement and register (`navigator.serviceWorker.register('./sw.js')`).
- [ ] **Step 2: Verify offline** — load once, then in DevTools/JS set offline (or stop server and reload from cache): app renders, "Clima estimado", art visible. Lighthouse-style check: manifest parsed, installable.
- [ ] **Step 3:** Commit `feat: instalable y sin internet`.

### Task 6: Artwork (13 ambient images)

**Files:** Create `art/<id>.webp` (600×900, ≤ 120 KB each) and `art/<id>.webp.json` (prompt + model + date).

- [ ] **Step 1:** Check generator credits/cost; **ask user to confirm the spend** before generating.
- [ ] **Step 2:** One prompt per perfume from its notes/profile: scene only, no bottle, no text, no logo, portrait 2:3, dark-friendly, accent hue matching `accent`. Same lighting/grade across all 13 for consistency.
- [ ] **Step 3:** Convert/compress with ffmpeg to WebP; write sidecars; run `impeccable embed-prompt --scan art`.
- [ ] **Step 4:** Bump SW cache to `perfumes-v2`; verify every tile and hero shows its art. Commit `feat: arte de cada perfume`.

### Task 7: Finish review and publish

- [ ] **Step 1:** `impeccable first-viewport` capture (desktop + mobile) into `.impeccable/review/`; spawn `impeccable-finish-reviewer`; apply its fixes in one batch.
- [ ] **Step 2:** Spawn `impeccable-documenter` → `DESIGN.md` + `.impeccable/design.json`.
- [ ] **Step 3:** `npm test` all green. Commit.
- [ ] **Step 4:** **Ask user** for GitHub username/repo and permission; then create repo, push, enable Pages (branch `main`, root). Verify the live URL loads and installs.
