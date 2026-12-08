---
name: IM Review
description: Technical Workspace desktop Operate UI for PR, Jira, Gmail, Calendar, and AI review.
colors:
  background: "#f7faf7"
  surface: "#f7faf7"
  surface-dim: "#d9deda"
  surface-bright: "#f7faf7"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f2f5f3"
  surface-container: "#ebefec"
  surface-container-high: "#e4e9e6"
  surface-container-highest: "#dde3df"
  surface-variant: "#e4e9e6"
  on-background: "#181c1b"
  on-surface: "#181c1b"
  on-surface-variant: "#3e4945"
  inverse-surface: "#2d3130"
  inverse-on-surface: "#eff2ef"
  chrome: "#111318"
  chrome-foreground: "#ffffff"
  chrome-muted: "#889096"
  chrome-recessed: "#1e222b"
  primary: "#59d796"
  on-primary: "#0e3220"
  primary-container: "#d4f7e1"
  on-primary-container: "#0e3220"
  inverse-primary: "#59d796"
  accent: "#d4f7e1"
  link: "#10b05d"
  secondary: "#55655c"
  on-secondary: "#ffffff"
  secondary-container: "#ebefec"
  on-secondary-container: "#181c1b"
  tertiary: "#147347"
  on-tertiary: "#ffffff"
  tertiary-container: "#e7faf0"
  on-tertiary-container: "#147347"
  outline: "#6e7a75"
  outline-variant: "#bec9c4"
  border: "#d8dce7"
  error: "#d93735"
  on-error: "#ffffff"
  error-container: "#fbe6e3"
  on-error-container: "#c0362c"
  success: "#147347"
  success-container: "#e7faf0"
  on-success-container: "#147347"
  warning: "#9a3412"
  warning-container: "#fff1e6"
  on-warning-container: "#9a3412"
  stream-github: "#eaf2ee"
  stream-github-border: "#d0e0d7"
  stream-github-fg: "#0e3220"
  stream-jira: "#fef6e9"
  stream-jira-border: "#fde2b8"
  stream-jira-fg: "#8a4c07"
  stream-gmail: "#edf4fe"
  stream-gmail-border: "#c6dcfc"
  stream-gmail-fg: "#194b8c"
  stream-calendar: "#f3effc"
  stream-calendar-border: "#ddcff7"
  stream-calendar-fg: "#4b2b85"
  stream-ai: "#e7faf0"
  stream-ai-border: "#bdebd0"
  stream-ai-fg: "#147347"
  background-dark: "#0a1812"
  surface-dark: "#0f2119"
  on-surface-dark: "#e8f0ea"
  on-surface-variant-dark: "#a5b8ac"
  border-dark: "#1f3a2b"
  primary-dark: "#59d796"
  on-primary-dark: "#05291c"
typography:
  headline-xl:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.1875
  headline-lg:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2727
  headline-md:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3333
  headline-sm:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
  title-md:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.375
  body-lg:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4286
  body-md:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4286
  body-sm:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.3333
  label-md:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4286
  label-sm:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.3333
  code-md:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.38
  code-sm:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.36
  key-shortcut:
    fontFamily: "Plus Jakarta Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.25rem"
  "2xl": "1.5rem"
  window: "1.75rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.875rem"
  lg: "1.25rem"
  xl: "1.75rem"
  gutter: "1rem"
  margin: "1.25rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.on-primary-container}"
    textColor: "{colors.on-primary}"
  button-accent:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    rounded: "{rounded.full}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  button-destructive:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    rounded: "{rounded.full}"
  input:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
    height: "36px"
  surface-card:
    backgroundColor: "{colors.surface-container-lowest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "0"
  badge:
    rounded: "{rounded.full}"
    fontSize: "0.6875rem"
    height: "22px"
---

# Design System: IM Review

## Overview

**Creative North Star: "Technical Workspace"**

Aligned to the Google Stitch export (`docs/design/stitch-export/technical_workspace`) with a softer pastel brand. IM Review is a calm engineering work desk: soft chalk canvas, deep chrome navigation, muted mint accents, and dense scanable lists for PRs, Jira, Gmail, Calendar, and AI review.

**Key Characteristics:**
- Soft off-white canvas with layered surface containers
- Mint (`#59D796`) for primary actions with dark-green text; chrome stays black
- Plus Jakarta Sans (local variable font, weight 400–800) for all UI text, one family only (no monospace); fallback is system UI sans-serif
- Lucide icons (not Material Symbols)
- Soft card elevation, no card borders; pill status badges

