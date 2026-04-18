# DESIGN_TOKENS.md
> Extracted from `/projects/web-apps/futures-trading-journal`  
> Source files: `src/app/globals.css`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/*.tsx`  
> Phase 1 artifact — do not modify without re-extracting from source.

---

## Color Tokens

### Background / Surface Scale
| Token | Hex | Usage |
|---|---|---|
| `bg-base` | `#0A0A0C` | Page background, input fills |
| `bg-surface` | `#121212` | Card backgrounds, modal panels |
| `bg-elevated` | `#1A1A1A` | Dock, tooltip-level surfaces |
| `bg-overlay` | `black/80` | Modal backdrop (`bg-black/80`) |

### Border Scale
| Token | Hex | Usage |
|---|---|---|
| `border-subtle` | `#1F1F1F` | Section dividers, card header rule |
| `border-default` | `#2A2A2A` | Card outlines, input borders |
| `border-hover` | `#3A3A3A` | Card hover state |
| `border-strong` | `#444444` | Button hover, input hover |
| `border-dock` | `#333333` | Bottom dock border |

### Foreground / Text Scale
| Token | Hex | Usage |
|---|---|---|
| `text-primary` | `#E0E0E0` | Primary body text, card content |
| `text-secondary` | `#CCCCCC` | Secondary labels, row text |
| `text-muted` | `#888888` | Labels (uppercase), wizard labels |
| `text-dimmed` | `#666666` | Helper text, inactive nav items, placeholder labels |
| `text-ghost` | `#444444` | Input placeholders, inactive dots |
| `text-on-accent` | `#000000` | Text on `accent-primary` buttons |
| `text-white` | `#FFFFFF` | Hero headings, high-emphasis text |

### Accent / Semantic Colors
| Token | Hex | Usage |
|---|---|---|
| `accent-primary` | `#00E096` | Primary CTA, active state, focus rings, progress, logo |
| `accent-primary-dark` | `#00A076` | Gradient endpoint on logo mark |
| `accent-primary-glow` | `rgba(0,224,150,0.2)` | Button shadow glow |
| `accent-primary-glow-strong` | `rgba(0,224,150,0.3)` | Active rating button glow |
| `accent-primary-tint-10` | `#00E096/10` | Active button fill, drag hover bg |
| `accent-primary-tint-5` | `#00E096/05` | Drag-idle hover bg |
| `accent-primary-tint-30` | `#00E096/30` | Success card border |

### Status Colors
| Token | Hex | Usage |
|---|---|---|
| `status-positive` | `#00E096` | Profit, win, success (reuses accent) |
| `status-warning` | `#FF9500` | Loss, caution, orange ticker, neutral P&L |
| `status-negative` | `#FF5555` | Net loss in P&L display |
| `status-long` | `#22C55E` (green-500) | Long direction button active |
| `status-short` | `#EF4444` (red-500) | Short direction button active |
| `status-error-border` | `red-900/50` | Error state card border |
| `status-error-bg` | `red-900/10` | Error state card fill |
| `status-error-text` | `#FCA5A5` (red-200) | Error card heading |
| `status-error-subtext` | `red-400/60` | Error card sub-text |

### Special
| Token | Value | Usage |
|---|---|---|
| `selection-bg` | `#00E096` | `::selection` background |
| `selection-text` | `#000000` | `::selection` foreground |

---

## Typography

### Font Families
| Token | Value | Usage |
|---|---|---|
| `font-sans` | Geist Sans (`--font-geist-sans`) | Primary UI font, body, labels |
| `font-mono` | Geist Mono (`--font-geist-mono`) | Numbers, tickers, stats, code |

Both are loaded from `next/font/google` and applied as CSS custom properties. Fallback: `Arial, Helvetica, sans-serif`.

### Type Scale
| Role | Classes | Notes |
|---|---|---|
| Hero heading | `text-2xl font-light text-white` | Page welcome line |
| Section heading | `text-xl font-light text-white` | Wizard step titles |
| Nav title | `text-lg font-semibold tracking-tight text-[#E0E0E0]` | App name in header |
| Card section title | `text-sm font-medium tracking-wide uppercase text-[#E0E0E0]` | Card header labels |
| Label | `text-xs font-medium uppercase tracking-wider text-[#888888]` | Field labels |
| Body small | `text-sm` | General UI body copy |
| Mono stat | `text-lg font-mono` | P&L numbers, trade counts |
| Ticker | `text-xs font-mono text-[#666]` | Header market tickers |
| Badge | `text-[10px] px-1.5 py-0.5 rounded bg-[#2A2A2A] text-[#888]` | Step badges (e.g. "01") |
| Tag/micro | `text-[11px] px-3 py-1` | Playbook tag labels |

### Letter Spacing
| Context | Value |
|---|---|
| Card titles | `tracking-wide` |
| Labels | `tracking-wider` |
| Nav heading | `tracking-tight` |

---

## Spacing Scale

Uses Tailwind's default spacing scale. Observed values:

| Scale | px | Primary usage |
|---|---|---|
| `1` | 4px | Icon gap in badges |
| `1.5` | 6px | Badge padding-x |
| `2` | 8px | Gap between small buttons, dot size |
| `3` | 12px | Small padding, tight gaps |
| `4` | 16px | Input padding-x, standard gap |
| `6` | 24px | Card padding, section gap, header px |
| `8` | 32px | Wizard card padding, large vertical gap |
| `12` | 48px | Wide gap between rating columns |
| `32` | 128px | Bottom padding buffer for dock |

Section vertical rhythm: `space-y-6` (24px). Wizard step gap: `mb-6` / `mt-8`.

---

## Border Radius

| Token | Tailwind | px | Usage |
|---|---|---|---|
| `radius-sm` | `rounded` | 4px | Badges, rating buttons, step progress bars |
| `radius-md` | `rounded-lg` | 8px | Inputs, textareas, buttons, tags, small cards |
| `radius-lg` | `rounded-xl` | 12px | Standard cards, drag-drop zones, info rows |
| `radius-xl` | `rounded-2xl` | 16px | Wizard cards, modal panels |
| `radius-full` | `rounded-full` | 9999px | Dock pill, icon action buttons, avatar marks |

---

## Shadows

| Token | Value | Usage |
|---|---|---|
| `shadow-card` | `shadow-2xl` | Wizard cards, modal panels, dock |
| `shadow-accent-glow` | `shadow-[0_0_20px_rgba(0,224,150,0.2)]` | Primary CTA button glow |
| `shadow-accent-glow-strong` | `shadow-[0_0_10px_rgba(0,224,150,0.3)]` | Active rating button glow |

---

## Layout Grid

| Token | Value | Usage |
|---|---|---|
| `container-wide` | `max-w-4xl mx-auto px-6` | Header nav |
| `container-content` | `max-w-3xl mx-auto px-6` | Main content area |
| `grid-2col` | `grid md:grid-cols-2 gap-4` / `gap-6` / `gap-8` | Two-column card layouts |
| `grid-3col` | `grid grid-cols-1 md:grid-cols-3 gap-4` | Market conditions row |

All grids collapse to single column on mobile (below `md` breakpoint = 768px).

---

## Component Patterns

### Card
```
bg-[#121212] border border-[#2A2A2A] rounded-xl p-6
hover:border-[#3A3A3A] transition-all duration-300
```
Card header rule: `border-b border-[#1F1F1F] pb-3 mb-4`

### Wizard Card (modal panel)
```
bg-[#121212] border border-[#2A2A2A] rounded-2xl p-8
w-full max-w-2xl shadow-2xl
```

### Input
```
w-full bg-[#0A0A0C] border border-[#2A2A2A] text-[#E0E0E0]
rounded-lg px-4 py-3 text-sm
focus:outline-none focus:border-[#00E096]
transition-colors placeholder-[#444]
```

### Textarea
Same as Input plus:
```
min-h-[120px] resize-none
```

### Label
```
block text-[#888888] text-xs font-medium mb-2 uppercase tracking-wider
```

### SelectButton — Active
```
bg-[#00E096]/10 border-[#00E096] text-[#00E096]
flex items-center gap-2 px-4 py-2 rounded-lg text-sm border
transition-all duration-200
```

### SelectButton — Inactive
```
bg-[#0A0A0C] border-[#2A2A2A] text-[#888]
hover:border-[#444]
```

### Button — Primary (Save / Next)
```
bg-[#E0E0E0] text-black px-6 py-2 rounded-lg font-medium
hover:bg-white flex items-center gap-2
```

### Button — Accent CTA (Complete Journal)
```
bg-[#00E096] text-black px-8 py-2 rounded-lg font-bold
hover:scale-105 transition-transform
shadow-[0_0_20px_rgba(0,224,150,0.2)]
disabled:opacity-50
```

### Button — Icon Round (Save dock button)
```
w-10 h-10 rounded-full bg-[#00E096] text-black
flex items-center justify-center
hover:scale-110 transition-transform
```

### Button — Outline Small (inline CTA)
```
text-[#00E096] text-xs border border-[#00E096]
px-3 py-1 rounded
hover:bg-[#00E096] hover:text-black transition-all
```

### Button — Ghost Text
```
text-[#666] hover:text-white
```

### Rating Button — Active
```
w-8 h-8 rounded border text-xs
bg-[#00E096] border-[#00E096] text-black font-bold
shadow-[0_0_10px_rgba(0,224,150,0.3)]
```

### Rating Button — Inactive
```
w-8 h-8 rounded border text-xs
bg-[#0A0A0C] border-[#2A2A2A] text-[#666]
hover:border-[#444] hover:text-[#E0E0E0]
```

### Direction Button — Long (active)
```
bg-green-500/10 border-green-500 text-green-500
```

### Direction Button — Short (active)
```
bg-red-500/10 border-red-500 text-red-500
```

### Direction Button — Inactive
```
border-[#333] text-[#666]
```

---

## Navigation / Header

```
border-b border-[#1F1F1F]
sticky top-0
bg-[#0A0A0C]/80 backdrop-blur-md
z-40
py-4
```

Logo mark: `w-8 h-8 bg-gradient-to-br from-[#00E096] to-[#00A076] rounded-lg flex items-center justify-center text-black font-bold`

---

## Sticky Action Dock

```
fixed bottom-6 left-0 right-0 flex justify-center z-40
inner: bg-[#1A1A1A] border border-[#333] rounded-full px-2 py-2 shadow-2xl
       flex items-center gap-2
```

Divider within dock: `h-6 w-[1px] bg-[#333]`

---

## Modal Overlay

```
fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]
flex items-center justify-center p-4
```

Slide-over variant (mobile TradeLogEntry):
```
fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]
flex items-center justify-end sm:justify-center
inner: w-full h-full sm:h-auto sm:max-w-lg sm:rounded-2xl
       border-l sm:border border-[#2A2A2A]
```

---

## Motion / Transitions

### CSS Transitions
| Context | Value |
|---|---|
| Card hover | `transition-all duration-300` |
| Button/toggle states | `transition-all duration-200` |
| Input focus color | `transition-colors` |
| Icon hover (scale) | `transition-transform` |

### Framer Motion Patterns (wizard cards)
```js
// Enter
initial: { opacity: 0, y: 10 }
animate: { opacity: 1, y: 0 }

// Exit
exit: { opacity: 0, y: -10 }

// Wrapper: <AnimatePresence mode='wait'>
```

### Hover Scales
| Context | Value |
|---|---|
| Icon round button (dock save) | `hover:scale-110` |
| Accent CTA button | `hover:scale-105` |

### Loading State
```
animate-spin   // Loader2 / RefreshCcw icons during async ops
```

---

## Step Progress Bar

```
h-1 w-8 rounded-full transition-colors
active: bg-[#00E096]
inactive: bg-[#333]
```

---

## Icon Sizes (Lucide)

| Context | Size |
|---|---|
| CTA inline icon | 14–16px |
| Card/header icon | 18–20px |
| Modal title icon | 20px |
| Loading spinner | 18–24px |

---

## Z-Index Scale

| Layer | Value |
|---|---|
| Header (sticky) | `z-40` |
| Dock (fixed) | `z-40` |
| Modal overlay | `z-[100]` |

---

## Tailwind Config Notes

- **Framework**: Next.js 15 (Turbopack) with Tailwind v4 via `@import "tailwindcss"` in globals.css  
- **No separate `tailwind.config.js`** found — config is inline via `@theme` directive in CSS  
- **CSS variables declared in `:root`**:
  - `--background: #ffffff` (light) / `#0a0a0a` (dark via media query)  
  - `--foreground: #171717` (light) / `#ededed` (dark)  
  - `--font-sans: var(--font-geist-sans)`  
  - `--font-mono: var(--font-geist-mono)`  
- **Dark mode**: `prefers-color-scheme: dark` media query — the app is dark-only in practice (all hardcoded dark values in components)  
- **`antialiased`** applied at body level  

> **Note for the calculator app**: Since the journal uses Tailwind v4 with Next.js but the calculator uses Vite + Tailwind, replicate colors as a standard `tailwind.config.js` extending the `theme.colors` and `theme.fontFamily` blocks. All color values above are exact hex literals from the source — no derivation.
