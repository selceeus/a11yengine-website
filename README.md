# a11yengine-website

Marketing website for A11yEngine.

## About

This project is the public-facing marketing website for **A11yEngine**, an enterprise web accessibility auditing and risk management platform.

The site communicates A11yEngine's value to decision-makers, accessibility teams, and technical stakeholders who need to monitor accessibility compliance, reduce legal risk, and improve digital experiences at scale.

## Project Goals

- Explain A11yEngine's core platform capabilities in clear business and technical language.
- Build trust through strong positioning around governance, compliance, and risk reduction.
- Support lead generation through product messaging, conversion-focused page structure, and contact/demo pathways.

## Core Messaging Areas

- Enterprise accessibility auditing and continuous monitoring.
- Risk management and compliance support.
- Visibility and reporting for accessibility posture across web properties.
- Actionable remediation insights for product and engineering teams.

## Stack

- **[TailPress](https://tailpress.io)** — WordPress theme framework (v5)
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility-first CSS via `@tailwindcss/vite`
- **[Basecoat UI](https://basecoatui.com)** — shadcn/ui-style components with no React required
- **[Vite 6](https://vitejs.dev)** — asset bundling and dev server

## Requirements

- PHP 8.1+
- Node.js 18+
- Composer

## Getting Started

**Install PHP dependencies:**

```bash
composer install
```

**Install JS dependencies:**

```bash
npm install
```

**Start the dev server:**

```bash
npm run dev
```

**Build for production:**

```bash
npm run build
```

The Vite dev server runs on `http://localhost:3000`. The TailPress framework auto-detects whether the dev server is running and serves assets accordingly.

## Theme Structure

```
src/
  Assets/
    ScriptModules.php   — registers script_loader_tag filters for ES module support
  Walkers/
    CommentWalker.php   — custom Walker_Comment for Tailwind-styled comments
  Pagination.php        — static pagination utility
resources/
  css/
    app.css             — Tailwind + Basecoat UI entry point
    theme.css           — shadcn/ui-compatible CSS variable theme
    custom.css          — project-specific overrides
  js/
    app.js              — JS entry point; imports Basecoat interactive components
template-parts/
  content.php
  content-single.php
```

## UI Components

This theme uses [Basecoat UI](https://basecoatui.com) for UI components. Basecoat provides shadcn/ui-compatible components as plain HTML classes (e.g. `btn`, `card`, `input`) — no React required.

Components are imported in `resources/js/app.js`:

```js
import "basecoat-css/all";
```

And in `resources/css/app.css`:

```css
@import "basecoat-css";
```

To add a new Basecoat component, refer to the [Basecoat documentation](https://basecoatui.com/components/button).

## Theming

Theme colors and design tokens live in `resources/css/theme.css` as CSS custom properties, fully compatible with [shadcn/ui themes](https://ui.shadcn.com/themes).

## ES Module Support

WordPress does not add `type="module"` to enqueued scripts by default. The `TailPress\Assets\ScriptModules` class (`src/Assets/ScriptModules.php`) registers a `script_loader_tag` filter that applies `type="module"` to all `tailpress-*` script handles, enabling native ES module imports in the browser.

## License

MIT. Please see the [License File](/LICENSE) for more information.
