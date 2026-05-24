---
version: alpha
name: Apple-design-analysis
description: A photography-first interface that turns marketing into a museum gallery. Edge-to-edge product tiles alternate light and dark canvases, framed by SF Pro Display headlines with negative letter-spacing and a single Action Blue (#0066cc) interactive color. UI chrome recedes so the product can speak — no decorative gradients, no shadows on chrome, only the one signature drop-shadow under product imagery resting on a surface.

colors:
  primary: "#0066cc"
  primary-focus: "#0071e3"
  primary-on-dark: "#2997ff"
  ink: "#1d1d1f"
  body: "#1d1d1f"
  body-on-dark: "#ffffff"
  body-muted: "#cccccc"
  ink-muted-80: "#333333"
  ink-muted-48: "#7a7a7a"
  divider-soft: "#f0f0f0"
  hairline: "#e0e0e0"
  canvas: "#ffffff"
  canvas-parchment: "#f5f5f7"
  surface-pearl: "#fafafc"
  surface-tile-1: "#272729"
  surface-tile-2: "#2a2a2c"
  surface-tile-3: "#252527"
  surface-black: "#000000"
  surface-chip-translucent: "#d2d2d7"
  on-primary: "#ffffff"
  on-dark: "#ffffff"

typography:
  hero-display:
    fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.28px
  display-lg:
    fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0
  display-md:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.47
    letterSpacing: -0.374px
  lead:
    fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: 0.196px
  lead-airy:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 24px
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: 0
  tagline:
    fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: 0.231px
  body-strong:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: -0.374px
  body:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.374px
  dense-link:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 2.41
    letterSpacing: 0
  caption:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.224px
  caption-strong:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.29
    letterSpacing: -0.224px
  button-large:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 18px
    fontWeight: 300
    lineHeight: 1.0
    letterSpacing: 0
  button-utility:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
    letterSpacing: -0.224px
  fine-print:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -0.12px
  micro-legal:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.08px
  nav-link:
    fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -0.12px

rounded:
  none: 0px
  xs: 5px
  sm: 8px
  md: 11px
  lg: 18px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 17px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 80px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 11px 22px
  button-primary-focus:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
  button-primary-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
  button-secondary-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 11px 22px
  button-dark-utility:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-dark}"
    typography: "{typography.button-utility}"
    rounded: "{rounded.sm}"
    padding: 8px 15px
  button-pearl-capsule:
    backgroundColor: "{colors.surface-pearl}"
    textColor: "{colors.ink-muted-80}"
    typography: "{typography.caption}"
    rounded: "{rounded.md}"
    padding: 8px 14px
  button-store-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-large}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
  button-icon-circular:
    backgroundColor: "{colors.surface-chip-translucent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  text-link:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  text-link-on-dark:
    backgroundColor: transparent
    textColor: "{colors.primary-on-dark}"
    typography: "{typography.body}"
  global-nav:
    backgroundColor: "{colors.surface-black}"
    textColor: "{colors.on-dark}"
    typography: "{typography.nav-link}"
    height: 44px
  sub-nav-frosted:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink}"
    typography: "{typography.tagline}"
    height: 52px
  product-tile-light:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: 80px
  product-tile-parchment:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: 80px
  product-tile-dark:
    backgroundColor: "{colors.surface-tile-1}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: 80px
  product-tile-dark-2:
    backgroundColor: "{colors.surface-tile-2}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.none}"
  product-tile-dark-3:
    backgroundColor: "{colors.surface-tile-3}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.none}"
  store-utility-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: 24px
  configurator-option-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 12px 16px
  configurator-option-chip-selected:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  search-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 12px 20px
    height: 44px
  floating-sticky-bar:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: 64px
    padding: 12px 32px
  environment-quote-card:
    backgroundColor: "{colors.surface-tile-1}"
    textColor: "{colors.on-dark}"
    typography: "{typography.display-lg}"
    rounded: "{rounded.none}"
    padding: 80px
  footer:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink-muted-80}"
    typography: "{typography.fine-print}"
    padding: 64px
---

## Overview

Apple's web presence is a masterclass in **reverent product photography framed by near-invisible UI**. Every page is a stack of edge-to-edge product "tiles" — alternating light and dark canvases, each centered on a hero headline, a one-line tagline, two tiny blue pill CTAs, and an impossibly crisp product render. Nothing competes with the product. Typography is confident but quiet; color is either pure white, an off-white parchment, or a near-black tile; interactive elements are a single, quiet blue.

Density is unusually low even by contemporary SaaS standards. Each tile occupies roughly one viewport, and there is no decorative chrome — no borders, no gradients, no decorative frames, no shadows on headlines. Elevation appears only when a product image rests on a surface (a single soft `rgba(0, 0, 0, 0.22) 3px 5px 30px` drop for visual weight). The result is a catalog that feels more like a museum gallery: the wall disappears and the artifact takes over.

