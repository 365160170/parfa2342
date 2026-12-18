---
name: ¿Qué perfume me pongo hoy?
description: Personal perfume catalog that answers "which one today?" like a streaming home screen.
colors:
  night-ground: "#0b0e13"
  surface-1: "#151922"
  surface-2: "#1f2430"
  surface-3: "#2a3040"
  hairline: "#2a3040"
  cool-white: "#ecedef"
  text-secondary: "#b0b5bf"
  text-tertiary: "#8c929d"
  steel-accent: "#8eaed0"
  favorite-gold: "#f2c14e"
  season-cold: "#7ea3c9"
  season-hot: "#d9a85b"
  season-all: "#86ad8f"
typography:
  display:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "clamp(52px, 15vw, 96px)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 0.95
  title:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  tile-name:
    fontFamily: "Big Shoulders, Arial Narrow, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 0.92
  body:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    fontFeature: "tnum"
  label:
    fontFamily: "Figtree, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.06em"
rounded:
  cell: "2px"
  focus: "4px"
  base: "8px"
  sheet: "16px"
  pill: "99px"
spacing:
  gutter-mobile: "16px"
  gutter-desktop: "40px"
  rail-gap: "8px"
  grid-gap: "12px"
  row-gap: "22px"
  tab-bar: "64px"
  rail-desktop: "96px"
components:
  button-primary:
    backgroundColor: "{colors.cool-white}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.base}"
    padding: "0 20px"
    height: "48px"
  button-quiet:
    backgroundColor: "rgba(236,237,239,.16)"
    textColor: "{colors.cool-white}"
    rounded: "{rounded.base}"
    padding: "0 20px"
    height: "48px"
  chip:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.cool-white}"
    textColor: "{colors.night-ground}"
  tile:
    rounded: "{rounded.base}"
    width: "132px"
  tile-desktop:
    width: "210px"
  search-field:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.cool-white}"
    rounded: "{rounded.base}"
    padding: "0 14px"
    height: "48px"
  sheet:
    backgroundColor: "{colors.surface-1}"
    rounded: "{rounded.sheet}"
  icon-button:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: ¿Qué perfume me pongo hoy?

## Overview

**Creative North Star: "The Night Shelf"**

The collection is presented as a streaming home screen at night. Today's pick is the featured title: a full-bleed wash in that perfume's own colour with its name set huge in condensed caps. Every other bottle waits below in horizontal rows of fixed-ratio poster tiles. The interface around it is a dark, cool, almost colourless stage, so the only saturated colour on screen belongs to the perfumes.

Density is phone-first and glanceable: one answer on open, chips to change the occasion, posters to browse, a bottom sheet for detail. Nothing asks for steps before the recommendation. On desktop the same world widens: the tab bar becomes a left rail and the hero art sits on the right 60% behind a mask fade.

Perfume artwork is pending (see `art/PROMPTS.md`). The designed no-art state is a typographic title card: the tile, hero and sheet header fill with the perfume's accent, and the name is set as a poster in 800 condensed caps tinted a darker mix of the same accent. When a real image loads it replaces the poster; the title card is not a placeholder to hide but the shipping look until art exists.

**Key Characteristics:**
- Near-black blue-neutral ground with three surface steps; cool off-white text.
- Per-perfume accent is the only saturated colour; it paints tiles, hero wash and focus ring.
- Condensed 800 uppercase display for names and row heads, quiet Figtree for everything else.
- 2:3 poster tiles in snap-scrolling rails; focused tile scales up and siblings dim.
- Bottom tab bar on phone, left rail at 900px and above.

## Colors

A cold, desaturated night palette that steps back so each perfume's accent carries the colour.

### Primary
- **Perfume Accent** (per item, injected as `--acc`; default Steel Accent `#8eaed0`): fills each tile, the hero wash and the sheet header in the no-art state; draws the focused tile's 2px ring and the "Ajustar" active dot. The root `--acc` follows today's pick.

### Secondary
- **Favorite Gold** (`#f2c14e`): the filled star on favorited tiles and the pressed favorite button. Nowhere else.

