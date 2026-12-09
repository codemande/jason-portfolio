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
    title: "QR Code Generator",
    kind: "Developer utility",
    description:
      "A focused tool that turns any link into a QR code with adjustable size, margin and error correction, powered by a lightweight Express service.",
    tech: ["React", "CSS", "Express"],
    image: "/project2.webp",
    github: "https://github.com/codemande/test-qr-generator.git",
    live: "https://test-qr-generator.vercel.app/",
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
