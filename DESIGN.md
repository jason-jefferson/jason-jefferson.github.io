# Design System — Transit Atlas (Dark Concourse)

## Visual World

**Transit Atlas — Dark Concourse** (`seed:4dffb1e025e0d07d`) draws from mid-century Philadelphia transit concourse departure boards and enamel wayfinding signage. It pairs a riveted dark-slate architectural concourse ground with disciplined emerald, signal-orange, and cobalt enamel route bars, condensed neo-grotesk wayfinding headlines, and tabular schedule data.

## Palette & Contrast Tokens

Defined in [`src/app/globals.css`](src/app/globals.css):

| Token | Value | Role |
| --- | --- | --- |
| `--ground-concourse` | `#141b23` | Riveted concourse background |
| `--surface-header` | `#18212b` | Sticky route bar & footer terminus |
| `--surface-panel` | `#1b242f` | Station panels, timetable, status ledger |
| `--surface-elevated` | `#222e3c` | Panel headers, hover surfaces, portrait bar |
| `--surface-inset` | `#111820` | Junction frame, media/schematic wells |
| `--border-hairline` | `#2f3f50` | Structural panel & divider hairlines |
| `--border-strong` | `#4a5e75` | Active panel border, outline buttons, scrollbars |
| `--ink-primary` | `#f2f4f6` | Headlines, strong labels, primary values |
| `--ink-secondary` | `#c6d1dc` | Body copy, links, tech stacks |
| `--ink-muted` | `#98a9ba` | Secondary captions, years, metadata |
| `--header-emerald` / `--line-emerald` | `#146b43` / `#1f9d64` | Line `01` — Safety Champion Hub |
| `--header-orange` / `--line-orange` | `#a83d08` / `#ea6a1f` | Line `02` — PixelPolish |
| `--header-cobalt` / `--line-cobalt` | `#1d55c9` / `#3b78f7` | Line `03` — YouTube AI Knowledge Hub, primary CTA, career rail |
| `--focus-ring` | `#6aa0ff` | High-visibility keyboard `:focus-visible` outline |

All text/background pairings maintain WCAG AA+ contrast (`≥ 4.5:1` for body and badges). Colored badge chips use dark hue-tinted grounds (`--badge-*-bg`) paired with light hue-tinted text (`--badge-*-ink`).

## Typography

Self-hosted WOFF2 files live in `public/fonts/` with zero external CDN requests:

- **Display / Wayfinding:** `Barlow Condensed` (`600`, `700`, `800`) — uppercase architectural nameplates, station headers, and section titles (`line-height: 0.9–1.0`, tight tracking).
- **Body / UI:** `Public Sans` (`400`, `500`, `600`, `700`) — summaries, bullet lists, nav links, and form/control labels (`15px` base, `1.55` line height, `54–65ch` measure).
- **Tabular Data / Metadata:** `JetBrains Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` — status ledger rows, station numbers (`01`–`03`), dates, tech stacks, and schematic labels.

## Structural Patterns

- **JJ Enamel Roundel:** Cobalt circular emblem with signal-orange outer ring (`SiteHeader`, `SiteFooter`, and `HeadshotSlot` fallback).
- **Station Panel (`.station-panel`):** Crisp `6px`-radius dark slate panel with `1px` hairline border, full-width filled enamel header strip across the top (never a one-sided accent bar), and clean footer action row.
- **Interactive Route Junction (`HomeConcourse`):** Three horizontal transit lines (`01`, `02`, `03`) with white transfer rings that highlight/sync opacity with the project stations on hover, click, or keyboard focus (`aria-pressed`).
- **Asset Swap-In Slots (`AssetSlot`):** When `headshotSrc` or `screenshotSrc` is `null` in `src/data/portfolio.ts`, refined dark schematic frames render real verified module structures; once real images are placed in `public/images/` and wired in `src/data/portfolio.ts`, full-bleed `<img>` tags render cleanly inside the exact same frames.
- **Career Timetable:** Continuous vertical cobalt spine (`z-10`) connecting numbered station stop rings (`z-20`) colored by era/focus across `/` and `/experience`.

## Motion & Accessibility

- Respects `prefers-reduced-motion: reduce` globally (disables smooth scroll and animations).
- Uses a single calm `320ms` exponential settle (`concourseSettle`) from `opacity: 0.85` on initial load and `180ms` hover/focus transitions.
- Semantic HTML landmarks (`header`, `nav`, `main`, `article`, `aside`, `footer`), skip-to-content link, `aria-current="page"`, `aria-pressed`, descriptive `alt` text, and JSON-LD `Person` schema (without phone number).

## Static Export

Configured in `next.config.ts` with `output: "export"` and `images: { unoptimized: true }` for direct GitHub Pages hosting.