### Tertiary (data only)
- **Season Cold / Hot / All-year** (`#7ea3c9` / `#d9a85b` / `#86ad8f`): the annual calendar cells and their legend. Data encoding, not decoration.

### Neutral
- **Night Ground** (`#0b0e13`): page background, text on light buttons and selected chips, the colour every hero/tile gradient fades into.
- **Surface 1** (`#151922`): chips, search field, selects, table wrappers, sheets.
- **Surface 2** (`#1f2430`): table header cells, row-header column, icon buttons.
- **Surface 3 / Hairline** (`#2a3040`): 1px borders on chips, fields, tables, tab bar; scrollbar thumb; off-season calendar cells.
- **Cool White** (`#ecedef`): primary text, primary button fill, selected chip fill, focus outline.
- **Text Secondary** (`#b0b5bf`): metadata, brand lines, section labels, prose.
- **Text Tertiary** (`#8c929d`): inactive tabs, placeholders, fine print.

### Named Rules
**The Only Colour Rule.** The UI chrome stays neutral. Saturated colour comes from the perfume accent, plus gold for favorites and the three season hues inside the calendar. A new surface does not get its own brand colour.

**The Light Selection Rule.** Selected and primary states invert to Cool White fill with Night Ground text (primary button, selected chip, pressed segment). Selection is never shown by tinting with the accent.

## Typography

**Display Font:** Big Shoulders (with Arial Narrow, sans-serif), self-hosted variable woff2, preloaded.
**Body Font:** Figtree (with system-ui, -apple-system, Segoe UI), self-hosted variable woff2, preloaded.

**Character:** A tall, compressed poster face for names, against a friendly geometric sans that reads small on a phone.

### Hierarchy
- **Display** (800, clamp(52px, 15vw, 96px), 0.86, uppercase, max 12ch): today's pick in the hero. Sheet title uses the same voice at clamp(44px, 12vw, 64px)/0.88.
- **Headline** (800, 44px, 0.95, uppercase): page heads (Mi colección, Comparar, Guía). Sheet head 32px.
- **Title** (800, 26px, 1, uppercase, 0.01em): row heads ("También para…", "Tus favoritos"). Compare column heads use 20px.
- **Tile Name** (800, 22px, 0.92, uppercase): name on a tile when art exists. The no-art poster scales the name to the tile width via container units, capped at 64px, line-height 0.82.
- **Body** (400, 16px, 1.5): prose and sheet text, max 65ch.
- **Meta** (600, 13–15px, tabular numerals): affinity %, brand, counts, chips (15px), tab labels (12px).
- **Label** (700, 12–13px, 0.06em, uppercase): table header cells and sheet section headings. Never placed above a headline as a kicker.

### Named Rules
**The Two Voices Rule.** Big Shoulders 800 uppercase is reserved for perfume names and section/page heads. Everything a user reads as information (numbers, notes, buttons, chips) is Figtree.

**The Tabular Numbers Rule.** Affinity percentages, weather and counts use `font-variant-numeric: tabular-nums`.

## Layout

Single column, phone-first at 390px. Horizontal gutter 16px, 40px at ≥900px. Content sits above a fixed 64px bottom tab bar (plus safe-area inset); at ≥900px the tabs move to a 96px left rail and `main` is offset by it.

- **Hero:** min(46dvh, 420px) on phone, min(72dvh, 640px) on desktop; name and actions anchored to the bottom.
- **Occasion bar:** sticky at top, chip rail scrolls horizontally with proximity snap; fades out with a ground gradient.
- **Rows:** 22px apart; each is a head plus a mandatory-snap rail of tiles, 8px gap.
- **Collection grid:** 2 columns, 12px gap on phone; auto-fill minmax(180px, 1fr) on desktop.
- **Sheets:** bottom sheet up to 640px wide and 92dvh tall on phone; centred modal at 88dvh on desktop.
- Rails hide their scrollbar; touch targets are at least 44px.

## Elevation & Depth

