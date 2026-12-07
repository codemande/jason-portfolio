# Jason Ugoh | Portfolio

Personal portfolio of Jason Ugoh, a software engineer building production-grade web platforms with React, Next.js, Node.js and PostgreSQL.

Built with React, Vite and hand-written CSS. It features a WebGL shader background, motion design with Framer Motion, and dark and light themes.

## Highlights

- **Themes:** dark and light modes. The device setting is the default, with a manual toggle in the navbar and the command palette. A manual choice lasts for the current tab only, so each new visit starts from the device setting. The theme is applied before first paint to avoid a flash.
- **WebGL background:** a GLSL aurora shader that reacts to pointer and scroll, adapts to the active theme, and pauses when the tab is hidden.
- **Motion:** boot-sequence preloader, text scramble reveal, typewriter role line, animated counters, 3D tilt cards with spotlight, scroll-driven process timeline, and a logo marquee of the core stack.
- **Interaction:** custom magnetic cursor (disabled on touch devices), magnetic buttons, scroll progress bar, and a Ctrl/Cmd + K command palette for navigation, copying the email address and opening projects.
- **Case studies:** project pages at `/work/<slug>` with overview, features, screenshots, engineering decisions, architecture, testing and honest limits. Eagle Store is the first.
- **Contact form:** floating-label form sending through EmailJS.
- **Accessibility and performance:** honors `prefers-reduced-motion`, responsive from small phones to large desktops, and the shader renders at reduced resolution.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, Vite 7, React Router 7 |
| Styling | Plain CSS with custom properties for theming |
| Motion | Framer Motion, GLSL (WebGL) |
| Icons | lucide-react, react-icons |
| Email | EmailJS |

## Getting started

Requires Node.js 18 or later.

```bash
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

## Project structure

```
public/                 Images, logo and favicon
  work/<slug>/          Case study screenshots
vercel.json             SPA rewrite so deep links like /work/eagle-store work
src/
  data.js               All content: profile, links, experience, projects, process
  hooks.js              Shared hooks (scramble, typewriter, count-up, tilt, magnetic)
  index.css             Design tokens and base styles (dark theme)
  theme.css             Light theme overrides
  App.jsx               Layout, routes, theme state and page composition
  components/           Sections and UI pieces, each with its own CSS file
```

## Editing content

All text, projects, stats and links live in `src/data.js`. A project gets its own page when it has a `slug` and a `caseStudy` object (see Eagle Store for the shape); put its screenshots in `public/work/<slug>/`. Project screenshots are in `public/`. Keep the file names, or update the matching paths in `data.js`.

## Theming

Colors are CSS custom properties. Dark values are defined in `src/index.css`, and light overrides are scoped under `[data-theme="light"]` in `src/theme.css`. To adjust the light palette, change the tokens at the top of `theme.css`. The shader reads the active theme through the `data-theme` attribute on the `html` element.

## Contact form configuration

The form works out of the box with the bundled EmailJS settings. To use your own, create a `.env` file in the project root:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the dev server after changing environment variables.

## Deployment

The site is a static build and works on any static host. On Vercel or Netlify, use the following settings:

- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` rewrites every path to `index.html`, so direct links to case studies work on Vercel. On Netlify, add a `_redirects` file containing `/* /index.html 200`.

After a deploy, hard-refresh the browser to clear cached assets.

## Contact

Jason Ugoh, Abuja, Nigeria. Open to projects with teams anywhere in the world.

- Email: jasontheugoh@gmail.com
- GitHub: https://github.com/codemande
- LinkedIn: https://linkedin.com/in/jasontheugoh
