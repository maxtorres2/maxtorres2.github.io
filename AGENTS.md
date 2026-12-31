# Agent Context — maxtorres2.github.io

This file is the canonical AI context for this repository. It is read by Kiro (via `.kiro/steering/`), OpenAI Codex, and any other ACP-compatible agent. Update it when you make architectural, design, or convention changes.

---

## Project

Personal portfolio site for Max Torres. Single-page React app, deployed to GitHub Pages via the `gh-pages` branch through GitHub Actions.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build | Vite 5 |
| Language | TypeScript 5 |
| Styling | Plain CSS (no Tailwind, no CSS-in-JS) |
| Icons | react-icons (io5) |
| Typewriter | typewriter-effect |
| Tests | Vitest 2 + Testing Library |
| Test env | happy-dom |
| Deploy | GitHub Actions → GitHub Pages |

## Content (do not change without being asked)

- Name: Max Torres
- Typewriter text: `// Software Engineer`
- Links: GitHub (`maxtorres2`), LinkedIn (`maxtorres2`)

## File Map

```
index.html                      – HTML entry point, meta tags, lang="en"
src/
  index.tsx                     – React root mount
  index.css                     – Global reset, body styles, prefers-reduced-motion
  test-setup.ts                 – Vitest setup (imports jest-dom matchers)
  app/
    app.tsx                     – Top-level App component
    app.css                     – Page layout and typography
    app.test.tsx                – Unit tests for App
    index.ts                    – Re-export
  components/
    link-button/                – Single <a> styled as an icon button
    link-button-row/            – Row of three LinkButton instances
.kiro/steering/                 – Kiro-specific pointers (source of truth is this file)
AGENTS.md                       – This file
```

## Code Conventions

- No inline comments in source files.
- Named exports preferred; one component per file.
- CSS file co-located with its component, imported directly in the TSX file.
- Test file co-located with the component it tests (`*.test.tsx`).
- Fixed `px` units for all sizing. The only exceptions are `min-height: 100vh` and `padding` values intended to keep content off screen edges.
- One breakpoint: `max-width: 480px`.

---

## Design System

### Background

`#13171f` base with two layered radial gradients — a blue glow (`rgba(56,139,253,0.13)`) at the top center and a faint secondary (`rgba(88,166,255,0.06)`) at the bottom right.

### Color Palette

| Token | Value | Contrast on `#13171f` | Usage |
|-------|-------|-----------------------|-------|
| Background | `#13171f` | — | Page background |
| Surface | `rgba(255,255,255,0.04)` | — | Button default background |
| Border default | `rgba(255,255,255,0.10)` | — | Button border at rest |
| Border active | `#388bfd` | — | Button border on hover, focus ring |
| Text primary | `#f0f6fc` | 15.8:1 | Headings, hover text |
| Text muted | `#adbac7` | 7.2:1 | Icon buttons at rest |
| Accent | `#388bfd` | — | Gradient start, divider, focus outline |
| Accent light | `#79c0ff` | 5.1:1 | Typewriter text, gradient end |

All foreground colors meet WCAG 2.1 AA.

### Typography

- Headings: `"Inter", "Segoe UI", system-ui, -apple-system, sans-serif` — 56px desktop / 40px mobile, weight 700.
- Typewriter: `"JetBrains Mono", "Fira Code", "Cascadia Code", Consolas, monospace` — 18px desktop / 15px mobile.
- No web fonts loaded via `<link>` or `@import`.

### Interactive States (buttons/links)

```
default  → color #adbac7, border rgba(255,255,255,0.10), background rgba(255,255,255,0.04)
hover    → color #f0f6fc,  border #388bfd, background rgba(56,139,253,0.12), translateY(-2px)
active   → translateY(0)
focus    → outline 2px solid #388bfd, offset 3px
```

Transitions: `0.15s ease` color/background/border, `0.1s ease` transform.

---

## Accessibility (WCAG 2.1 AA)

### Implemented

