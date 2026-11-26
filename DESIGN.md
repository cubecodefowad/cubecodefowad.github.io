# Design system — fowad.lol

Personal portfolio for Muhammad Fowad. Surface mode: Persuade / Experience —
the page has to earn a decision (study, collaborate, hire) while letting the
work itself lead.

## The world

“Deep survey”: a white field, black type, one full-bleed black band, hairline
rules instead of cards, and a display grotesque with optical sizing. The page
carries no hue at all; the only colour on it is the photograph of Muhammad.
Evidence (screenshots, credentials, the endorsement) is framed, never decorated.

## Palette

Monochrome only — white, black, and the greys between them.

| Token           | Value     | Role                                        |
| --------------- | --------- | ------------------------------------------- |
| `--ink`         | `#FFFFFF` | Page ground, fixed header, footer           |
| `--ink-raised`  | `#F4F4F4` | Screenshot plates, portrait ground, dialog  |
| `--accent`      | `#0A0A0A` | Primary action, endorsement band, email     |
| `--accent-dim`  | `#333333` | Primary action hover                        |
| `--paper`       | `#0A0A0A` | Headings and primary copy                   |
| `--paper-dim`   | `#3F3F3F` | Long-form body copy, links                  |
| `--muted`       | `#6E6E6E` | Labels, dates, captions                     |
| `--line`        | `rgba(10,10,10,.14)` | Hairline rules                  |
| `--line-strong` | `rgba(10,10,10,.32)` | Plate and control borders       |

Contrast: ink on white 19:1 · paper-dim on white 10.4:1 · muted on white 5.2:1 ·
white on ink 19:1 · white at 72% on ink 10:1.

## Type

- **Display:** Bricolage Grotesque (self-hosted variable, 300–800, optical
  sizing auto) — name, section titles, work titles, email, pull quote.
- **Body:** Hanken Grotesk (self-hosted variable, 300–800) — copy, links,
  labels, meta.

Scale: display `clamp(3rem, 7.2vw, 5.5rem)` · h2 `clamp(2rem, 3.8vw, 3.25rem)`
· h3 `clamp(1.5rem, 2.2vw, 2rem)` · lede `clamp(1.19rem, 1.5vw, 1.44rem)` · base
`1.0625rem` · small `.875rem`. Headings 600 weight, `-0.03em` to `-0.038em`;
measure 46–60ch. No uppercase-tracked labels anywhere.

## Layout

Shell `77.5rem` max with `clamp(1.25rem, 5vw, 3.5rem)` gutters. Section rhythm
`clamp(4rem, 7.5vw, 6.5rem)`; more space above a heading than below it. Rows are
hairline-separated, not cards: work 5/7 fr, about 3/6/3 fr, roles 4/6/2 fr,
credentials 7/3/2 fr. Mobile collapses each to one column, with the screenshot
after its copy and credential links held to the right.

## Components

- `.plate` — one 1px border, 14px radius, no shadow. Screenshots keep their
  native 2.19:1 capture ratio so none of the UI is cropped, held at
  `saturate(.94)` and restored to full colour on hover.
- `.portrait` — 4:5 plate at natural colour. No grade, tint or overlay.
- `.btn--primary` — black fill, white label; `.btn--ghost` — hairline border,
  fills black on hover.
- `.link-arrow` — 1px underline at 32% black, arrow nudges on hover.
- `.cred` — hairline table row with a 3% black hover wash.
- `#endorsement` — the single inverted black band (full-bleed).
- `.resume-modal` — raised light panel, strong hairline, `margin: auto` to restore
  native `<dialog>` centring against the global reset.

## Motion

One authored entrance: a 0.7s ease-out reveal from 1.35rem (IntersectionObserver,
one-shot) plus a 1.1s clip wipe on the portrait. Hover transitions run 0.45s on
`cubic-bezier(.22,1,.36,1)`. `prefers-reduced-motion` disables all of it and
content ships visible without JS.

## Assets

Self-hosted woff2 for both faces. Every raster has a WebP source with the
original PNG fallback via `<picture>`; project screenshots are generated at
1400px wide.

## Rules

- White, black and neutral greys only. No hue in chrome, states or decoration.
- One inverted band per page. Do not add a second.
- One border **or** one shadow per surface, never both.
- The portrait ships untouched; never tint, grade or duotone it.
- Hairlines carry structure; cards are the fallback, not the default.
