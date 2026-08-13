# Engineering & Architecture Specification: Daggerheart Monster Sheet Creator

> **Engineering Lead Note**: Built on top of `BRIEF.md` and `ui.md`. Designed for high performance, zero framework overhead, seamless Thai language font rendering, local storage persistence, and multi-format export reliability.

---

## 1. System Architecture & Module Structure

```
monster_sheet_creation/
├── index.html                  # Root HTML container with Google Fonts preloads
├── package.json                # Dependencies: vite, html-to-image, jspdf, gifshot, vitest
├── vite.config.js              # Vite build & bundle configuration
├── BRIEF.md                    # Requirements & product scope
├── ui.md                       # UI design system & Thai typography spec
├── engineering.md              # Software architecture & testing strategy
├── src/
│   ├── style.css               # Parchment styling, responsive layout, font definitions
│   ├── app.js                  # Main controller & application state manager
│   ├── data/
│   │   ├── presets.js          # Acid Burrower, Ancient Skeleton, Blank Monster data
│   │   └── i18n.js             # English (EN) and Thai (TH) dictionary mappings (TH default)
│   ├── components/
│   │   ├── cardRenderer.js     # DOM card renderer with dynamic height & badge parser
│   │   ├── formEditor.js       # Form panel controller with bi-directional binding
│   │   └── imageAdjuster.js   # Image upload, zoom, pan, and preset selector controller
│   └── utils/
│       ├── storage.js          # LocalStorage homebrew monster library persistence
│       ├── tagParser.js        # Parser for game badges like [+3 ATTACK], [2d6 DAMAGE]
│       ├── fontLoader.js       # Font data URL embedder for export engines (Thai support)
│       └── exporter.js         # Multi-format export engine (PNG, JPEG, PDF, Animated GIF)
```

---

## 2. Data Model & State Management

### Monster State Schema (`MonsterState`)
```javascript
{
  id: "custom-monster-1",
  name: "Acid Burrower",
  tier: "Tier 1",
  role: "Solo",
  flavor: "A horse-sized Insect with digging claws and acidic blood.",
  motives: "Burrow, drag away, feed, reposition",
  difficulty: 14,
  thresholds: "8/15",
  hp: { current: 0, max: 8 },
  stress: { current: 0, max: 3 },
  attack: {
    modifier: "+3",
    name: "Claws",
    range: "Very Close",
    damageDice: "1d12+2",
    damageType: "PHYSICAL"
  },
  experience: "Tremor Sense +2",
  conditions: "No Active Conditions",
  features: [
    {
      id: "feat-1",
      title: "Relentless (3)",
      actionType: "Reaction",
      description: "This adversary can be spotlighted up to 3 times per GM turn. Spend Fear as usual to spotlight them."
    }
  ],
  artwork: {
    src: "assets/acid_burrower.png",
    zoom: 1.0,
    panX: 0,
    panY: 0,
    isAnimatedGif: false
  },
  language: "th" // Default: 'th', optional: 'en'
}
```

---

## 3. Core Engine Components

### A. Dynamic Tag Parser (`src/utils/tagParser.js`)
Translates bracket syntax into styled DOM badges on the stat card:
- `[+3 ATTACK]` -> `<span class="badge badge-attack">+3 ATTACK</span>`
- `[2d6 DAMAGE]` -> `<span class="badge badge-damage">2d6 DAMAGE</span>`
- `[1 STRESS]` -> `<span class="badge badge-stress">1 STRESS</span>`
- Custom damage strings like `[1d12+2 PHYSICAL]` -> `<span class="badge badge-damage-custom">1d12+2 PHYSICAL</span>`

### B. Font Loading Engine for Canvas Export (`src/utils/fontLoader.js`)
Prevents missing Thai characters (`วรรณยุกต์`) during PNG/JPEG/PDF/GIF export:
1. Pre-fetches Google Fonts TTF/WOFF2 binary streams for `Prompt`, `Bai Jamjuree`, `Sarabun`, and `Cinzel`.
2. Converts font files to Base64 `data:font/woff2;base64,...` CSS `@font-face` blocks.
3. Injects font blocks into `html-to-image` options (`fontEmbedCSS`) prior to rendering.

### C. LocalStorage Manager (`src/utils/storage.js`)
- `saveMonster(monsterState)`: Stores monster object into `localStorage` key `daggerheart_monsters`.
- `loadMonsters()`: Returns list of saved custom monsters.
- `deleteMonster(id)`: Removes monster entry from storage.

### D. Multi-Format Exporter (`src/utils/exporter.js`)
- **PNG**: Uses `htmlToImage.toPng(cardEl, { pixelRatio: 2 })`.
- **JPEG**: Uses `htmlToImage.toJpeg(cardEl, { pixelRatio: 2, quality: 0.95, backgroundColor: '#F6F2E8' })`.
- **PDF**: Converts rendered PNG data URI to `jsPDF` single-page document.
- **GIF**: Uses `gifshot.createGIF` frame extraction to build animated GIF cards for animated monster graphics.

---

## 4. Testing Strategy

### A. Unit Tests (Specific Functions & Business Logic)

1. **`parseFeatureTags(rawText)`** (`src/utils/tagParser.js`)
   - Plain text vs bracket syntax parsing (`[+3 ATTACK]`, `[2d6 DAMAGE]`, `[1 STRESS]`).
   - Thai bracket syntax (`[2d6 กายภาพ]`) UTF-8 preservation.
2. **`formatMonsterStats(monsterState)`** (`src/utils/cardRenderer.js`)
   - Capped HP/Stress bounds and prefix modifiers (`+3`).
3. **`getLocalizedLabel(key, lang)`** (`src/data/i18n.js`)
   - Default Thai (`th`) lookup and fallback to English (`en`).
4. **`storageManager`** (`src/utils/storage.js`)
   - Save, list, load, and delete homebrew monster state operations in `localStorage`.

---

### B. Integration Tests (Major User Flows)

1. **Preset Loading & Live Customization Flow**: Load preset -> Edit stats & add Thai feature -> Assert live preview DOM update.
2. **Artwork Upload & Adjustment Flow**: Upload image -> Adjust zoom/pan -> Assert style transform applied.
3. **LocalStorage Homebrew Flow**: Create monster -> Save to storage -> Reload page -> Assert monster restored.
4. **Export Execution Flow**: Trigger PNG, JPEG, PDF, GIF export -> Assert valid Blob output.

---

### C. Deliberately NOT Being Tested

1. **Native Browser Canvas Hardware Rasterization**: Verified via Blob size & MIME type rather than pixel diffing.
2. **External CDN Network Connectivity**: Google Fonts CDN is stubbed/cached locally during test runs.
3. **Browser Print Spooler / PDF Preview Dialogs**: Native OS print dialogs excluded.