Depth is tonal and photographic, not shadowed. Surfaces separate by the three surface steps and 1px hairlines; the hero and tiles get depth from dark gradients that pull art down into the ground. Translucent bars (tab bar, weather pill, segment) use Night Ground at 74–94% with backdrop blur.

### Shadow Vocabulary
- **Tile hairline** (`box-shadow: 0 0 0 1px rgba(255,255,255,.06)`): resting edge for every tile.
- **Tile focus** (`box-shadow: 0 0 0 2px var(--acc), 0 10px 24px rgba(0,0,0,.45)`): the focused tile only, with scale(1.05).

### Named Rules
**The Lift-On-Focus Rule.** Only a focused tile casts a shadow. Everything else is flat at rest.

## Shapes

One gentle corner (8px) for buttons, tiles, fields, selects and tables; full pills (99px) for chips, the weather control, segments and icon buttons; 16px top corners on sheets. Calendar and rating cells use tiny 2–3px squares. Borders are 1px hairlines. Poster tiles keep a fixed 2:3 ratio.

## Components

### Buttons
- **Shape:** gently rounded (8px), 48px tall, 0 20px padding, Figtree 700 16px.
- **Primary:** Cool White fill, Night Ground text. Hover goes to pure white; active to `#cfd2d8`.
- **Quiet:** translucent white (16%) on whatever is behind it; active 26%.
- **Icon button:** 44px circle on Surface 2; on art it switches to Night Ground at 60%.

### Chips
- **Style:** pill, 44px, Surface 1 fill, hairline border, Text Secondary 15px/600.
- **State:** selected (radio or pressed) inverts to Cool White fill and text in Night Ground. Hover (pointer devices only) lightens the border. Used for occasions, filters and every option in the Ajustar sheet.

### Poster Tile (signature)
- **Shape:** 2:3, 8px corners, 132px wide in rails (210px desktop), fluid in the grid.
- **No-art state:** accent fill with the name as a darker-accent poster at top; the visible name is moved to screen-reader-only so it is not set twice.
- **With art:** cover image under a bottom gradient to 90% ground; name, affinity % and brand sit bottom-left.
- **Focus:** scales to 1.05, gains the accent ring and shadow, reveals family and notes (4-line clamp); siblings in the same rail drop to 55% opacity. Transitions 0.35s on the shared ease.

### Hero
Accent wash with a large right-aligned poster of the name on desktop (hidden under 900px, where the flat accent wash carries it); cross-fades (0.45s) when the occasion changes. Weather pill and Día/Noche segment float top; name, affinity line and two buttons at the bottom.

### Inputs / Fields
- **Search:** 48px, Surface 1, hairline border, 8px corners, search icon in Text Tertiary. Focus-within brightens the border to Text Secondary.
- **Select:** same shell, 16px text to avoid mobile zoom.

### Navigation
Tab bar of four line icons with 12px/600 labels, Text Tertiary at rest; current page goes to Cool White with a heavier stroke. Fixed bottom with blur on phone, vertical 96px rail at ≥900px.

### Sheet
Native `dialog`, Surface 1, slides in from 40px below (0.38s) over a 66% black backdrop. Detail sheet opens with a 300px accent/art header that fades into the surface; content in label-headed sections, ending with quiet favorite and source buttons.

## Do's and Don'ts

### Do:
- **Do** set every perfume element's `--acc` from the perfume's own accent and let tiles, hero and focus ring read it.
- **Do** keep the typographic title card as the no-art state until real artwork lands; the image hides it automatically.
- **Do** invert to Cool White fill with Night Ground text for primary and selected states.
- **Do** keep touch targets at 44px minimum and selects/inputs at 16px.
- **Do** use the shared ease `cubic-bezier(.2,.8,.2,1)` and turn transforms and animations off under reduced motion.

### Don't:
- **Don't** add a UI brand colour or tint chips and buttons with the accent; colour belongs to the perfumes.
- **Don't** put drop shadows on cards, chips or buttons; only the focused tile lifts.
- **Don't** set metadata, numbers or buttons in Big Shoulders.
- **Don't** use store product photos as tile art.
- **Don't** put small uppercase labels above headlines as eyebrows.
