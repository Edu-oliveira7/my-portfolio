---
name: "Cobalt & Lime — Modern Editorial"
description: "Crisp light-mode design system with 60% #F8FAFC ground, 30% vibrant cobalt blue (#1D3FBF) for navbar, featured cards, and titles, and 10% lime (#D9F24A) accents."
---

## Overview

**Cobalt & Lime — Modern Editorial** pairs a crisp `#F8FAFC` canvas with vibrant cobalt blue (`#1D3FBF`) for the navigation bar, featured sections/cards, and strong typography, punctuated by electric lime (`#D9F24A`) across primary CTAs, highlights, and interactive details.

- **Audience:** Founders, small businesses, agencies, and product teams seeking end-to-end digital solutions—from system architecture and web applications to UI/UX design.
- **Personality:** Energetic, architectural, modern, and commercially clear.
- **Do's and Don'ts:**
  - **Do** follow the 60-30-10 ratio: 60% `#F8FAFC` ground, 30% `#1D3FBF` cobalt blue for navbar, featured cards/sections, and strong headings, and 10% `#D9F24A` lime for CTAs and focal accents.
  - **Do** preserve generous negative space, asymmetrical editorial grids, and clear typographic hierarchy.
  - **Don't** use skill progress bars, percentage meters, or generic 3-column symmetric card grids.
  - **Don't** invent metrics, fake client numbers, or unprovided email addresses.

## Colors

The palette follows a 60-30-10 balance: `#F8FAFC` as the primary 60% canvas, `#1D3FBF` (vibrant cobalt blue) as the 30% structural color for navbar, featured cards, and titles, and `#D9F24A` (lime) as the 10% highlight accent.

```yaml
colors:
  background-primary: "#F8FAFC"
  background-secondary: "#EFF3F8"
  surface: "#FFFFFF"
  on-surface: "#1D3FBF"
  surface-container-low: "#EFF3F8"
  surface-container: "#FFFFFF"
  surface-container-high: "#E4EAF3"
  border-subtle: "#D5DCE8"
  outline: "#D5DCE8"
  outline-variant: "#E2E8F0"
  petrol: "#1D3FBF"
  on-petrol: "#F8FAFC"
  petrol-muted: "#475569"
  primary: "#D9F24A"
  on-primary: "#0F172A"
  primary-text: "#1D3FBF"
  indigo-luminous: "#1D3FBF"
  on-indigo-luminous: "#F8FAFC"
  indigo-soft: "#1D3FBF"
  on-indigo-soft: "#F8FAFC"
  text-primary: "#1D3FBF"
  text-secondary: "#475569"
  primary-10: "#192100"
  primary-20: "#2D3900"
  primary-80: "#D9F24A"
  primary-90: "#ECFA96"
```

## Typography

A three-font editorial and technical hierarchy: **Space Grotesk** commands attention on display and section headlines with tight tracking; **Inter** ensures effortless legibility across narrative copy and service descriptions; **JetBrains Mono** grounds technical metadata, stack tags, and interface micro-labels.

```yaml
typography:
  display-xl:
    fontFamily: "Space Grotesk"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.75px
```

## Layout & Spacing

The desktop experience uses a 12-column asymmetrical grid within a `1280px`–`1440px` container, allowing editorial offsets, overlapping visual frames, and generous breathing room. On tablet (`768px`) and mobile (`390px`), multi-column splits collapse cleanly into single-column editorial stacks with `20px`–`24px` page margins while preserving focal hierarchy.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 112px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through warm tonal layering (`#F6F4EF` ground -> `#ECE8DF` secondary -> `#FFFFFF` surface), crisp `#D8D3C7` hairline borders, and high-contrast `#0F4C5C` petrol blue anchor sections. Heavy drop shadows are avoided; interactive elevation relies on `#FF6B35` orange border illumination and clean surface shifts.

## Shapes

Architectural precision with controlled softness: sharp technical tags (`4px`), structured cards and mockups (`12px`–`16px`), and pill-shaped or subtly chamfered action triggers (`8px`–`9999px`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels deliberate, fluid, and cinematic. Micro-interactions respond crisply within `150ms`, while section reveals and 3D camera/element transitions decelerate smoothly over `450ms`. Always honor `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  cinematic-reveal:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, thoughtful, and grounded in craft—never hyperbolic or agency-inflated. Speaks in first person ("Desenvolvo", "Transformo") in Portuguese.
- **Capitalisation:** Sentence case for headlines and body copy; uppercase tracked `JetBrains Mono` reserved strictly for technical metadata, stack pills, and discipline tags.
- **Button and action labels:** Clear action verbs ("Explorar projetos", "Vamos conversar", "Entrar em contato", "Ver GitHub", "Conectar no LinkedIn").
- **Integrity:** Zero invented metrics, zero fabricated email addresses, and honest representation of skills without percentage bars.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
