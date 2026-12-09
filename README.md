<div align="center">

<img src="public/logo.webp" alt="Jason Ugoh logo" width="96" />

# Jason Ugoh | Portfolio

**A fast, motion-rich developer portfolio with dark and light themes, a WebGL background and in-depth project case studies.**

React 19 · Vite 7 · React Router 7 · Framer Motion · GLSL (WebGL) · Plain CSS

[Live site](https://jason-portfolio-murex.vercel.app/) · [Features](#features) · [Getting started](#getting-started) · [Project structure](#project-structure) · [Adding a case study](#adding-a-case-study) · [Deployment](#deployment)

<p align="center">
  <a href="https://github.com/codemande/jason-portfolio/actions/workflows/ci.yml"><img src="https://github.com/codemande/jason-portfolio/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
</p>

</div>

<p align="center"><img src="docs/screenshots/hero-dark.jpg" alt="Portfolio hero in dark mode" width="900" /></p>

## Overview

This is the personal portfolio of Jason Ugoh, a software engineer who builds production-grade web platforms with React, Next.js, Node.js and PostgreSQL. It replaces an earlier plain site with a design that is built to be remembered and still loads quickly.

The site is a single-page React app with a home page and a dedicated case study page for each major project. All content lives in one data file, so the interface and the words are kept apart.

## Preview

| Light mode | Projects |
| --- | --- |
| ![Hero in light mode](docs/screenshots/hero-light.jpg) | ![Projects section](docs/screenshots/projects.jpg) |
| **Case study page** | **Mobile** |
| ![Case study page](docs/screenshots/case-study.jpg) | <img src="docs/screenshots/mobile.jpg" alt="Mobile layout" width="240" /> |

## Features

**Design and motion**
- **Dark and light themes.** The device setting is the default and follows live changes. A sun and moon toggle (also in the command palette) overrides it for the current tab only, so every new visit starts from the device setting. The theme is applied before first paint to avoid a flash.
- **WebGL aurora background.** A GLSL shader that reacts to the pointer and scroll, blends between the dark and light palettes, renders at reduced resolution and pauses when the tab is hidden.
- **Motion design.** Boot-sequence preloader, text scramble reveal, typewriter role line, animated counters, 3D tilt cards with a spotlight, a scroll-driven process timeline and a logo marquee of the core stack.
- **Interaction.** Custom magnetic cursor (disabled on touch devices), magnetic buttons, a scroll progress bar and a Ctrl/Cmd + K command palette for navigation, theme switching, copying the email address and opening projects.

**Content**
- **Case studies.** Pages at `/work/<slug>` with an overview, features, a screenshot gallery, engineering decisions, architecture, testing, honest limitations and an optional click-to-load video walkthrough.
- **Contact form.** A floating-label form that sends through EmailJS.

**Quality**
- Responsive from small phones to large desktops, with fixes for common mobile problems such as horizontal overflow and shifting fixed elements.
- Honors `prefers-reduced-motion`.
- Pages are code-split by the Vite build, and deep links work on Vercel through a single rewrite rule.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, Vite 7, React Router 7 |
| Styling | Plain CSS with custom properties for theming |
| Motion and graphics | Framer Motion, GLSL fragment shader (WebGL) |
| Icons | lucide-react, react-icons |
| Email | EmailJS |
| Hosting | Vercel (any static host works) |

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/codemande/jason-portfolio.git
cd jason-portfolio
npm install
npm run dev
```

Vite prints the local address, usually http://localhost:5173.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code with ESLint |
| `npm run lint:fix` | Fix lint issues that can be fixed automatically |
| `npm run format` | Format the code with Prettier |
| `npm run format:check` | Check formatting without changing files (used in CI) |

## Project structure

```text
public/
  work/<slug>/        Case study screenshots (WebP)
  logo.webp, ...      Logo, favicon and images
docs/screenshots/     Images used in this README
src/
  data.js             All content: profile, links, experience, projects, case studies
  hooks.js            Shared hooks: scramble, typewriter, count-up, tilt, magnetic, section navigation
  index.css           Design tokens and base styles (dark theme)
  theme.css           Light theme overrides
  App.jsx             Routes, theme state and page composition
  components/         Sections and UI pieces, each with its own CSS file
vercel.json           Single-page app rewrite so deep links work
```

## Content and configuration

### Editing content

Everything the visitor reads, from the hero text to project descriptions, is in `src/data.js`. Change it there, not in the components.

### Adding a case study

A project gets its own page when it has a `slug` and a `caseStudy` object in `src/data.js`. See the Eagle Store entry for the full shape.

1. Add the screenshots to `public/work/<slug>/` as WebP files.
2. Add `slug` and `caseStudy` to the project in `src/data.js`: `tagline`, `role`, `type`, `status`, `stats`, `overview`, `features`, `decisions`, `architecture`, `testing`, `limits` and `gallery`.
3. Optionally add a `video` (a YouTube link) to get the walkthrough player, and `demo` for a demo link.

The route `/work/<slug>`, the "Case study" button and the command palette entry appear automatically. Projects without a `slug` simply link to their live site.

### Theming

Colors are CSS custom properties. Dark values are defined in `src/index.css`, and light overrides are scoped under `[data-theme="light"]` in `src/theme.css`. To adjust the light palette, change the tokens at the top of `theme.css`. The shader reads the active theme from the `data-theme` attribute on the `html` element.

### Contact form

The form uses EmailJS. EmailJS service, template and public keys are designed to be visible in a browser app, so they are not secrets. The code has working defaults, and you can override them with a `.env` file:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the dev server after changing environment variables. To limit abuse, restrict the allowed domains and set a request limit in your EmailJS dashboard.

## Deployment

The site is a static build and works on any static host. On Vercel or Netlify, use:

- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` rewrites every path to `index.html`, so direct links such as `/work/eagle-store` work on Vercel. On Netlify, add a `_redirects` file containing `/* /index.html 200`. After a deploy, hard-refresh the browser to clear cached assets.

## Design decisions

- **Plain CSS over a utility framework.** Design tokens as custom properties make two full themes cheap and keep the bundle small.
- **One content file.** Adding a project or fixing a typo never touches component code.
- **Theme before paint.** A tiny inline script in `index.html` sets the theme before React loads, so there is no flash of the wrong theme.
- **Honest case studies.** Every case study has a "limits" section, because credible engineering writing says what a project does not do.

## Contact

Jason Ugoh, Abuja, Nigeria. Open to projects with teams anywhere in the world.

- Email: jasontheugoh@gmail.com
- Live site: https://jason-portfolio-murex.vercel.app/
- GitHub: https://github.com/codemande
- LinkedIn: https://linkedin.com/in/jasontheugoh

## License and usage

The source code is shared so that others can see how the site is built. The written content, project descriptions, screenshots, logo and personal photos are the property of Jason Ugoh and may not be reused without permission.
