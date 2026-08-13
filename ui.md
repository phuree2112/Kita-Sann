# UI & Design Specification: Daggerheart Monster Sheet Creator

> **Design Lead Vision**: A distinctive, tactile fantasy tabletop creator studio tailored for Daggerheart game masters. Combines an authentic parchment adversary card layout with modern side-by-side live editing, deep Thai language typography integration, interactive stat trackers, homebrew storage, and multi-format exports (PNG, JPEG, PDF, GIF).

---

## 1. Subject & Core Purpose
- **Subject**: Daggerheart TTRPG Adversary / Monster Stat Card Generator.
- **Audience**: Game Masters (GMs), homebrew TTRPG creators, and players (both English and Thai-speaking communities).
- **Single Job**: Allow GMs to quickly craft, customize, preview, save to `localStorage`, and export high-fidelity Daggerheart adversary cards (matching `wireframe_Picture_example` and `Sheet Stats Monster.txt`) with default Thai UI and full English & Thai text rendering.

---

## 2. Design Tokens & Visual Identity

### Color Palette (Parchment & Dark Fantasy Theme)
- `parchment-bg`: `#F6F2E8` (Authentic aged paper card base)
- `parchment-card-border`: `#2D2522` (Dark charcoal framing rule)
- `text-headline`: `#181311` (Deep ink header text)
- `accent-crimson`: `#7A1F1D` (Daggerheart heart/damage red badge fill)
- `accent-gold`: `#C28B38` (Experience & difficulty stat highlight)
- `badge-blue-atk`: `#1D5A7A` (Attack & Roll modifier tag badges)
- `badge-stress`: `#1C3B6F` (Stress marker box)
- `editor-dark-bg`: `#121010` (App workbench background)
- `editor-panel-bg`: `#1A1817` (Form control panels with subtle warmth)

### Typography System & Thai Language Support

#### English & Fantasy Typography
- **Card Display Title**: `'Cinzel', 'Cinzel Decorative', Georgia, serif`
- **Card Subheadings & Labels**: `'Cinzel', 'Inter', sans-serif`
- **Data & Stat Trackers**: `'Inter', system-ui, sans-serif`

#### Thai Language Typography (`lang="th"` - Default UI)
- **Thai Header / Title Display**: `'Prompt', 'Bai Jamjuree', sans-serif` (Bold, geometric Thai display with strong presence)
- **Thai Body / Feature Text**: `'Sarabun', 'Mitr', sans-serif` (Clean, legible Thai serif/sans hybrid with crisp tone mark rendering)

```html
<!-- Google Fonts Link in index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bai+Jamjuree:ital,wght@0,500;0,700;1,400&family=Cinzel:wght@700;900&family=Cinzel+Decorative:wght@700;900&family=Inter:wght@400;600;700&family=Prompt:wght@600;700&family=Sarabun:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
```

---

## 3. Signature Element
**The Interactive Live Parchment Card Canvas**:
- **Dynamic Height**: Expands cleanly to accommodate long feature lists without clipping or vertical scrollbars on the exported image.
- **Dynamic Tag Parser**: Text enclosed in brackets like `[+3 ATTACK]`, `[2d6 DAMAGE]`, `[1 STRESS]`, or `[1d12+2 PHYSICAL]` in feature descriptions automatically renders as custom Daggerheart game badges on the card.
- **Interactive Trackers**: Working `-` / `+` buttons for HP and Stress directly on the preview card, syncing live with the input fields.
- **Homebrew LocalStorage Manager**: Save, Load, Rename, and Delete custom homebrew monsters directly inside the browser.
- **Thai Glyph Canvas Protection**: Special font pre-loading and canvas UTF-8 encoding ensuring Thai vowels, tone marks (`วรรณยุกต์`), and characters (`ภาษาไทย`) render accurately during PNG, JPEG, PDF, and GIF exports.

---

## 4. Application Layout Wireframe

```
+-----------------------------------------------------------------------------------+
|  🗡️ DAGGERHEART MONSTER CREATOR | [Preset: Acid Burrower v] [TH / EN v]  [Export v] |
+--------------------------------------------------+--------------------------------+
| FORM EDITOR (Left Scrollable Panel)              | CARD PREVIEW (Right Canvas)    |
|                                                  |                                |
| 1. Header & General Info                         | +----------------------------+ |
|    - Name / ชื่อมอนสเตอร์                           | | ACID BURROWER              | |
|    - Tier & Role / ระดับและประเภท                  | | Tier 1 Solo                | |
|    - Description / คำอธิบาย                        | | Motives: Burrow, drag away | |
|    - Motives & Tactics / แรงจูงใจและกลยุทธ์          | +----------------------------+ |
|                                                  | | Difficulty: 14 | Thresh:.. | |
| 2. Core Statistics (สเตตัสหลัก)                    | | ATK: +3 | Claws: VC        | |
|    - Difficulty, Thresholds, HP, Stress          | +----------------------------+ |
|                                                  | | Experience / Conditions    | |
| 3. Attack & Weapon (การโจมตี)                     | +----------------------------+ |
|    - ATK Mod, Weapon Name, Range, Damage         | | FEATURES                   | |
|                                                  | | Relentless (3) - Reaction: | |
| 4. Experience & Conditions                       | | [SPEND FEAR]...            | |
|                                                  | +----------------------------+ |
| 5. Features Builder (ฟีเจอร์และทักษะ)              | | [ MONSTER ARTWORK IMAGE ]  | |
|    [+ เพิ่มฟีเจอร์ / Add Feature]                 | +----------------------------+ |
|                                                  |                                |
| 6. Homebrew Library (บันทึกมอนสเตอร์)              | Download: [PNG] [JPEG] [PDF]   |
|    [💾 บันทึกมอนสเตอร์] [📂 ดึงข้อมูลที่บันทึก]       |           [Animated GIF]       |
+--------------------------------------------------+--------------------------------+
```

---

## 5. Thai Language UI & Content Strategy

### Default Interface Language (TH)
- Default UI labels render in Thai (`ภาษาไทย`).
- Instant English (`EN`) toggle switch in top header bar.

| Form Element | English Label | Thai Label (ภาษาไทย - Default) |
| :--- | :--- | :--- |
| Monster Title | Monster Name | ชื่อมอนสเตอร์ / สิ่งมีชีวิต |
| Tier & Role | Tier & Role | ระดับ (Tier) และ บทบาท |
| Motives | Motives & Tactics | แรงจูงใจและกลยุทธ์ |
| Difficulty | Difficulty | ความยาก (Difficulty) |
| Thresholds | Thresholds | ขีดจำกัดความเสียหาย (Thresholds) |
| Hit Points | HP (Current / Max) | พลังชีวิต (HP) |
| Stress | Stress (Current / Max) | ค่าความเครียด (Stress) |
| Features | FEATURES | ฟีเจอร์และทักษะพิเศษ (FEATURES) |
| Add Feature | + Add Feature | + เพิ่มฟีเจอร์ |
| Save Monster | Save to Library | บันทึกลงคลังมอนสเตอร์ |
| Export Card | Export Card | ส่งออกการ์ด (Export) |

---

## 6. Export Technical Requirements
- **`html-to-image` configuration**: Preload embedded Google Fonts CSS to guarantee Thai tone mark rendering.
- **GIF Generation**: Frame-by-frame canvas encoder (`gifshot` / `omggif`) preserving animated GIF monster artwork frames.
