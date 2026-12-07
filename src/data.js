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
    accent: "#00e5ff",
  },
  {
    id: 2,
    index: "02",
    title: "PayrollPro",
    kind: "Business operations",
    description:
      "A full-stack payroll management application for handling employees, secure authentication and payroll processing through a clean, modern interface built for people who need accuracy and speed.",
    tech: ["React", "CSS", "Express", "MongoDB"],
    image: "/payrollpro.webp",
    github: "https://github.com/codemande/Payroll-Pro.git",
    live: "https://payroll-pro-lilac.vercel.app/",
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
