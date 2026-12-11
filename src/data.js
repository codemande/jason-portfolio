// Single source of truth for all portfolio content. Edit here, the site updates everywhere.

export const profile = {
  name: "Jason Ugoh",
  handle: "JasontheUgoh",
  initials: "JU",
  email: "jasontheugoh@gmail.com",
  location: "Abuja, Nigeria",
  roles: [
    "Software Engineer",
    "Full-Stack Web Developer",
    "React and Next.js Specialist",
    "API and Database Architect",
  ],
  subhead:
    "Software engineer building production-grade web platforms with React, Next.js, Node.js and PostgreSQL. Secure by design, fast by default, shipped for real users and ready to work with teams anywhere in the world.",
  photo: "/profile.webp",
  logo: "/logo.webp",
};

export const socials = [
  { id: "github", label: "GitHub", url: "https://github.com/codemande" },
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/jasontheugoh" },
  { id: "mail", label: "Email", url: "mailto:jasontheugoh@gmail.com" },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: 2, suffix: "+", label: "Years shipping to production" },
  { value: 5, suffix: "", label: "Live products worked on at Mona" },
  { value: 3, suffix: "", label: "Layers owned: interface, API, database" },
  { value: 100, suffix: "%", label: "Of delivered features in live use" },
];

export const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript ES6+",
  "Node.js and Express",
  "PostgreSQL",
  "MongoDB",
  "REST API design",
  "JWT and OTP authentication",
  "Role-based access",
  "Framer Motion",
  "Ant Design and Tailwind",
  "Figma",
  "Django",
  "AI-assisted development",
  "Git and GitHub",
];

export const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Framer Motion",
  "REST APIs",
  "Figma",
  "Django",
  "Git",
];

export const experience = [
  {
    period: "03/2026 to Present",
    role: "Software Engineer (Contract)",
    org: "Mona Technologies Ltd",
    points: [
      "Build and maintain frontends for a growing platform serving insurance partners, sales and repair partners and end users, with new users onboarding every week.",
      "Redesigned the company's official website and the mobile views of the customer-facing web application.",
      "Built the web interface for the Buy Now, Pay Later and Loan features.",
      "Every feature and redesign delivered has shipped to production and is in live use.",
    ],
  },
  {
    period: "11/2025 to 02/2026",
    role: "Software Engineer Intern",
    org: "Mona Technologies Ltd",
    points: [
      "Integrated backend APIs into five products: the insurance partner, sales and repairs, admin and customer dashboards, plus the official website.",
      "Stack: React, TypeScript, Next.js, Ant Design, Framer Motion, SCSS and Axios, designed with Figma.",
    ],
  },
  {
    period: "01/2024 to Present",
    role: "Freelance Full-Stack Developer",
    org: "Self-employed, Abuja",
    points: [
      "Independent web development for clients and teams anywhere in the world, delivered remotely.",
      "End to end delivery: interface, API, database and cloud deployment.",
    ],
  },
];

export const clientWork = [
  {
    title: "Recruitment Platform",
    client: "3DEES Consulting Works and ECO Green Investments",
    text: "A complete hiring system: a public application site, two separate admin portals and the APIs that connect them. A two-stage workflow passes approved applicants between organisations by API integration.",
    tags: ["React", "Node.js", "PostgreSQL", "OTP 2FA", "JWT", "RBAC"],
  },
  {
    title: "Corporate Web Presence",
    client: "ECO Green Investments Limited",
    text: "React website components including an animated cycle-diagram badge built with Framer Motion and wired into the site's internationalisation, with WordPress configured as the content management system.",
    tags: ["React", "Framer Motion", "i18n", "WordPress"],
  },
  {
    title: "Luxury E-commerce Brand",
    client: "Oron Aromas, London",
    text: "A Shopify store and brand system for a luxury car air-freshener label: black and gold design language, typography, product catalogue and store policy setup, with a clean transparent logo asset.",
    tags: ["Shopify", "Branding", "Design system"],
  },
];

