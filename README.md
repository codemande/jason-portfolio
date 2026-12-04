# Jason Ugoh Portfolio (v2)

React + Vite + CSS, with a GLSL WebGL shader background and Framer Motion.

## Run it

    npm install
    npm run dev

Open the local URL Vite prints (usually http://localhost:5173).

## Build for production

    npm run build
    npm run preview

## Edit your content

All text, projects, skills, stats and links live in `src/data.js`.
Replace project screenshots in `public/` (keep the file names or update `data.js`).

## Contact form

EmailJS keys fall back to your existing ones. To override, create `.env`:

    VITE_EMAILJS_SERVICE_ID=...
    VITE_EMAILJS_TEMPLATE_ID=...
    VITE_EMAILJS_PUBLIC_KEY=...

## Features

- Your eagle logo (transparent PNG-quality WebP) in nav, loader, footer and favicon
- WebGL aurora shader background (GLSL), pointer reactive, pauses when the tab is hidden
- Boot-sequence preloader, text scramble name reveal, typewriter role line
- Custom magnetic cursor, magnetic buttons, scroll progress bar
- 3D tilt cards with spotlight glow, animated counters, scrolling tech marquee
- Cmd/Ctrl + K command palette (navigate, copy email, open projects)
- Scroll-driven process timeline, floating-label contact form
- Dark and light themes: follows the device setting by default, sun/moon toggle (also in the command palette), choice saved in localStorage, shader and colors cross-fade
- Respects prefers-reduced-motion, mobile responsive, touch devices skip the custom cursor