- `<html lang="en">` on the document.
- `<meta name="description">` in `index.html`.
- `aria-label` on all icon-only buttons (`ariaLabel` prop on `LinkButton`).
- `aria-hidden="true"` on decorative SVG icons and the `<hr>` divider.
- `aria-label="Software Engineer"` on the typewriter wrapper so screen readers announce the full text without waiting for the animation.
- `role="list"` + `aria-label="Social links"` on the link row.
- `rel="noopener noreferrer"` on every `target="_blank"` link.
- `:focus-visible` outline on every interactive element.
- `prefers-reduced-motion` rule in `index.css` collapses all transitions/animations to `0.01ms`.

### Checklist for new components

- [ ] Contrast ≥ 4.5:1 for text, ≥ 3:1 for UI components/icons.
- [ ] Keyboard reachable, logical tab order, visible focus ring.
- [ ] `aria-label` on any icon-only interactive element.
- [ ] `aria-hidden` on any purely decorative element.
- [ ] Animations suppressed by the existing `prefers-reduced-motion` rule.
- [ ] Semantic HTML (`<button>` for actions, `<a>` for navigation).

### Manual test steps

1. Tab through the page from the browser address bar — every link reachable, focus ring visible.
2. Activate each link with Enter.
3. Zoom to 200% — no overflow or clipping.
4. VoiceOver (`⌘F5` on macOS) — confirm name, subtitle, and all three link labels are announced.

### Automated

```bash
npx @axe-core/cli http://localhost:5173
```

---

## Tests

### Commands

| Command | What it does |
|---------|-------------|
| `npm test` | Single run |
| `npm run test:watch` | Watch mode |
| `npm run test:coverage` | Run + V8 coverage report in `coverage/` |

### Coverage

16 unit tests across three files:

| File | Tests |
|------|-------|
| `link-button.test.tsx` | href, rel, target, aria-label, class, children |
| `link-button-row.test.tsx` | each URL, target, label, link count, rel |
| `app.test.tsx` | heading, typewriter, social links, root class |

### Mocking `typewriter-effect`

It has DOM side effects that break in the test environment. Mock it in any test that renders `<App />`:

```ts
vi.mock("typewriter-effect", () => ({
  default: ({ onInit }: { onInit: (tw: unknown) => void }) => {
    const typewriter = {
      typeString: vi.fn().mockReturnThis(),
      start: vi.fn().mockReturnThis(),
    };
    onInit(typewriter);
    return <span data-testid="typewriter">// Software Engineer</span>;
  },
}));
```

---

## GitHub Actions Workflow

Defined in `.github/workflows/static.yml`. Current action versions:

| Action | Version |
|--------|---------|
| `actions/checkout` | v4 |
| `actions/setup-node` | v4 (Node 20) |
| `actions/configure-pages` | v5 |
| `actions/upload-pages-artifact` | v3 |
| `actions/deploy-pages` | v4 |

Install step uses `npm ci` (not `npm install`) for reproducible builds. Keep all action versions current — v3 and below of the artifact actions are deprecated as of January 2025.

## SEO and Indexability

The site is indexable by search engines:

- `robots.txt` in `public/` allows all crawlers (`Disallow:` is empty).
- `sitemap.xml` in `public/` lists the single URL with `changefreq: monthly`.
- `<link rel="sitemap">` in `index.html` points crawlers to the sitemap.
- `<meta name="description">` provides the search result snippet.
- Open Graph tags (`og:type`, `og:url`, `og:title`, `og:description`) enable rich previews on social platforms and in messaging apps.
- Twitter Card tags (`twitter:card`, `twitter:title`, `twitter:description`) enable rich previews on X/Twitter specifically.
- `<html lang="en">` helps search engines categorize the content by language.

**Limitation**: this is a client-side React SPA. Googlebot can execute JavaScript and will index the rendered content. Other crawlers that do not execute JS will only see the empty `<div id="root">`. If broader crawler coverage matters in future, consider adding static pre-rendering or moving the visible text into the HTML shell.

## Running Locally

```bash
npm install
npm run dev        # http://localhost:5173, hot reload
npm run build
npm run preview    # http://localhost:4173, production build
```

---

## Iterating with AI Agents

### Kiro

Steering docs live in `.kiro/steering/` and point here. Kiro loads them automatically when you start a session in this directory.

```bash
kiro
```

Install: `brew install kiro` or `npm install -g @kiro/cli`, then `kiro login`.

### Other agents (Codex, etc.)

This file (`AGENTS.md`) is loaded automatically by OpenAI Codex and compatible tools.
