# maxtorres2.github.io

**Live site: [https://maxtorres2.github.io](https://maxtorres2.github.io)**

Personal portfolio site for Max Torres — a single-page React app deployed to GitHub Pages.

## Tech stack

- React 18 + TypeScript 5
- Vite 5 (dev server and build)
- Plain CSS (no Tailwind, no CSS-in-JS)
- Vitest 2 + Testing Library (unit tests)

---

## Run locally

**Prerequisites**: Node.js 18+ and npm.

```bash
git clone https://github.com/maxtorres2/maxtorres2.github.io.git
cd maxtorres2.github.io
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`. It hot-reloads on every file save.

To preview the production build locally:

```bash
npm run build
npm run preview
```

`preview` serves the `dist/` folder at `http://localhost:4173`.

---

## Tests

```bash
npm test                # single run
npm run test:watch      # watch mode — re-runs on save
npm run test:coverage   # run + generate coverage report in coverage/
```

16 unit tests covering `LinkButton`, `LinkButtonRow`, and `App`. All tests must pass before merging.

---

## Lint

```bash
npm run lint
```

Zero warnings are allowed (`--max-warnings 0`).

---

## Deploy

Pushes to `main` trigger the GitHub Actions workflow at `.github/workflows/static.yml`, which builds and deploys to GitHub Pages automatically. No manual deploy step is needed.

---

## Iterating with Kiro

[Kiro](https://kiro.dev/) is an AI development assistant that understands this codebase through the steering documents in `.kiro/steering/`. Steering docs describe the architecture, design system, and conventions so that Kiro (or any other AI agent) can make consistent changes without re-discovering them.

### Install Kiro CLI

```bash
# macOS (Homebrew)
brew install kiro

# or via npm
npm install -g @kiro/cli
```

Then authenticate:

```bash
kiro login
```

### Start a Kiro session in this repo

```bash
cd maxtorres2.github.io
kiro
```

Kiro reads the steering docs automatically and uses them as context. Example prompts:

- *"Add a blog section below the social links"*
- *"Change the accent color to purple and update the styling doc"*
- *"Write a test for a new component I just added"*

### Steering documents

| File | Purpose |
|------|---------|
| `.kiro/steering/project.md` | Stack, file map, content, conventions |
| `.kiro/steering/styling.md` | Color palette, typography, layout rules |
| `.kiro/steering/testing.md` | Test stack, mock patterns, what to test |

Edit these docs when you make architectural changes so future sessions start with accurate context.

---

## Project structure

```
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── index.tsx               # React root mount
│   ├── index.css               # Global reset
│   ├── test-setup.ts           # Vitest setup
│   ├── app/
│   │   ├── app.tsx
│   │   ├── app.css
│   │   ├── app.test.tsx
│   │   └── index.ts
│   └── components/
│       ├── link-button/
│       │   ├── link-button.tsx
│       │   ├── link-button.css
│       │   ├── link-button.test.tsx
│       │   └── index.ts
│       └── link-button-row/
│           ├── link-button-row.tsx
│           ├── link-button-row.css
│           ├── link-button-row.test.tsx
│           └── index.ts
├── .kiro/steering/             # AI context docs
├── .github/workflows/
│   └── static.yml              # GitHub Pages deploy
├── vite.config.ts
├── tsconfig.json
└── package.json
```