export const projects = [
  {
    id: 1,
    index: "01",
    title: "Eagle Store",
    kind: "Full-stack e-commerce",
    description:
      "A plant store that covers the whole shopping journey: a filterable catalogue, reviews, wishlist, Stripe checkout, order tracking and transactional email, with an admin dashboard for products, orders and customer messages.",
    highlights: [
      "Prices are calculated on the server and Stripe payments are confirmed by webhook (test mode).",
      "Cookie-based auth with refresh tokens, email verification and single-use password reset links.",
      "Admin dashboard with image uploads, order status updates and a contact inbox, plus a read-only demo admin you can open without signing up.",
      "Automated API, component and browser checkout tests run on every push through GitHub Actions.",
    ],
    tech: ["React", "Express", "Supabase", "Stripe", "Brevo", "Playwright"],
    image: "/project1.webp",
    github: "https://github.com/codemande/eagle-store.git",
    live: "https://eagle-store-bv6e.vercel.app/",
    demo: "https://eagle-store-bv6e.vercel.app/login?demo=1",
    slug: "eagle-store",
    caseStudy: {
      tagline:
        "A complete plant store, from the first search to the delivered order, with the admin tools to run it.",
      role: "Full-stack developer",
      type: "Portfolio project",
      status: "Live, Stripe in test mode",
      stats: [
        { value: 5, label: "Order states tracked", suffix: "" },
        { value: 3, label: "Automated test layers", suffix: "" },
        { value: 2, label: "Roles: shopper and admin", suffix: "" },
      ],
      overview: [
        "Eagle Store covers the whole e-commerce flow instead of stopping at a catalogue and a cart. Shoppers can search and filter plants, read and leave reviews, keep a wishlist, pay through Stripe and follow their order. Store owners get a dashboard to manage products, orders and customer messages.",
        "The focus was on the parts that make a shop trustworthy: prices the browser cannot tamper with, payments confirmed by the server, accounts with expiring links, and tests that run on every push.",
      ],
      features: [
        {
          title: "Shopping",
          items: [
            "Search, category and price filters, and sorting. Filters live in the URL, so any view can be bookmarked or shared.",
            "Product pages with stock status, a quantity picker and a ratings summary.",
            "Reviews from 1 to 5 stars, one per customer per product, with a verified-buyer badge.",
            "Wishlist for guests and members. A guest wishlist is merged into the account on login.",
          ],
        },
        {
          title: "Orders and payments",
          items: [
            "Cart and validated checkout, with Stripe Checkout in test mode.",
            "Order history and detail pages with status tracking: pending, paid, shipped, delivered and cancelled.",
            "Transactional emails through Brevo for order confirmation and each status update.",
          ],
        },
        {
          title: "Accounts and support",
          items: [
            "Cookie-based authentication with access and refresh tokens.",
            "Email verification and password reset with expiring links.",
            "Contact form, a shopper inbox, and a floating support chat on every shop page.",
          ],
        },
        {
          title: "Admin dashboard",
          items: [
            "Revenue, orders and products at a glance.",
            "Create, edit and delete products with drag-and-drop image upload.",
            "Order management with filters, search and status updates.",
            "A message inbox with replies that are emailed to the sender.",
          ],
        },
      ],
      decisions: [
        {
          title: "Never trust the browser with a price",
          body: "Prices and totals are always calculated on the server, and stock is checked there too, so editing a request in the browser cannot change what someone pays.",
        },
        {
          title: "Confirm payments twice",
          body: "Stripe payments are confirmed by a signed webhook and again when the shopper returns to the site. Without Stripe keys, a clearly labelled demo payment step keeps checkout working for reviewers.",
        },
        {
          title: "Treat tokens as secrets",
          body: "Sessions use httpOnly cookies. Verification links expire after 24 hours, password reset links are single use and expire after 20 minutes, and only a hash of each token is stored.",
        },
        {
          title: "A demo admin that is safe to share",
          body: "Anyone can open the admin dashboard without signing up. Every page works, but writes are rejected, customer details are masked and no emails are sent.",
        },
        {
          title: "Email must never block a sale",
          body: "Email failures are logged and never stop a sign-up, a payment or a status change. Order confirmations are sent once per order.",
        },
        {
          title: "Support without noise",
          body: "The contact form is rate limited and has a honeypot field. The support chat refreshes every 12 seconds while open, every minute while closed, and pauses in background tabs.",
        },
      ],
      architecture: [
        {
          name: "Client",
          detail:
            "React 19, Vite 7 and React Router 7, hosted on Vercel. API calls go through a Vercel proxy.",
        },
        {
          name: "API",
          detail:
            "Node.js and Express 5 on Render, with JWT auth, validation, Helmet and rate limiting.",
        },
        {
          name: "Data",
          detail: "Supabase PostgreSQL for data and Supabase Storage for product images.",
        },
        {
          name: "Services",
          detail: "Stripe Checkout for payments and the Brevo API for transactional email.",
        },
      ],
      testing: {
        intro:
          "Every push and pull request runs lint, tests and a build in GitHub Actions. The tests need no database, keys or network, because they run the real Express app against an in-memory Supabase mock and a fake Brevo API.",
        layers: [
          {
            name: "API",
            tool: "node:test",
            covers:
              "Server-side pricing and stock, order access rules, role checks, reviews, the contact form, the inbox, sign-up and password reset, and the read-only demo admin.",
          },
          {
            name: "Components",
            tool: "Vitest and Testing Library",
            covers:
              "Cart behaviour, filters stored in the URL, form validation with accessible errors, toasts and the support chat.",
          },
          {
            name: "Browser",
            tool: "Playwright",
            covers: "A full run through shop, cart, login, checkout and the support chat.",
          },
        ],
      },
      limits: [
        "Stripe runs in test mode, so no real money moves.",
        "The API runs on a free Render plan, so the first request after a quiet spell can take up to a minute while it wakes up.",
        "Free Supabase projects pause after about a week of inactivity.",
      ],
      gallery: [
        {
          src: "/work/eagle-store/home.webp",
          alt: "Eagle Store home page in light mode",
          caption: "Home: hero, trust badges and trending products.",
        },
        {
          src: "/work/eagle-store/shop.webp",
          alt: "Eagle Store shop page with filters",
          caption: "Shop: search, category and price filters, and sorting.",
        },
        {
          src: "/work/eagle-store/shop-dark.webp",
          alt: "Eagle Store shop page in dark mode",
          caption: "Dark mode follows the device setting.",
        },
        {
          src: "/work/eagle-store/product.webp",
          alt: "Eagle Store product page with reviews",
          caption: "Product page with stock status, ratings and reviews.",
        },
        {
          src: "/work/eagle-store/admin-overview.webp",
          alt: "Eagle Store admin dashboard overview",
          caption: "Admin overview: revenue, orders and latest orders.",
        },
      ],
    },
    accent: "#00e5ff",
  },
  {
    id: 2,
    index: "02",
    title: "PayrollPro",
    kind: "Business operations",
    description:
      "Small-business payroll built with Nigeria-focused teams in mind: payroll runs that lock, branded PDF payslips, leave and attendance, an employee self-service portal, and several companies, each with its own currency.",
    highlights: [
      "Locked payroll runs are permanent snapshots, enforced by database triggers, so past payslips never change.",
      "Configurable tax rules (flat, banded or per employee) that are not tied to any one country.",
      "Four roles checked on the server on every request: admin, HR, read-only viewer and the employee portal.",
      "885 automated tests across the API, helpers and a real browser, with accessibility checks included.",
    ],
    tech: ["React", "Express", "Supabase", "Recharts", "jsPDF", "Playwright"],
    image: "/work/payrollpro/dashboard.webp",
    github: "https://github.com/codemande/Payroll-Pro.git",
    live: "https://payroll-pro-lilac.vercel.app/",
    video: "https://youtu.be/S3TgLEi91zk",
    slug: "payrollpro",
    caseStudy: {
      tagline:
        "Payroll you can audit: calculated on the server, locked for good, and open to staff through their own portal.",
      role: "Full-stack developer",
      type: "Portfolio project",
      status: "Live, with fictional demo data",
      stats: [
        { value: 885, label: "Automated tests", suffix: "" },
        { value: 4, label: "Roles: admin, HR, viewer, employee", suffix: "" },
        { value: 100, label: "Lighthouse accessibility score (local build)", suffix: "" },
      ],
      overview: [
        "PayrollPro takes a small business from a list of employees to locked, branded payslips. Payroll is calculated on the server in whole cents, taxes and deductions follow rules an administrator can edit, and each month can be locked into a permanent record.",
        "Around that core sit the things a real team needs: leave and attendance, an employee portal, an audit log, several companies with their own currencies, and payslips sent by email.",
      ],
      features: [
        {
          title: "Payroll",
          items: [
            "Salary, income tax, statutory deductions and net pay calculated on the server in whole cents.",
            "Tax rules as data: flat, progressive bands or each employee's own rate, with an allowance, caps and separate employee and employer shares.",
            "Monthly runs: draft, recalculate, then lock permanently.",
            "Branded PDF payslips per employee or in bulk, and CSV exports.",
          ],
        },
        {
          title: "People, leave and attendance",
          items: [
            "Employees with salary history and per-employee deductions, plus import from CSV or Excel with a row-by-row preview.",
            "Leave types, requests, approvals and yearly balances.",
            "A daily attendance register. Unpaid leave and unexcused absences reduce pay and appear on the payslip.",
          ],
        },
        {
          title: "Companies and currencies",
          items: [
            "Several companies in one installation, with a switcher and a different role in each.",
            "Each company has its own currency, with the right number of decimals.",
            "Exchange rates are saved on every locked run, so a combined report always matches the rates of that month.",
          ],
        },
        {
          title: "Portal, audit and security",
          items: [
            "An employee portal for payslips, leave, attendance and profile.",
            "An append-only audit log with before and after values.",
            "Optional two-factor sign-in with an authenticator app, and payslips by email.",
            "A dashboard with charts, dark mode, and tables that become cards on phones.",
          ],
        },
      ],
      decisions: [
        {
          title: "Money is whole cents",
          body: "Every amount is an integer and each line is rounded once, so totals always add up. The number of decimals follows the currency: whole yen, two for naira and dollars.",
        },
        {
          title: "Locked means locked",
          body: "A locked run copies each employee's figures and the tax rules used into plain values with no link back to employees. Database triggers reject any change, so even a bug in the API cannot alter a past payslip.",
        },
        {
          title: "Authorisation lives on the server",
          body: "The role and the account status are read from the database on every request, never from the token. Deactivating a login or changing a role takes effect immediately, and the last active administrator can never be removed.",
        },
        {
          title: "Companies are isolated in one place",
          body: "The database client adds the active company to every read, update and delete and refuses to run a company query without one, so a controller cannot forget the filter. Database triggers act as a second line of defence.",
        },
        {
          title: "An audit log that cannot be edited",
          body: "The server's key has no update or delete privilege on the log, and triggers refuse changes even if a privilege is granted back. Passwords, tokens and hashes are redacted before anything is written.",
        },
        {
          title: "A demo anyone can try safely",
          body: "The login page has one button for a read-only admin view and one for the employee portal. The server refuses every change, and a Docker demo runs the real API on an in-memory database that resets when stopped.",
        },
      ],
      architecture: [
        {
          name: "Client",
          detail:
            "React 19, Vite 8, React Router 7, TanStack Query, Radix UI, Recharts and jsPDF, hosted on Vercel.",
        },
        {
          name: "API",
          detail:
            "Express 5 on Render with httpOnly cookie sessions, rate limiting, security headers and OpenAPI docs at /api/docs.",
        },
        {
          name: "Data",
          detail:
            "Supabase Postgres with Row Level Security on and no policies. The browser never talks to it, only the API does.",
        },
        {
          name: "Services",
          detail:
            "Brevo for payslip and notification email, and Docker with nginx for a local demo.",
        },
      ],
      testing: {
        intro:
          "Three layers run without a database, secrets or the internet, and GitHub Actions runs them on every push, along with a Docker smoke test. Counts are from the last run on 9 December 2026.",
        layers: [
          {
            name: "Server",
            tool: "node:test, 683 tests",
            covers:
              "Payroll maths and rounding, tax edge cases, every API route, role rules, rate limits, two-factor codes, and a check that the API docs match the real routes.",
          },
          {
            name: "Client helpers",
            tool: "node:test, 124 tests",
            covers:
              "Validation, CSV handling, charts, list state, payroll run helpers, sign-in security and page titles.",
          },
          {
            name: "Browser",
            tool: "Playwright, 78 tests",
            covers:
              "Real journeys: running and locking payroll, leave, multi-company isolation, HR restrictions, two-factor sign-in, and 17 accessibility checks with axe.",
          },
        ],
      },
      limits: [
        "The API runs on a free Render plan, so the first request after a quiet spell can take up to a minute while it wakes up.",
        "Tax rules cover common shapes, not everything real tax systems do. The starter examples are simplified and are not tax advice.",
        "Tax is worked out on the month's pay times the number of pay periods, not on cumulative year-to-date earnings.",
        "Lighthouse scores are local lab measurements, not the live site. Automated tools also cannot replace a manual screen reader test, which has not been done yet.",
      ],
      gallery: [
        {
          src: "/work/payrollpro/dashboard.webp",
          alt: "PayrollPro dashboard",
          caption: "Dashboard.",
        },
        {
          src: "/work/payrollpro/payroll-run-detail.webp",
          alt: "A locked PayrollPro payroll run",
          caption: "A locked run with per-employee lines.",
        },
        {
          src: "/work/payrollpro/payslip.webp",
          alt: "Branded PayrollPro payslip",
          caption: "Branded payslip, generated as a PDF.",
        },
        {
          src: "/work/payrollpro/tax-rules.webp",
          alt: "PayrollPro tax rules with calculator",
          caption: "Tax rules with a live salary calculator.",
        },
        {
          src: "/work/payrollpro/audit-log.webp",
          alt: "PayrollPro audit log",
          caption: "Audit log with filters and before and after values.",
        },
        {
          src: "/work/payrollpro/companies.webp",
          alt: "PayrollPro companies and exchange rates",
          caption: "Companies: switching, exchange rates and an all-companies overview.",
        },
        {
          src: "/work/payrollpro/portal.webp",
          alt: "PayrollPro employee portal",
          caption: "The employee portal.",
        },
        {
          src: "/work/payrollpro/dashboard-dark.webp",
          alt: "PayrollPro dashboard in dark mode",
          caption: "Dark mode.",
        },
        {
          src: "/work/payrollpro/mobile.webp",
          alt: "PayrollPro on a phone",
          caption: "Phone layout: tables become stacked cards.",
          portrait: true,
        },
      ],
    },
    accent: "#a855f7",
  },
  {
    id: 3,
    index: "03",
    title: "QR Studio",
    kind: "Web tool",
    description:
      "Branded QR codes generated entirely in the browser: seven content types, custom styling and a logo, print-ready exports, bulk creation from a CSV and a private scanner. A small Express API is included as an optional full-stack demonstration.",
    highlights: [
      "Everything is rendered client-side, so what you type or scan never has to leave the device.",
      "Seven content types, six module patterns, a center logo, and PNG, SVG and PDF export.",
      "Bulk mode turns a CSV into a ZIP of up to 200 codes, and the scanner flags risky links.",
      "A main bundle of about 99 KB gzipped, with the heavy libraries loaded only when needed.",
    ],
    tech: ["React", "TypeScript", "Vite", "Express", "Vitest", "GitHub Actions"],
    image: "/work/qr-studio/create-light.webp",
    github: "https://github.com/codemande/test-qr-generator",
    live: "https://test-qr-generator.vercel.app/",
    video: "https://youtu.be/qychZBPx8pI",
    slug: "qr-studio",
    caseStudy: {
      tagline:
        "Design, export, bulk-create and scan QR codes in the browser, with nothing uploaded and a scanner that never opens a link for you.",
      role: "Full-stack developer",
      type: "Portfolio project",
      status: "Live, free-tier hosting",
      stats: [
        { value: 7, label: "Content types", suffix: "" },
        { value: 200, label: "Codes per bulk ZIP", suffix: "" },
        { value: 99, label: "KB gzipped main bundle", suffix: "" },
      ],
      overview: [
        "QR Studio lets you choose what a code should do (open a link, join Wi-Fi, save a contact, send an email or SMS, place a call, or show text), style it with your own colors, module shapes and logo, and export a print-ready file.",
        "Everything you see and download is produced in the browser, so the content of a code never has to leave the device. A private scanner reads codes from the camera or an image, and bulk mode turns a CSV into a ZIP of codes. A small Express API is included as an optional full-stack demonstration.",
      ],
      features: [
        {
          title: "Create and style",
          items: [
            "Seven content types, each with validation and clear error messages: Link, Text, Wi-Fi, Contact (vCard 3.0), Email, SMS and Phone.",
            "Six module patterns, corner frame and center shapes, color presets or any hex value, and a warning when the scan contrast is too low.",
            "A center logo, with error correction locked to High while a logo is in use.",
          ],
        },
        {
          title: "Export and bulk",
          items: [
            "PNG and SVG at 512, 1024 or 2048 px, a print-ready PDF (Letter or A4 by locale), copy to clipboard and the native share sheet where supported.",
            "Bulk from CSV: map the content and file-name columns, preview the first code, and download up to 200 codes as a ZIP with an index.csv manifest.",
          ],
        },
        {
          title: "Scan safely",
          items: [
            "Read codes from the camera or an image, fully in the browser.",
            "Links are shown in full and never opened automatically. Risky ones (plain http, user@host, punycode) are flagged.",
            "Any scanned code can be loaded back into the generator.",
          ],
        },
        {
          title: "Quality of life",
          items: [
            "The last 12 designs are kept in localStorage. Logos and Wi-Fi passwords are never stored.",
            "Light and dark themes that follow the system setting until you choose.",
            "WCAG 2.2 AA checked with axe-core, full keyboard operation, 44 px touch targets on touch screens, and a still alternative for every animation when reduced motion is on.",
          ],
        },
      ],
      decisions: [
        {
          title: "Everything runs in the browser",
          body: "Styled codes, PNG, SVG and PDF exports, bulk ZIPs and scans all happen client-side. The preview is instant and nothing you type leaves the page. The only network calls are the optional API button and a background health ping.",
        },
        {
          title: "Load heavy code on demand",
          body: "The scanner, jsQR (only when native BarcodeDetector cannot read QR codes), jsPDF, JSZip and Papa Parse are separate chunks fetched when first needed, which keeps the main bundle at about 99 KB gzipped.",
        },
        {
          title: "An optional, honest backend",
          body: "The Express API turns a link into a plain black and white PNG. It exists to demonstrate validation, a JSON error contract, CORS, rate limiting and cold starts. Without the API address the button simply does not appear, and the app works fully.",
        },
        {
          title: "Friendly to free hosting",
          body: "On load the app pings the health endpoint up to four times with backoff, so a sleeping free-tier server is usually awake before the button is pressed. One consistent loading mark covers every wait, and becomes a still code under reduced motion.",
        },
        {
          title: "Strict, narrow types",
          body: "Both packages use strict TypeScript with noUncheckedIndexedAccess and no any. QR payloads are a discriminated union, stored history has a versioned schema validated field by field, and API errors carry a kind and a visitor-friendly message.",
        },
        {
          title: "Safe by default",
          body: "The CORS allowlist is anchored at both ends, so look-alike origins are refused. Bodies are capped at 10 KB, URLs are validated, and per-IP rate limits return a Retry-After header the app turns into a readable message.",
        },
      ],
      architecture: [
        {
          name: "Frontend",
          detail:
            "React 19, TypeScript and Vite on Vercel, with qr-code-styling for rendering and jsPDF, JSZip, Papa Parse and jsQR loaded on demand.",
        },
        {
          name: "Backend",
          detail:
            "Node.js and Express in TypeScript on Render, with express-rate-limit and qr-image. It needs no API keys, database or credentials.",
        },
        {
          name: "Pure logic",
          detail:
            "Payloads, bulk handling, history, scan parsing, exporters and the API client live in small modules under src/lib that are unit tested.",
        },
        {
          name: "Storage",
          detail:
            "Recent designs stay in the visitor's localStorage. There is no database and no account.",
        },
      ],
      testing: {
        intro:
          "Both packages are covered by tests and by a GitHub Actions workflow that runs npm ci, type check, lint, tests and build on every push and pull request.",
        layers: [
          {
            name: "Frontend",
            tool: "Vitest",
            covers:
              "Payload encoding per content type, CSV parsing and bulk limits, history storage and redaction, scan parsing and risk flags, exporters, API error messages and warm-up backoff.",
          },
          {
            name: "Backend",
            tool: "Vitest and Supertest",
            covers:
              "The real Express app driven in memory: every validation rule, the JSON error contract, the CORS allowlist, rate limits with their 429 bodies and headers, and per-IP limiting behind a trusted proxy.",
          },
          {
            name: "Accessibility and performance",
            tool: "axe-core, Playwright and Lighthouse",
            covers: "Phone, tablet and desktop layouts in light and dark, across every view.",
          },
        ],
      },
      limits: [
        "The backend runs on a free Render plan, so the first request after a quiet spell can take up to a minute. The app works fully without it.",
        "Rate limits are kept in memory and reset when the instance restarts. A shared store such as Redis would be the next step for several instances.",
        "The API only produces a plain black and white PNG. All the styled output comes from the browser.",
        "Automated accessibility checks cannot replace testing with real assistive technology.",
      ],
      gallery: [
        {
          src: "/work/qr-studio/create-light.webp",
          alt: "QR Studio create view in light mode",
          caption: "Create: content type, styling and a live preview.",
        },
        {
          src: "/work/qr-studio/create-dark.webp",
          alt: "QR Studio create view in dark mode",
          caption: "Dark mode, following the system setting.",
        },
        {
          src: "/work/qr-studio/bulk.webp",
          alt: "QR Studio bulk mode with pasted CSV rows and column mapping",
          caption: "Bulk from CSV: map the columns and preview before downloading a ZIP.",
        },
        {
          src: "/work/qr-studio/scan-dark.webp",
          alt: "QR Studio scan view in dark mode",
          caption: "Scan: camera or image, read entirely in the browser.",
        },
        {
          src: "/work/qr-studio/loader-light.webp",
          alt: "QR Studio loading mark while the server wakes up, light theme",
          caption: "The loading mark while the free-tier server wakes up.",
          portrait: true,
        },
        {
          src: "/work/qr-studio/mobile.webp",
          alt: "QR Studio on a phone",
          caption: "Phone layout.",
          portrait: true,
        },
      ],
    },
    accent: "#f2c14e",
  },
  {
    id: 4,
    index: "04",
    title: "Portfolio",
    kind: "Personal brand",
    description:
      "A personal portfolio built to showcase design and development work with smooth animation and a responsive layout. This new edition pushes motion, WebGL and interaction much further.",
    tech: ["React", "CSS", "Framer Motion", "WebGL"],
    image: "/projectprofile.webp",
    github: "https://github.com/codemande/my-portfolio.git",
    live: "https://my-portfolio-six-phi-22.vercel.app/",
    accent: "#b6ff3b",
  },
];

export const process = [
  {
    n: "01",
    title: "Discover",
    text: "I start with the business goal, the users and the constraints, so every technical decision serves a real outcome.",
  },
  {
    n: "02",
    title: "Design",
    text: "Clear architecture and interface systems. Components, data models and flows are planned before a line ships.",
  },
  {
    n: "03",
    title: "Build",
    text: "Clean, tested, production-minded code across the frontend, API and database, with performance treated as a feature.",
  },
  {
    n: "04",
    title: "Ship and Scale",
    text: "Reliable deployment, monitoring and iteration. Launch is the beginning of improvement, not the end of the work.",
  },
];
