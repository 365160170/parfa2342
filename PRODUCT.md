# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, hosted on GitHub Pages; installable PWA with offline support. Perfume data in a separate data file so adding a perfume means editing a list. (User approved "approach A"; React/Vite and an in-page editor were offered and declined.)

## Users

One person: the owner of the collection. Opens it on the phone while getting ready to go out and wants an answer in seconds. Nobody else uses it, though the URL is public.

## Product Purpose

A personal catalog that answers "which perfume do I wear today?" from the owner's own 13 fragrances (9 Aromante, 4 designer: Versace Eros, Armaf Mandarin Sky, Nautica Voyage, Armaf Club de Nuit Intense Man). Success: open, see the recommendation for today's occasion and weather, go.

## Positioning

Recommends only from bottles the owner actually has, scored by occasion, temperature, time of day, desired impression, space and scent style. Not a store, not a fragrance database.

## Operating Context

- Used in Aguascalientes, Mexico; months/seasons calibrated there. Spanish (es-MX).
- Weather: auto-detect via a free no-key service with manual override; works offline with manual choice.
- Occasions: diario, oficina, cita, cena, fiesta, amigos, cine, negocios, boda, Navidad/posada, Año Nuevo, gimnasio, vacaciones, cita de verano.

## Capabilities and Constraints

Kept: recommender (top pick + 2 alternatives, affinity %, reasons, "evitar" note, starting spray count), collection with filters and search, compare up to 3, occasion guide, annual calendar, sources, favorites (localStorage only).
Removed by user: usage log / history, ratings, duration, rotation priority, export/import.
Affinity % is a comparative estimate, never a compliment probability. Scores, months and spray counts are the owner's own recommendations, not measurements.

## Brand Commitments

None visual. Prior single-file version exists at `D:\Mi colección de perfumes.html` as evidence only. User rejected generic looks: "0 AI slop".

## Evidence on Hand

Perfume data (names, references, notes, families, scores, accents, months) in the prior HTML. No photos of the bottles yet; do not use store product images. Variants of Eros, Nautica and Club de Nuit are unconfirmed.

## Product Principles

1. Answer first: the recommendation is visible on open, with no steps before it.
2. Essentials up front, detail on demand: short cards, full sheet only when asked.
3. Feels like an installed app on the phone: fast, no jank, works offline.
4. Honest numbers: estimates labeled as estimates.

## Accessibility & Inclusion

WCAG AA contrast, 44px touch targets, reduced-motion respected, usable at 200% zoom.
