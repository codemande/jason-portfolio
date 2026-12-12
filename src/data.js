// Single source of truth for all portfolio content. Edit here, the site updates everywhere.

export const profile = {
  name: "Jason Ugoh",
  handle: "JasontheUgoh",
  initials: "JU",
  email: "jasontheugoh@gmail.com",
  roles: ["Software Engineer", "Full-Stack Developer", "Front-End Engineer", "Back-End Engineer"],
  subhead:
    "Software engineer who builds web products from interface to database and has shipped them to real users. Secure by design, tested, and ready to join a team.",
  photo: "/profile.webp",
  resume: "/Jason_Ugoh_Resume.pdf",
  resumeName: "Jason_Ugoh_Resume.pdf",
  logo: "/logo.webp",
  // Shown in the hero badge.
  availability: "Available for work",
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
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: 2, suffix: "+", label: "Years shipping to production" },
  { value: 5, suffix: "", label: "Production products I have built for at Mona" },
  { value: 3, suffix: "", label: "Layers owned: interface, API, database" },
  { value: 885, suffix: "", label: "Automated tests behind PayrollPro" },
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
  "Automated testing",
  "Git and GitHub",
  "Figma",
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
  "Git",
  "Figma",
];

export const experience = [
  {
    period: "03/2026 to Present",
    role: "Software Engineer (Contract)",
    org: "Mona Technologies Ltd",
    points: [
      "Build and maintain frontends for a growing platform serving insurance partners, sales and repair partners and end users, with new users onboarding every week.",
      "Redesigned the company's official website and the mobile views of the customer-facing web application.",
      "Built the web interface for the Buy Now, Pay Later and Loan features, now in production.",
      "Every feature I have shipped here is in production and in live use.",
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
    org: "Self-employed",
    points: [
      "Independent web development for clients, from the first conversation to a live product.",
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
    title: "Recruitment Platform",
    kind: "Client platform",
    description:
      "A hiring system that connects two organisations: a public application site, an admin dashboard for a recruitment agency and a reviewer hub for its client, joined by a signed API contract that retries safely. Built end to end for 3DEES Consulting Works and ECO Green Investments.",
    highlights: [
      "Five connected applications and two APIs, with email one-time-code sign-in and role-based permissions.",
      "Approvals travel between the organisations by signed calls that can be retried and replayed without duplicating anything.",
      "More than 1,100 automated test cases across the two APIs.",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Supabase Storage"],
    image: "",
    preview: "diagram",
    slug: "recruitment-platform",
    caseStudy: {
      tagline:
        "A hiring pipeline that spans two organisations: applicants apply on one site, an agency screens them, and its client reviews the approved ones in a separate system, with every handoff signed, retried and audited.",
      role: "Full-stack developer (freelance)",
      type: "Client project",
      status: "Client system, private repositories",
      note: "This is client work, so the live system and the source code are private. This case study uses diagrams in place of screenshots and contains no applicant data.",
      diagram: true,
      stats: [
        { value: 5, suffix: "", label: "Connected applications" },
        { value: 2, suffix: "", label: "Organisations integrated by API" },
        { value: 1100, suffix: "+", label: "Automated test cases across two APIs" },
      ],
      overview: [
        "3DEES Consulting Works is a recruitment agency and ECO Green Investments is one of its clients. The agency needed one place to receive applications, screen them and hand approved candidates to the client. The client needed its own place to review them. Neither organisation was going to reach into the other's database.",
        "I built the whole system: the public application site, the agency's admin dashboard, the client's review hub, the two APIs behind them, and the integration that moves an applicant from one organisation to the other.",
      ],
      features: [
        {
          title: "Applying",
          items: [
            "A public site with job listings, job detail pages and a multi-step application form with document and photo uploads.",
            "The form is driven by a field catalogue held on the server, so one definition shapes the form, its validation, the admin views and the data sent onward.",
            "Confirmation emails to applicants and a contact form for business inquiries.",
          ],
        },
        {
          title: "Screening",
          items: [
            "Job management and an application pipeline from pending through shortlisted and screened to approved, rejected or saved.",
            "Invitations by email, a shared notes timeline, scoring against configurable screening criteria, and flags for possible duplicate applicants.",
            "Presence badges show who else has an application open, and every action is written to an audit trail.",
            "Superadmins manage staff accounts and grant fine-grained permissions, and a cap per job limits how many candidates go to the client.",
          ],
        },
        {
          title: "Reviewing",
          items: [
            "The client's reviewers see each approved applicant with their documents, then accept, reject with a reason that is shared back, or save for later.",
            "Documents of accepted applicants are copied into the client's own storage.",
            "A team page lets the client's superadmin create reviewer accounts, with audit logging of account and decision activity.",
          ],
        },
        {
          title: "Operating it",
          items: [
            "An operations screen lists every delivery to the client, and failed ones can be retried by hand.",
            "In-app notifications flag failed deliveries and incoming decisions on both sides.",
            "Everything a person does to an application leaves a record that only superadmins can read.",
          ],
        },
      ],
      flow: [
        {
          title: "Apply",
          text: "A candidate completes the application on the public site. Files go to private storage and a confirmation email is sent.",
        },
        {
          title: "Screen",
          text: "Agency staff shortlist, invite, score and annotate the application. Several people work the same queue, and conflicting edits are refused rather than overwritten.",
        },
        {
          title: "Approve",
          text: "Approving an application records the decision and queues the outbound message in the same database transaction, so one can never exist without the other.",
        },
        {
          title: "Deliver",
          text: "A background worker signs the message and pushes it to the client's API. Failures retry with growing waits, and any that give up appear on the operations screen.",
        },
        {
          title: "Review",
          text: "The client's reviewers open the applicant in their own hub and accept, reject with a reason, or save the applicant for later.",
        },
        {
          title: "Return",
          text: "The decision travels back to the agency by a signed callback with the same retry rules. The agency locks the application and shows the outcome, and a declined applicant can be resubmitted with a note.",
        },
      ],
      decisions: [
        {
          title: "Two organisations, no shared database",
          body: "The agency and the client each own their data. They exchange a versioned payload over signed requests, with separate keys for each direction so either side can rotate theirs independently, and with replay protection on every call.",
        },
        {
          title: "Deliveries that survive failure",
          body: "Messages between the organisations go through an outbox: the business change and the outgoing message commit together, and a worker delivers it with backoff. Workers are safe to run on several instances at once, and no network call is ever made while a database lock is held.",
        },
        {
          title: "Safe to retry, safe to replay",
          body: "Every message carries an event identifier, so the receiver can discard duplicates. A genuine resubmission and a redelivery of a lost message are told apart by a round counter, and a decision that has been made cannot be silently reopened by a retry.",
        },
        {
          title: "Races fail loudly",
          body: "Several staff work one queue and an approval is final. Status changes only apply if the status has not moved, an approval is refused if the applicant's content changed in the meantime, and note saves refuse to overwrite newer text. A lost race returns a clear conflict instead of corrupting anything.",
        },
        {
          title: "Sign-in built for shared offices",
          body: "A correct password triggers an emailed one-time code. Sessions use short-lived access tokens and rotating refresh tokens stored only as hashes, with one live session per account and a short grace window so two open tabs do not log each other out. Password reset never reveals whether an address is registered.",
        },
        {
          title: "One definition for every form field",
          body: "A field catalogue defines the application form once. The public site, the validation, the admin views and the payload sent to the client are all built from it, so adding a field does not mean editing four codebases.",
        },
      ],
      architecture: [
        {
          name: "Front ends",
          detail:
            "A public site and an admin dashboard in React 19 and Vite, plus the client's review hub in TanStack Start with TypeScript, Tailwind and accessible Radix components.",
        },
        {
          name: "APIs",
          detail:
            "Two Express services on Node 22 with raw, parameterised SQL on PostgreSQL, security headers, split rate limits and a central error handler.",
        },
        {
          name: "Files and email",
          detail:
            "Private storage buckets where only object keys are stored and short-lived signed links are issued on demand. Email markup is built only through an escaping template.",
        },
        {
          name: "Integration",
          detail:
            "A signed, versioned contract with outbox workers on both sides: a delivery worker, a decision callback worker and a document copy worker.",
        },
      ],
      testing: {
        intro:
          "Both APIs have automated suites on Node's built-in test runner: 46 test files for the agency API and 17 for the client API, more than 1,100 test cases in total.",
        layers: [
          {
            name: "Sign-in and permissions",
            tool: "node --test",
            covers:
              "One-time codes, token rotation, session invalidation, login enumeration, password reset and every permission check.",
          },
          {
            name: "Delivery between organisations",
            tool: "node --test",
            covers:
              "Outbox retries and recovery, signed requests, resubmission versus redelivery, saved and declined decisions, and the callback and document copy workers.",
          },
          {
            name: "Races and data integrity",
            tool: "node --test",
            covers:
              "Approval cap races, concurrent status changes, hard delete rules, the audit trail, and notes that refuse to overwrite newer edits.",
          },
        ],
      },
      limits: [
        "The tests run against in-memory fakes of the database, so they cannot prove SQL behaviour under real locking. A disposable test database is the next step.",
        "The front ends are linted but have no automated UI tests yet.",
        "Rate limits and sessions live in process memory, which suits a single instance. Several instances would need a shared store.",
        "Schema changes are idempotent scripts rather than a migration framework.",
      ],
      gallery: [],
    },
    accent: "#34d399",
  },
  {
    id: 2,
    index: "02",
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
    id: 3,
    index: "03",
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
    id: 4,
    index: "04",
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
      embed: {
        url: "https://test-qr-generator.vercel.app/",
        title: "Use the real app",
        lead: "This is the deployed app, running here in your browser. Create a code, style it and download it.",
        note: "The API behind the optional features runs on free hosting, so the first request after a quiet period can take a while to wake up. If something seems stuck, give it a moment and try again.",
      },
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
];

export const process = [
  {
    n: "01",
    title: "Plan the failure cases first",
    text: "Delivery between two organisations will fail sometimes. On the recruitment platform, an approval and its outgoing message are saved together, failed deliveries retry with growing waits, and anything that gives up shows on an operations screen.",
    proof: "recruitment-platform",
  },
  {
    n: "02",
    title: "Make races fail loudly",
    text: "Several people work one queue and an approval is final. Stale updates are refused with a clear conflict, and an approval is blocked if the applicant's content changed after it was reviewed.",
    proof: "recruitment-platform",
  },
  {
    n: "03",
    title: "Test the risky parts",
    text: "PayrollPro has 885 automated tests across the API, helpers and a real browser, with accessibility checks included. The recruitment APIs have more than 1,100 test cases between them. Each case study also lists what the tests do not cover.",
    proof: "payrollpro",
  },
  {
    n: "04",
    title: "Ship it, then explain it",
    text: "Every project is deployed, and each has a case study that records the decisions and the honest limits. If I cannot explain a choice in writing, I have not finished thinking about it.",
    proof: "qr-studio",
  },
];