## Colors

### Brand & chrome
- **Primary** `#59D796` (mint) / dark `#59D796`: primary fills and active elements; text on it is `on-primary` `#0E3220` (dark `#05291C`), never white
- **Primary container / Accent** `#D4F7E1` / dark `#0B4931`: soft backgrounds, chips, selected cards
- **Link** `#10B05D` / dark `#59D796`: link text (`text-link`); darker than primary so it reads on light surfaces
- **Chrome** `#111318` / dark `#07090D`: black top navigation shell
- **Canvas** `#F7FAF7`: work surface background
- **Border** `#D8DCE7`; cards have no border

### Semantic streams (pastel cards)
- GitHub: bg `#EAF2EE` / border `#D0E0D7` / fg `#0E3220`
- Jira: bg `#FEF6E9` / border `#FDE2B8` / fg `#8A4C07`
- Gmail: bg `#EDF4FE` / border `#C6DCFC` / fg `#194B8C`
- Calendar: bg `#F3EFFC` / border `#DDCFF7` / fg `#4B2B85`
- AI / success: bg `#E7FAF0` / border `#BDEBD0` / fg `#147347`

### Status
Same family as transaction status: Error `#D93735` (soft `#FBE6E3` / `#C0362C`), Warning/pending `#9A3412` on `#FFF1E6`, Success `#147347` on `#E7FAF0`. Always pair color with a text label.

### Named Rules
**The Mint Rule.** Mint is a fill, not a text color on light surfaces; link text uses `link`. Text on mint is always `on-primary` (dark green), never white.

## Typography

**UI text:** Plus Jakarta Sans, loaded locally (`@fontsource-variable/plus-jakarta-sans`), fallback system UI sans-serif  
**Mono utilities** (`font-mono`, `font-keycap`, `<code>`) also resolve to Plus Jakarta Sans

### Hierarchy
- Scale: Display 32/38 · H1 22/28 · H2 18/24 · H3 16/22 (all 700) · body 14/20 (400, bold 700) · caption 12/16 (400, bold 700) · tiny 10/14 (600)
- Headline XL→SM map to Display→H3; Body LG and MD are both 14/20 (Body MD is the default body)
- Title MD / Body LG–SM for content
- Label MD/SM for chips and filters
- Code MD/SM + key-shortcut (`0.625rem`) for `⌘K`, branches, issue keys

## Layout & Spacing

8px-adjacent rhythm via `xs/sm/md/lg/xl` plus `gutter` and `margin`. Desktop-first; foundation tokens only — page chrome composition comes later.

## Elevation & Depth

Cards use a subtle dual-layer shadow, no border. Floating modules use stronger float shadow. Prefer surface-container steps over heavy gradients.

## Shapes

- Buttons and badges: `full` (pill); other controls: `md` (0.75rem)
- Panels: `lg`–`xl`
- Status badges / pills: `full` (9999px)
- Window shell (mock only): `window` (1.75rem) — not used in Tauri chrome

## Components (foundation)

### Buttons
Pill, bold, 8px icon gap. Sizes: sm 36px (12/700), default 44px (14/700), lg 52px, icon 44×44, icon-sm 36×36. Variants: primary (teal), accent, outline, ghost, secondary, destructive. States: hover/pressed darker, 2px focus outline with 2px offset, disabled 40% opacity.

### Icon buttons
Square `icon` / `icon-sm` using the same variants.

### Badges
Pill, weight 600, no icon-only use. Sizes: sm 18px (9px text), md 22px (11px, default), lg 26px (12px). Variants: neutral, primary, accent, success, warning, error, outline, plus stream variants (github/jira/gmail/calendar/ai). Prefer md or lg for important info.

### Tabs
Pill track on `surface-container-low`; active trigger on `surface-container-lowest` with soft shadow.

### Cards
`surface-card` utility / `Card` primitive: lowest container, 10px radius, card shadow, no border.

### Inputs
Bordered fields on lowest surface; focus ring uses `primary-container`.

## Do's and Don'ts

### Do
- **Do** use semantic tokens (`bg-background`, `text-on-surface`, `border-border`) over raw neutrals for new UI.
- **Do** keep Lucide as the icon set.
- **Do** keep existing logo assets.

### Don't
- **Don't** ship fake macOS traffic lights inside the Tauri window.
- **Don't** paste Stitch HTML/CDN Tailwind/Material Symbols.
- **Don't** replace auth, APIs, or routes as part of the foundation pass.
