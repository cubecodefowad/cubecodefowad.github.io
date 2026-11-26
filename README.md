# fowad.lol

Personal portfolio for **Muhammad Fowad** — AI and software developer in Al Khobar, Saudi Arabia. The site presents selected work, background, experience, credentials and an endorsement in a single scrolling page.

Live at [fowad.lol](https://fowad.lol).

The project began life as the Simplefolio template. The markup, styles and scripts are now a ground-up rewrite; no Bootstrap, jQuery, Popper or tilt library remains.

---

## Tech stack

| Layer       | Choice                                                              |
| ----------- | ------------------------------------------------------------------- |
| Bundler     | [Parcel](https://parceljs.org/) 2.16                                  |
| Styles      | SCSS (Dart Sass 1.105) compiled by `@parcel/transformer-sass`        |
| Scripting   | Vanilla JavaScript, ES modules — no framework, no runtime dependencies |
| Markup      | Hand-written semantic HTML in a single `src/index.html`              |
| Fonts       | Self-hosted variable WOFF2 (no Google Fonts request)                 |
| Images      | WebP with PNG fallback via `<picture>`                               |
| Formatting  | Prettier                                                             |
| Deployment  | GitHub Actions → GitHub Pages, custom domain via `CNAME`             |

There is no server, database, API or build-time templating. Parcel hashes and minifies the one HTML entry, the Sass entry and the asset files, and the result in `dist/` is a fully static site.

### Why these choices

- **Parcel** over a hand-rolled toolchain: zero config for HTML, SCSS, images and ES modules, with content hashing and minification out of the box. `npm run build` is the whole pipeline.
- **SCSS with plain custom properties**: tokens live once as CSS variables in `:root` (so fluid rhythm can be tuned at runtime), with Sass mirrors for `rgba()`/`mix()` work inside partials.
- **No JavaScript framework**: the page is content, not an application. The four small modules total a few KB and the page is fully readable with JS disabled.

---

## Typography

Both faces are **self-hosted variable fonts**, declared in `src/sass/abstracts/_tokens.scss` with `font-display: swap` and a 300–800 weight axis.

| Role    | Family               | File                                    | Used for                                                  |
| ------- | -------------------- | --------------------------------------- | --------------------------------------------------------- |
| Display | Bricolage Grotesque  | `src/assets/fonts/bricolage-grotesque-latin.woff2` | Name, section titles, work titles, email, pull quote |
| Body    | Hanken Grotesk       | `src/assets/fonts/hanken-grotesk-latin.woff2`      | Copy, links, labels, meta                            |

Type scale, defined as custom properties:

| Token          | Value                          |
| -------------- | ------------------------------ |
| `--fs-display` | `clamp(3rem, 7.2vw, 5.5rem)`   |
| `--fs-h2`      | `clamp(2rem, 3.8vw, 3.25rem)`  |
| `--fs-h3`      | `clamp(1.5rem, 2.2vw, 2rem)`   |
| `--fs-lede`    | `clamp(1.1875rem, 1.5vw, 1.4375rem)` |
| `--fs-base`    | `1.0625rem`                    |
| `--fs-sm`      | `0.875rem`                     |

Headings are 600 weight with `-0.03em` to `-0.038em` tracking; body measure is held to 46–60ch. No uppercase-tracked labels anywhere.

---

## Colour scheme

Monochrome by rule: white, black and the neutral greys between them — no hue in chrome, states or decoration.

| Token           | Value                | Role                                          |
| --------------- | -------------------- | --------------------------------------------- |
| `--ink`         | `#FFFFFF`            | Page ground, fixed header, footer             |
| `--ink-raised`  | `#F4F4F4`            | Screenshot plates, dialog ground              |
| `--accent`      | `#0A0A0A`            | Primary action, endorsement band, email       |
| `--accent-dim`  | `#333333`            | Primary action hover                          |
| `--paper`       | `#0A0A0A`            | Headings and primary copy                     |
| `--paper-dim`   | `#3F3F3F`            | Long-form body copy, links                    |
| `--muted`       | `#6E6E6E`            | Labels, dates, captions                       |
| `--line`        | `rgba(10,10,10,.14)` | Hairline rules                                |
| `--line-strong` | `rgba(10,10,10,.32)` | Plate and control borders                     |

Measured contrast against white: ink 19:1, paper-dim 10.4:1, muted 5.2:1. White on the black band is 19:1; white at 72% on black is 10:1.

The nav tokens are declared twice on purpose: as CSS custom properties in `:root` for use in styles, and as Sass variables (`$ink`, `$paper`, `$accent`…) for colour maths inside partials. Change both when changing the palette.

---

## Layout system

- **Shell**: `77.5rem` max width, `clamp(1.25rem, 5vw, 3.5rem)` gutters (`--shell`, `--gutter`).
- **Section rhythm**: `clamp(4rem, 7.5vw, 6.5rem)`, with more space above a heading than below it (`--section-y`).
- **Structure through hairlines, not cards**: work rows are `5fr / 7fr`, about `3fr / 6fr / 3fr`, roles `4fr / 6fr / 2fr`, credentials `7fr / 3fr / 2fr`.
- **Breakpoints**: 600 / 768 / 900 / 1200px, exposed through the `respond($breakpoint)` mixin (`phone`, `tab-port-sm`, `tab-port`, `tab-land`).
- Mobile collapses each row to one column, screenshot after its copy, credential links held right.

### Components

- `.plate` — 1px border, 14px radius, no shadow. Screenshots keep their native 2.19:1 capture ratio so no UI is cropped, shown at `saturate(.94)` and restored to full colour on hover.
- `.btn--primary` — black fill, white label. `.btn--ghost` — hairline border, fills black on hover.
- `.link-arrow` — 1px underline at 32% black, arrow nudges on hover.
- `.cred` — hairline table row with a 3% black hover wash.
- `#endorsement` — the single inverted black band, full-bleed.
- `.resume-modal` — native `<dialog>` with `showModal()` (focus trap, Esc-to-close, inert background).

---

## Project structure

```
src/
  index.html            # single page: hero, work, about, experience,
                        # endorsement, credentials, contact, footer, dialog
  index.js              # entry: boots the four behaviour modules
  styles.scss           # Sass entry, imports partials in order
  sass/
    abstracts/          # _tokens.scss (fonts, palette, scale), _mixins.scss
    base/               # _reset.scss, _typography.scss, _copy-guard.scss
    components/         # _buttons.scss, _plate.scss, _modal.scss
    layout/             # _nav.scss, _footer.scss
    sections/           # _hero.scss _work.scss _about.scss _experience.scss
                        # _endorsement.scss _credentials.scss _contact.scss
  scripts/
    reveal.js           # one-shot IntersectionObserver entrances
    nav.js              # sticky-header state, scroll-spy, mobile menu
    resumeDialog.js     # <dialog> control for the resume button
    copyGuard.js        # cancels copy/cut/paste/context menu/drag/select
  assets/               # project screenshots (PNG + WebP), fonts
.github/workflows/
  gh-pages.yml          # build and deploy to GitHub Pages
CNAME                   # fowad.lol
DESIGN.md               # the design system: palette, type, layout, rules
```

Sass partials are imported by `styles.scss` in a fixed order — tokens and mixins first, then base, components, layout, sections. The `@import` syntax is legacy Sass and emits deprecation warnings during the build; it is kept to match Parcel's Sass setup.

---

## Behaviour and accessibility

- **Progressive enhancement**: a tiny inline script in `<head>` adds a `.js` class. Reveal states are scoped to that class, so content is visible and complete without JavaScript.
- **Motion**: one authored entrance — a 0.7s ease-out reveal from `1.35rem` (IntersectionObserver, one-shot). Hover transitions run 0.45s on `cubic-bezier(.22,1,.36,1)`. `prefers-reduced-motion: reduce` disables all of it.
- **Navigation**: header gains its hairline after 8px of scroll; the current section is marked with `aria-current` by reading position (45% of viewport height) inside `requestAnimationFrame`; the mobile `<details>` menu closes on link click, Escape, or outside click.
- **Focus and semantics**: skip link, visible `:focus-visible` rings, `aria-labelledby` on the dialog, screen-reader-only labels where icons carry meaning, decorative SVGs marked `aria-hidden`.
- **Copy guard**: `copyGuard.js` cancels copy, cut, paste, context menu, drag and selection, skipping form fields. This deters casual copying only — the markup is still downloadable, and disabling JS or using devtools bypasses it.

---

## Getting started

Requires Node.js. `.nvmrc` pins **16.14.2**, while CI builds on Node 20 — anything recent works.

```bash
npm ci          # install exact dependencies from package-lock.json
npm start       # Parcel dev server at http://localhost:1234
npm run build   # production build into dist/
```

Other scripts: none. `npm start` serves `src/index.html` with hot reload; `npm run build` minifies HTML/CSS/JS, hashes asset filenames and writes `dist/`.

> Keep `package-lock.json` in sync. There is no test suite or linter script; formatting is handled by Prettier (`.prettierrc` is intentionally empty, so the defaults apply).

---

## Deployment

Pushing to `main` triggers `.github/workflows/gh-pages.yml`:

1. Check out the repo and set up Node 20 with npm caching.
2. `npm ci`, then `npm run build`.
3. `actions/configure-pages` → `actions/upload-pages-artifact` with `path: dist`.
4. `actions/deploy-pages` publishes to GitHub Pages.

The workflow deploys a build artifact — not a `gh-pages` branch — because Pages for this repository is served by GitHub Actions. Pushing `dist/` to a branch would publish uncompiled source. Concurrency is grouped on `pages` so a newer push supersedes a queued one. `CNAME` points the site at `fowad.lol`.

---

## Assets

- Every raster ships a WebP source with the original PNG fallback through `<picture>`.
- Project screenshots are captured at 1400px wide and displayed at a 2.19:1 ratio without cropping.
- Fonts are two subset Latin WOFF2 files (~77 KB and ~35 KB), loaded from `src/assets/fonts` and fingerprinted by Parcel at build time.

---

## Design documentation

`DESIGN.md` is the source of truth for the visual system: the “deep survey” concept, palette table with contrast figures, type scale, layout grids, component rules and motion. Notable rules there:

- White, black and neutral greys only — no hue in chrome, states or decoration.
- One inverted band per page.
- One border **or** one shadow per surface, never both.

---

## Licence

MIT — see [LICENSE](LICENSE). © 2026 Muhammad Fowad.
