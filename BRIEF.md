# BRIEF: Website Daggerheart Monster Creation

## Executive Summary
An interactive, browser-based **Daggerheart Monster / Adversary Sheet Creator** designed to replicate the official Daggerheart adversary card layout (`wireframe_Picture_example`). Users can create, customize, preview, save to local storage, and export high-fidelity Daggerheart monster cards in **PNG, JPEG, PDF, and GIF** formats with full English and Thai language support.

---

## Confirmed Specifications & Requirements

### 1. Default UI Language & Local Storage
- **Default Interface Language**: Thai (`TH` - ภาษาไทย) with instant English (`EN`) toggle.
- **Homebrew Storage**: Save, Load, and Delete custom created monster cards in browser `localStorage`.

### 2. Monster Data Fields (`Sheet Stats Monster.txt`)
- **Monster Name**: Title font with bold styling.
- **Tier & Role**: e.g., `Tier 1 Solo`, `Tier 1 Standard`, `Tier 2 Leader`.
- **Description / Sub-header**: Optional flavor text italicized.
- **Motives & Tactics**: Text list of monster behaviors.
- **Core Stats Row**:
  - `Difficulty`: Numerical target DC.
  - `Thresholds`: Minor / Major threshold values (e.g., `8 / 15`).
  - `HP`: Tracker with current / max values & interactive +/- controls.
  - `Stress`: Tracker with current / max values & interactive +/- controls.
- **Attack Row**:
  - `ATK`: Attack modifier box (e.g. `+3`).
  - `Attack Name & Range`: e.g. `Claws: Very Close`, `Rusted Sword: Melee`.
  - `DMG`: Dice roll & Damage type badge (e.g. `1d12+2 PHYSICAL`).
- **Traits**:
  - `Experience`: Named experiences with bonus modifiers (e.g. `Tremor Sense +2`).
  - `Conditions`: Active status conditions (e.g. `No Active Conditions`, `Vulnerable`, `Restrained`).
- **Features Section**:
  - Dynamic list of Features.
  - Each feature has: *Feature Name* - *Action Type* (Action, Reaction, Passive, etc.): *Description*.
  - Inline tag badges (e.g., `[+3 ATTACK]`, `[2d6 DAMAGE]`, `[1 STRESS]`).
  - Interactive **+ ADD FEATURE** button and remove controls.
- **Illustration / Artwork**:
  - File upload supporting PNG, JPEG, GIF, and WebP.
  - Built-in pre-selected fantasy monster artwork library.
  - Image controls: Zoom scale, horizontal/vertical position shift.

---

## 3. Card Visual Styling & Sizing (`wireframe_Picture_example`)
- Parchment textured fantasy aesthetic with dark borders.
- Crisp typography matching official rulebook card styling (`Prompt`, `Sarabun`, `Cinzel`).
- **Dynamic Card Height**: Expands seamlessly to accommodate any number of features without clipping.

---

## 4. Export Options
- **PNG**: High-definition 2x retina raster image export (`html-to-image`).
- **JPEG**: Compressed raster export with background fill.
- **PDF**: Single-page vector/print-ready document (`jspdf`).
- **GIF**: Animated GIF card generator preserving frame animation of GIF monster artwork.

---

## 5. Presets
- **Acid Burrower** (matching `Example_1.png`).
- **Ancient Skeleton** (matching `Example_2.png`).
- **Blank Template** (for quick creation from scratch).
