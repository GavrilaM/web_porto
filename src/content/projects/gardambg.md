---
title: GardaMBG
slug: gardambg
category: Software
year: 2026
order: 1
featured: true
caption: "A two-portal prototype for planning meals and checking kitchen costs."
planning:
  title: Decide where data lives
  decision: I mapped two separate stores. The kitchen saves edits in the browser. The oversight dashboard reads from SQLite through Go, so it can miss those edits.
  anchor: architecture
related:
  slug: genesis
  note: "What happens when food runs short? Follow one traveller through a simulated shortage."
draft: false
demo: false
status: Hackathon MVP
role: Lead Developer
team: Gusti_Mb0ten_Sare
event: DIGDAYA × Hackathon 2026
tags: [Vue 3, Pinia, Go, SQLite]
shortDescription: A dual-portal planning and compliance prototype for Indonesia’s free meal program. Kitchens verify menu cost and nutrition from one ingredient list, flag receipt markups, and target a Go and SQLite oversight API.
repository: https://github.com/GustiMbotenSare/gusti_mboten_sare/tree/overhaul-r2
branch: overhaul-r2
cover:
  src: /work/gardambg/cover-960.webp
  alt: The GardaMBG menu planner against the kitchen backdrop from the prototype.
  responsive: true
gallery:
  - src: /work/gardambg/menu-960.webp
    alt: Three suggested menus with estimated cost per serving, calories and protein.
    caption: The kitchen plans 300 daily servings under an Rp8,000 ingredient cap. Dual evaluation estimates nutrition and price fit from one ingredient table.
    responsive: true
    height: 683
  - src: /work/gardambg/receipt-960.webp
    alt: Simulated receipt extraction with editable quantities, chicken flagged at +50% and an unmapped spice packet awaiting selection.
    caption: Receipt extraction normalizes mixed units against Surabaya prices. Chicken flags at +50% while Bumbu Rempah stays unmapped for manual matching.
    responsive: true
    height: 683
  - src: /work/gardambg/review-960.webp
    alt: Government review dashboard showing its offline fallback banner and a sample vendor record.
    caption: When the Go API is unreachable, the government portal falls back to client-side demo records rather than failing silently.
    responsive: true
    height: 683
---
## One ingredient list, two calculations

I led development of this dual-portal prototype for **Makan Bergizi Gratis (MBG)**. In a school kitchen, menu planning, ingredient purchasing and hygiene checks usually happen in separate spreadsheets, making cost overruns and nutrition gaps hard to trace back to a single decision.

Two separate local datasets power the planner: a 27-item Surabaya market price sheet (`mockSurabayaPrices.json`) and a local composition table (`nutritionTKPI.json`) built around Indonesia’s **TKPI** nutrient basis per 100 g. Because recipes mix kitchen units (`butir` eggs at 55 g, `ikat` greens at 100 g, `paket` defaults, liters, milliliters and kilograms), `unitToGrams()` in `unitConverter.js` normalizes every row into grams before `evaluateIngredient()` in `commodityStore.js` runs both checks at once:

- **Nutrition engine:** scales energy, protein, carbohydrates and fat by `grams / 100`.
- **Cost engine:** derives effective unit cost per gram and compares it against the reference price per gram within the segment cap (`Rp8,000` or `Rp10,000` per serving).

Once a vendor confirms a plan, `menuStore.js` locks it as an immutable snapshot (`deleteMenu()` rejects deletions on locked menus, and edits spawn a new record ID), then multiplies ingredient quantities across the kitchen’s daily portion target (default 300 servings) into a consolidated shopping list.

## Threshold splits and manual recovery

The prototype applies stricter or looser thresholds depending on where a check runs. During menu design, `commodityStore.js` reads per-commodity tolerance bands from JSON: tighter (`10%–12%`) on oil, sugar, milk, beef and eggs, and wider (`15%–25%`) on produce, greens, chilies and spices.

On the receipt screen (`LaporanBelanja.vue`), standalone line validation (`getDeviation()`) and the Go purchase handler both simplify to a **`> 15%`** market threshold. When linked to a locked menu, `varianceRows` tightens further: `> 10%` overspend against plan, `±15%` quantity drift across metric mass or volume units (`isConvertible()`), and `> 15%` market deviation. Unfamiliar lines do not crash matching; when `findByName()` returns `null`, as with `Bumbu Rempah` in Fig. 02, the row stays **Unmapped** for manual commodity selection. A price flag marks a line for review; it never proves wrongdoing on its own.

## Browser state vs. server persistence

All seven **Pinia** stores (`commodity`, `kitchen`, `menu`, `purchase`, `production`, `audit`, `compliance`) run locally in **Vue 3** and persist to `localStorage`, letting a kitchen log daily portions produced versus distributed, track waste cost and inspect permit readiness (`NIB`, `Halal`, `SLHS`, `SPKP`) offline.

On the oversight side, a **Go 1.26** service using **Echo v4** and pure-Go **SQLite** (`modernc.org/sqlite` in `WAL` mode) exposes seven REST routes under `/api/v1` across four tables: `purchases`, `audit_trail`, `compliance_records` and `production_logs`, using idempotent startup `ALTER TABLE` migrations. `GovDashboard.vue` queries `GET /api/v1/dashboard/stats` and switches to a client-side sample record if Go is offline.

## Engineering gaps caught on review

Inspecting the repository commit against live tests exposed three architectural seams worth documenting explicitly:

1. **Unwired client-server sync:** Vendor workflows (`purchaseStore`, `productionStore`, `auditStore`) write exclusively to `localStorage` rather than posting to Go, so browser edits never reach SQLite automatically.
2. **Divergent audit rubrics:** Client-side `auditStore.js` deducts points using cross-store corroboration checks (missing SLHS permit, `gardambg_vision_score < 80`, flagged purchases) with Grade `B < 85`, while Go’s `processAudit()` evaluates raw payloads against `mockSurabayaPrices.json` with Grade `B < 80` and ignores Vision or permit state.
3. **Silent SQLite query failure:** In commit `fa12717`, `GetDashboardData()` queries a non-existent `markup_dicegah` column on `audit_trail` and silently ignores `err != nil`, causing even populated databases to drop into the 6-vendor synthetic seed fallback. Patching that `SELECT` statement and returning HTTP errors on DB failure enabled the persisted `Live · SQLite` capture below.

## What the prototype simulates

Receipt OCR, protective-equipment bounding boxes (`VisionInspector`), the **Si Garda** assistant widget, legal document claims and draft sanitation SOPs are scripted client-side simulations over sample assets and JSON rules. No live language model, cloud OCR API, Bapanas price feed or government registry is connected.
