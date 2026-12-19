---
title: Project Pitch-Armor (NDA) End-to-End Game Systems & Production Architecture (2.5D Action-Platformer)
slug: stadium-defense-gdd
category: Game Design
year: 2026
order: 2
caption: "140+ page Master GDD for 2.5D football action-platformer with vehicle combat"
planning:
  title: Shared Foundation vs. World-Unique Layer
  decision: I architected a strict 70/30 framework - core systems engineered once, world differentiation through data and art only. This reduced projected engineering scope by ~70% across 20+ worlds and 80+ stages.
  anchor: architecture
shortTitle: Project Pitch-Armor
related:
  slug: genesis
  note: "Systems thinking applied to large-scale game production"
draft: false
demo: false
status: Prototype
tags: ["Game Design", "GDD", "Systems Design", "Data-Driven"]
shortDescription: Master GDD (140+ pages, V8.1) for original 2.5D football action-platformer with tank combat, documenting architecture for 20+ worlds and 80+ stages without scope creep.
cover:
  src: /work/stadium-defense/gdd-cover.webp
  alt: Stadium Defense GDD cover - systems architecture diagram
  responsive: true
---

## Game Systems & Production Architecture

**Role:** Lead Game Systems & Technical Designer (Contract)

**Deliverables:** Master GDD, Vertical Slice Specification, Engineering Handoff Specification & QA Matrix

**Target Platform:** PC (Steam) & Console (60 FPS Handheld Baseline)


## Shared Foundation vs. World-Unique Layer

**The Challenge:** Designing a 20+ world campaign (80+ stages) with unique themes, puzzles, and bosses typically leads to unmanageable engineering overhead ("building 20 different games").

**The Solution:** I architected a strict **Shared Foundation vs. World-Unique Layer** framework:

- **70% Shared Foundation (Build Once):** Core locomotion, companion state machine, combat math, 3-currency economy, and AI state frameworks are engineered once and consumed purely as data.
- **30% World-Unique Layer (Data & Art):** Differentiated every world through a formal *World Differentiation Matrix* combining unique enemy behavior modules, goalkeeper triggers, and 4-color art palettes without requiring bespoke one-off code.
- **Template-Driven Interludes:** Consolidated 20+ mid-level environmental puzzles into **3 reusable code templates** (*Deposit-N*, *Hit-N-Targets*, and *Escort*), reducing engineering cost by over 80%.

## Performance-First Design: "Fake Physics via Art"

**The Challenge:** Delivering a locked **60 FPS** experience on constraint-setting handheld hardware while featuring diverse biomes (ice slopes, underwater, zero-gravity space, stormy winds, and sinking bogs).

**The Solution:** Eliminated the runtime physics solver from the critical path. Locked the entire game to **two deterministic movement states** (flat-ground run & floaty jump) and parametric projectile curves. All environmental "physics" (sliding, swimming, wind gusts) are sold through art, VFX, audio, and reactive commentary over flat AABB collision.

## Core Combat & Boss Encounter Rework

**Accessible Arcade Ball Handling:** Designed a 7-state finite state machine (FSM) for the living ball companion featuring magnetic auto-follow, priority-weighted auto-targeting cones, and a snappy 1.5s boomerang auto-return· eliminating frustrating manual dribbling.

**Armored Boss & Vulnerability-Window Framework:** Standardized all 20+ goalkeeper and mid-world boss encounters onto a **Normalized Math & 3-Phase Framework**. Bosses remain armored until players execute specific counter-mechanics to open timed vulnerability windows, rewarding skill and pattern recognition while keeping engineering on a single damage pipeline.

## Fair Economy & Compliance-by-Design

**Closed 3-Currency Economy:** Designed a strict, non-P2W progression loop (Soft Currency, Skill-Earned Prestige Currency, and Environmental Restoration Currency) with built-in diminishing returns and per-stage farming caps.

**Proactive Legal & Rating Sanitization:** Conducted a full IP, age-rating, and cultural compliance audit across the entire document· replacing real-world military/religious terminology and platform-specific button names with platform-agnostic, family-friendly equivalents.

## Accessibility & Localization Architecture

**Colorblind-Safe (CVD) Discipline:** Because each world uses a strict 4-color palette, I enforced a **Redundant-Channel Rule* zero gameplay-critical info (HP pips, AoE telegraphs, vulnerability windows) relies on hue alone; every cue pairs color with shape-coded markers, silhouettes, and audio pings.

**Localization-Ready:** Authored UI specs to survive **40% text expansion** and established an *intent-based localization* framework for dense football vernacular and dynamic commentary banks.

## Engineering Handoff: Data-Driven Tech Spec & Linter Rules

Authored a programmer-facing **Technical Implementation Specification** covering 18 systems (Player/Companion FSMs, Enemy AI, Save/Checkpoint Atomicity, Event Bus, and JSON Data Schemas).

Defined automated **Level Designer Linter Rules** to validate world exports against core engineering laws (flat collision, normalized math, template compliance) before hitting QA.

> **Note:** Specific narrative lore, unannounced world rosters, and raw balancing tables have been abstracted or redacted to respect client NDA.