**Key Characteristics:**
- Photography-first presentation; UI recedes so the content can speak.
- Alternating full-bleed tile sections: white/parchment ↔ near-black, with the color change itself acting as the section divider.
- Single blue accent (`{colors.primary}` — #0066cc) carries every interactive element.
- Two button grammars: tiny blue pill CTAs (`{rounded.pill}`) and compact utility rects (`{rounded.sm}`).
- SF Pro Display + SF Pro Text — negative letter-spacing at display sizes for the signature "Apple tight" headline feel.
- Whisper-soft elevation used only when imagery needs to breathe — exactly one drop-shadow in the entire system.
- Tight two-row nav: slim `{component.global-nav}` + section-specific `{component.sub-nav-frosted}` with persistent right-aligned primary CTA.
- Section rhythm: light hero → dark tile → light tile → dark tile → parchment footer — a predictable pulse.

## Colors

### Brand & Accent
- **Action Blue** (`{colors.primary}` — #0066cc): The single brand-level interactive color. All text links, all blue pill CTAs. Press state shifts to a slightly darker variant via the active scale transform rather than a hex change.
- **Focus Blue** (`{colors.primary-focus}` — #0071e3): A marginally brighter sibling of Action Blue, reserved for the keyboard focus ring on buttons (`outline: 2px solid`).
- **Sky Link Blue** (`{colors.primary-on-dark}` — #2997ff): A brighter blue used on dark surfaces for in-copy links and inline callouts.

### Surface
- **Pure White** (`{colors.canvas}` — #ffffff): The dominant canvas.
- **Parchment** (`{colors.canvas-parchment}` — #f5f5f7): The signature off-white. Used for alternating light tiles, footer region, and default page canvas in utility sections.
- **Pearl Button** (`{colors.surface-pearl}` — #fafafc): Near-white fill for secondary "ghost" buttons.
- **Near-Black Tile 1** (`{colors.surface-tile-1}` — #272729): Primary dark-tile surface.
- **Near-Black Tile 2** (`{colors.surface-tile-2}` — #2a2a2c): Micro-step lighter variant.
- **Near-Black Tile 3** (`{colors.surface-tile-3}` — #252527): Micro-step darker variant.
- **Pure Black** (`{colors.surface-black}` — #000000): Reserved for global nav bar background.
- **Translucent Chip Gray** (`{colors.surface-chip-translucent}` — #d2d2d7): Circular control buttons over imagery.

### Text
- **Near-Black Ink** (`{colors.ink}` — #1d1d1f): All headlines and body text on light surfaces.
- **Body On Dark** (`{colors.body-on-dark}` — #ffffff): All text on dark tiles.
- **Body Muted** (`{colors.body-muted}` — #cccccc): Secondary copy on dark tiles.
- **Ink Muted 80** (`{colors.ink-muted-80}` — #333333): Slightly softer body text.
- **Ink Muted 48** (`{colors.ink-muted-48}` — #7a7a7a): Disabled text and legal fine-print.

### Hairlines & Borders
- **Divider Soft** (`{colors.divider-soft}` — #f0f0f0): Soft ring on secondary buttons.
- **Hairline** (`{colors.hairline}` — #e0e0e0): 1px hairline border on cards and chips.

### Brand Gradient
**No decorative gradients.** Atmospheric depth comes from imagery, not CSS gradients.

## Typography

### Font Family
- **Display**: `SF Pro Display, system-ui, -apple-system, sans-serif` — for sizes ≥ 19px.
- **Body / UI**: `SF Pro Text, system-ui, -apple-system, sans-serif` — for body copy, captions, buttons below 20px.
- **Fallback for non-Apple**: Inter (Google Fonts) — closest open-source equivalent. Use `font-feature-settings: "ss03"` for rounded "a".

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| `{typography.hero-display}` | 56px | 600 | 1.07 | -0.28px | Hero headline |
| `{typography.display-lg}` | 40px | 600 | 1.10 | 0 | Tile headlines |
| `{typography.display-md}` | 34px | 600 | 1.47 | -0.374px | Section heads |
| `{typography.lead}` | 28px | 400 | 1.14 | 0.196px | Tile subcopy |
| `{typography.lead-airy}` | 24px | 300 | 1.5 | 0 | Airy lead paragraphs |
| `{typography.tagline}` | 21px | 600 | 1.19 | 0.231px | Sub-tile tagline |
| `{typography.body-strong}` | 17px | 600 | 1.24 | -0.374px | Inline strong emphasis |
| `{typography.body}` | 17px | 400 | 1.47 | -0.374px | Default paragraph |
| `{typography.dense-link}` | 17px | 400 | 2.41 | 0 | Footer link lists |
| `{typography.caption}` | 14px | 400 | 1.43 | -0.224px | Secondary captions |
| `{typography.caption-strong}` | 14px | 600 | 1.29 | -0.224px | Emphasized captions |
| `{typography.button-large}` | 18px | 300 | 1.0 | 0 | Hero CTAs |
| `{typography.button-utility}` | 14px | 400 | 1.29 | -0.224px | Utility button labels |
| `{typography.fine-print}` | 12px | 400 | 1.0 | -0.12px | Fine-print, footer |
| `{typography.micro-legal}` | 10px | 400 | 1.3 | -0.08px | Micro legal disclaimers |
| `{typography.nav-link}` | 12px | 400 | 1.0 | -0.12px | Navigation menu items |

### Principles
- **Negative letter-spacing at display sizes** (≥17px): `-0.12 → -0.374px` tracking
- **Body copy at 17px**, not 16px
- **Weight ladder**: 300 / 400 / 600 / 700 — weight 500 is deliberately absent
- **Weight 600, not 700, for headlines**
- **Line-height is context-specific**: Display 1.07–1.19, Body 1.47, Footer links 2.41

## Layout

### Spacing System
- **Base unit:** 8px
- **Tokens:** 4px · 8px · 12px · 17px · 24px · 32px · 48px · 80px
- **Section vertical padding:** 80px inside tiles
- **Card padding:** 24px
- **Button padding:** 8–11px vertical, 15–22px horizontal

### Grid & Container
- **Max content width:** ~980px text-heavy, ~1440px grid sections, full-bleed for tiles
- **Column patterns:** 3–5 column grids, 2-column side-by-side, single-column centered
- **Gutters:** 20–24px between cards

### Whitespace Philosophy
Content is the pedestal. Every tile begins with at least 64px of air above its headline and 48–64px below. Content is never crowded. The footer is deliberately dense.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, no border | Full-bleed tiles, nav, footer |
| Soft hairline | 1px `rgba(0, 0, 0, 0.08)` border | Utility cards, sub-nav |
| Backdrop blur | `backdrop-filter: blur(N)` on Parchment 80% | Sub-nav, sticky bars |
| Content shadow | `rgba(0, 0, 0, 0.22) 3px 5px 30px 0` | Content imagery (the only true shadow) |

**Shadow philosophy.** Exactly one drop-shadow, applied to imagery — never to cards, buttons, or text. Elevation comes from surface-color change and backdrop-blur.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | Full-bleed tiles |
| `{rounded.xs}` | 5px | Rare chip links |
| `{rounded.sm}` | 8px | Dark utility buttons, card imagery |
| `{rounded.md}` | 11px | Pearl Button capsules |
| `{rounded.lg}` | 18px | Utility cards, grid cards |
| `{rounded.pill}` | 9999px | Primary blue pill CTAs, chips, search — the signature pill |
| `{rounded.full}` | 9999px | Circular control chips over imagery |

## Components

### Top Navigation

**`global-nav`** — Persistent black nav bar. Background `{colors.surface-black}`, height 44px, text `{colors.on-dark}` in `{typography.nav-link}` (12px). Collapses to hamburger ≤ 834px.

**`sub-nav-frosted`** — Section-specific nav. Background `{colors.canvas-parchment}` 80% + `backdrop-filter: blur()`. Height 52px. Category name in `{typography.tagline}` (21px/600), nav links in `{typography.button-utility}` (14px), primary CTA on right.

### Buttons

**`button-primary`** — Background `{colors.primary}` (Action Blue), text `{colors.on-primary}`, rounded `{rounded.pill}`, padding 11×22px. Active: `transform: scale(0.95)`. Focus: 2px `{colors.primary-focus}` outline.

**`button-secondary-pill`** — Transparent bg, `{colors.primary}` text, 1px `{colors.primary}` border, rounded `{rounded.pill}`, padding 11×22px.

**`button-dark-utility`** — Background `{colors.ink}`, text `{colors.on-dark}`, rounded `{rounded.sm}`, padding 8×15px.

**`button-pearl-capsule`** — Background `{colors.surface-pearl}`, text `{colors.ink-muted-80}`, 3px `{colors.divider-soft}` border, rounded `{rounded.md}`, padding 8×14px.

**`button-store-hero`** — Larger primary CTA. Same colors as primary, `{typography.button-large}` (18px/300), padding 14×28px.

**`button-icon-circular`** — 44×44px, background `{colors.surface-chip-translucent}` ~64% alpha, rounded `{rounded.full}`.

**`text-link`** — `{colors.primary}` inline links.

**`text-link-on-dark`** — `{colors.primary-on-dark}` links on dark surfaces.

### Cards & Tiles

**`product-tile-light`** — Full-bleed white tile. Padding 80px. Centered: headline (`{typography.display-lg}`) → tagline (`{typography.lead}`) → CTAs → content.

**`product-tile-parchment`** — Same on `{colors.canvas-parchment}`.

**`product-tile-dark`** — Full-bleed dark tile on `{colors.surface-tile-1}`.

**`product-tile-dark-2/3`** — Micro-step variants for visual rhythm.

**`store-utility-card`** — White, 1px `{colors.hairline}`, rounded `{rounded.lg}`, padding 24px. Image → title (`{typography.body-strong}`) → price (`{typography.body}`) → link.

**`configurator-option-chip`** — Pill-shaped tappable cell. White bg, rounded `{rounded.pill}`, padding 12×16px. Selected: 2px `{colors.primary-focus}` border.

**`search-input`** — White bg, text 17px, 1px `rgba(0,0,0,0.08)` border, rounded `{rounded.pill}`, padding 12×20px, height 44px.

**`floating-sticky-bar`** — Bottom viewport bar. Parchment 80% + `backdrop-filter blur`, height 64px.

### Footer

**`footer`** — Background `{colors.canvas-parchment}`, text `{colors.ink-muted-80}`. Link columns in `{typography.dense-link}` (17px/2.41 leading). Headings in `{typography.caption-strong}`. Legal in `{typography.fine-print}`. Padding 64px.

## Do's and Don'ts

### Do
- Use `{colors.primary}` for every interactive element
- Set headlines with negative letter-spacing for tight cadence
- Body copy at 17px/400/1.47 — not 16px
- Alternate light and dark tiles for section rhythm
- Reserve `{rounded.pill}` for primary CTAs and action elements
- Apply shadow only to content imagery, never to cards/buttons/text
- Use `transform: scale(0.95)` as active/press state on every button
- Global nav in `{colors.surface-black}`

### Don't
- Don't introduce a second accent color
- Don't add shadows to cards, buttons, or text
- Don't use gradients as decorative backgrounds
- Don't set body copy at weight 500 (ladder: 300/400/600/700)
- Don't round full-bleed tiles
- Don't tighten line-height below 1.47 for body copy
- Don't mix radii grammars

## Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Small phone | ≤ 419px | Single-column, hero 28px |
| Phone | 420–640px | Single-column, hero 34px |
| Large phone | 641–735px | Tighter padding (48px) |
| Tablet portrait | 736–833px | Nav collapses to hamburger |
| Tablet landscape | 834–1023px | Full nav, 2-col grids |
| Small desktop | 1024–1068px | Hero 40px |
| Desktop | 1069–1440px | Full layout, 4–5 col grids |
| Wide desktop | ≥ 1441px | Content lock at 1440px |

### Touch Targets
- Minimum 44×44px for all interactive elements
- Primary buttons: ~44×100px (pill radius extends hit area)

### Collapsing Strategy
- Global nav: full → hamburger at 834px
- Sub-nav: full → category + CTA only at mobile
- Tiles: 2-col → 1-col at 834px; padding 80px → 48px
- Grids: 5-col → 4-col → 3-col → 2-col → 1-col
- Hero typography: 56px → 40px → 34px → 28px

## Design Tokens Quick Reference

```css
:root {
  --color-primary: #0066cc;
  --color-primary-focus: #0071e3;
  --color-primary-on-dark: #2997ff;
  --color-ink: #1d1d1f;
  --color-body: #1d1d1f;
  --color-body-on-dark: #ffffff;
  --color-body-muted: #cccccc;
  --color-ink-muted-80: #333333;
  --color-ink-muted-48: #7a7a7a;
  --color-divider-soft: #f0f0f0;
  --color-hairline: #e0e0e0;
  --color-canvas: #ffffff;
  --color-canvas-parchment: #f5f5f7;
  --color-surface-pearl: #fafafc;
  --color-surface-tile-1: #272729;
  --color-surface-tile-2: #2a2a2c;
  --color-surface-tile-3: #252527;
  --color-surface-black: #000000;
  --color-surface-chip-translucent: #d2d2d7;
  --font-display: "SF Pro Display", "Inter", system-ui, -apple-system, sans-serif;
  --font-body: "SF Pro Text", "Inter", system-ui, -apple-system, sans-serif;
  --shadow-product: 3px 5px 30px 0 rgba(0, 0, 0, 0.22);
  --radius-none: 0px;
  --radius-xs: 5px;
  --radius-sm: 8px;
  --radius-md: 11px;
  --radius-lg: 18px;
  --radius-pill: 9999px;
  --radius-full: 9999px;
  --space-xxs: 4px;
  --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 17px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-xxl: 48px;
  --space-section: 80px;
}
```
