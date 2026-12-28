export type LineColor = "emerald" | "orange" | "cobalt";

export interface ProjectItem {
  id: string;
  stationNumber: "01" | "02" | "03";
  lineColor: LineColor;
  statusLabel: "LIVE DEMO" | "PRIVATE REPO" | "PUBLIC REPO";
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  architectureSummary: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  stack: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  /** Drop a screenshot in /public/images/ and set its path here (e.g. "/images/safety-champion-hub.png"). */
  screenshotSrc: string | null;
  screenshotAlt: string;
  schematicModules: { code: string; name: string; detail: string }[];
  schematicFooter: string;
}

export interface CareerStop {
  stopNumber: string;
  company: string;
  roleSummary: string;
  shortTrack: string;
  tenureShort: string;
  tenureFull: string;
  location: string;
  lineColor: LineColor | "slate";
  subRoles?: { title: string; tenure: string }[];
  highlights: string[];
}

export interface SkillGroup {
  code: string;
  category: string;
  lineColor: LineColor | "slate";
  items: string[];
}

export const PROFILE = {
  name: "Jason Jefferson",
  role: "Frontend Engineer",
  locationShort: "Greater Philadelphia / Remote",
  locationFull: "Norristown, PA (Greater Philadelphia Area)",
  availability: "Open to Mid-Senior & Senior Frontend Engineer, UI Engineer, and Web Applications roles (Remote or Greater Philadelphia). No relocation or sponsorship needed.",
  email: "jljefferson102@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/jason-jefferson-philly",
  linkedinDisplay: "linkedin.com/in/jason-jefferson-philly",
  githubUrl: "https://github.com/jason-jefferson",
  githubDisplay: "github.com/jason-jefferson",
  siteUrl: "https://jason-jefferson.github.io",
  resumePdfUrl: "/jason-jefferson-resume.pdf",
  /** Real portrait stored in /public/images/headshot.jpg. */
  headshotSrc: "/images/headshot.jpg" as string | null,
  headshotAlt: "Portrait of Jason Jefferson, Frontend Engineer",
  summaryShort:
    "Frontend Engineer with 8.5+ years building scalable, accessible web applications across React, Angular, TypeScript, Next.js, and Gatsby.",
  summaryFull:
    "Experienced in modular UI component architecture, Figma-to-code delivery, WCAG accessibility, Lighthouse performance and SEO optimization, and e-commerce storefront engineering. Collaborative Agile teammate experienced partnering with Creative, Marketing, and Leadership stakeholders to ship high-quality user-centric web experiences.",
};

export const STATUS_LEDGER: { value: string; label: string }[] = [
  { value: "8.5+ YRS EXPERIENCE", label: "Frontend" },
  { value: "175+ PAGES SHIPPED", label: "GoHenry & Boathouse" },
  { value: "OPEN · REMOTE / PHILLY", label: "Available" },
  { value: "WCAG AA COMPLIANT", label: "A11y & SEO" },
  { value: "STATIC GITHUB PAGES", label: "Next.js 15" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "safety-champion-hub",
    stationNumber: "01",
    lineColor: "emerald",
    statusLabel: "LIVE DEMO",
    title: "Safety Champion Hub",
    shortTitle: "Safety Champion Hub",
    tagline: "Mobile-first delivery station operations web app",
    summary:
      "6 integrated modules covering an 87-aisle stow tracker across 6 clusters, weighted end-of-stow audits, PPE checkout, recognitions, associate directory, and 14-day safety warnings.",
    architectureSummary:
      "Built for real floor-operations reliability: mobile-first layouts engineered for fast single-hand scanning, PNG/CSV report exports directly in the browser, and real-time Firebase Firestore synchronization backed by an automatic localStorage fallback when connectivity drops.",
    highlights: [
      "6 integrated operational modules built around daily delivery station safety workflows",
      "87-aisle stow readiness tracker organized across 6 physical clusters",
      "Weighted end-of-stow audit scoring with trend charting",
      "PPE checkout tracking, associate shoutouts/recognitions, directory, and 14-day safety warning tracking",
      "Client-side PNG and CSV exports for shift reporting",
      "Real-time Firebase Firestore sync with automatic localStorage offline fallback",
    ],
    specs: [
      { label: "Modules", value: "6 integrated" },
      { label: "Coverage", value: "87 aisles · 6 clusters" },
      { label: "Sync", value: "Firestore + localStorage" },
      { label: "Exports", value: "PNG / CSV" },
    ],
    stack: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Firebase Firestore"],
    liveUrl: "https://jason-jefferson.github.io/safety-champion-hub/",
    repoUrl: "https://github.com/jason-jefferson/safety-champion-hub",
    screenshotSrc: "/images/safety-champion-hub.png",
    screenshotAlt:
      "Safety Champion Hub Grade History and Score Trend dashboard showing average shift score, cluster grades, and CSV export",
    schematicModules: [
      { code: "M1", name: "Stow Tracker", detail: "87 aisles · 6 clusters" },
      { code: "M2", name: "End-of-Stow Audit", detail: "Weighted score & trend" },
      { code: "M3", name: "PPE Checkout", detail: "Equipment sign-out" },
      { code: "M4", name: "Recognitions", detail: "Associate shoutouts" },
      { code: "M5", name: "Directory", detail: "Station lookup" },
      { code: "M6", name: "Safety Warnings", detail: "14-day tracking" },
    ],
    schematicFooter: "SCHEMATIC · 6 MODULES · FIRESTORE SYNC · PNG/CSV EXPORT",
  },
  {
    id: "pixelpolish",
    stationNumber: "02",
    lineColor: "orange",
    statusLabel: "PRIVATE REPO",
    title: "PixelPolish",
    shortTitle: "PixelPolish",
    tagline: "Full-stack consulting CRM & SSRF-hardened SEO auditor",
    summary:
      "13 App Router routes, 15 API route handlers, and 18 TSX components with Kanban/Table pipeline views, printable 1-page PDF scorecards, 3 demo storefronts, and dual Firestore/SQLite storage.",
    architectureSummary:
      "Engineered end to end on Next.js 16 and React 19 with strict server-side input protection (SSRF-hardened URL fetching for live SEO/PageSpeed audits), Web Crypto HMAC session authentication, dual Cloud Firestore and SQLite persistence, and dedicated @media print stylesheets that output crisp single-page client audit scorecards.",
    highlights: [
      "13 Next.js App Router routes, 15 API route handlers, and 18 reusable TSX components",
      "SSRF-hardened SEO and PageSpeed auditor preventing internal/private-network request abuse",
      "Kanban and Table CRM pipeline views for managing consulting prospects",
      "@media print stylesheets generating clean 1-page PDF audit scorecards",
      "3 interactive demo storefronts illustrating optimization patterns",
      "Web Crypto HMAC authentication with dual Cloud Firestore / SQLite storage backends",
    ],
    specs: [
      { label: "App Routes", value: "13 App Router" },
      { label: "API Layer", value: "15 route handlers" },
      { label: "UI Surface", value: "18 TSX components" },
      { label: "Storage", value: "Firestore + SQLite" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Vanilla CSS", "Cloud Firestore", "SQLite"],
    liveUrl: null,
    repoUrl: null,
    screenshotSrc: "/images/pixelpolish.png",
    screenshotAlt:
      "PixelPolish Command Center CRM dashboard showing monthly recurring revenue, pipeline snapshot, follow-up queue, and monthly care tasks",
    schematicModules: [
      { code: "RT", name: "App Router", detail: "13 pages & 3 storefronts" },
      { code: "API", name: "Route Handlers", detail: "15 SSRF-hardened routes" },
      { code: "CRM", name: "Pipeline Views", detail: "Kanban & Table modes" },
      { code: "PDF", name: "Audit Scorecards", detail: "@media print 1-page" },
    ],
    schematicFooter: "SCHEMATIC · PRIVATE REPO · HMAC AUTH · FIRESTORE / SQLITE",
  },
  {
    id: "youtube-ai-knowledge-hub",
    stationNumber: "03",
    lineColor: "cobalt",
    statusLabel: "PUBLIC REPO",
    title: "YouTube AI Knowledge Hub",
    shortTitle: "YouTube AI Knowledge Hub",
    tagline: "Interactive local-first video knowledge dashboard",
    summary:
      "Grid library and split-screen theater views with clickable [MM:SS] timestamp seeking, 6 structured summary formats, action checklists, code scratchpads, JSON backup/import, and optional Gemini AI sync.",
    architectureSummary:
      "Designed to turn long-form technical tutorials into scannable, reusable notes without vendor lock-in. Supports instant local-first JSON backup and import, split-screen synchronized video playback with clickable timestamp seeking, and optional Gemini API summary generation persisted to Firebase Firestore.",
    highlights: [
      "Grid library and split-screen theater viewing modes for tutorial study",
      "Clickable [MM:SS] timestamp markers that seek directly inside the embedded player",
      "6 structured summary formats paired with interactive action checklists",
      "Integrated code scratchpads for capturing snippets alongside timestamps",
      "Full JSON backup and import for portable, local-first knowledge ownership",
      "Optional Gemini API summary generation with Firebase Firestore sync",
    ],
    specs: [
      { label: "Views", value: "Grid + split theater" },
      { label: "Formats", value: "6 summary modes" },
      { label: "Navigation", value: "[MM:SS] seeking" },
      { label: "Persistence", value: "JSON + Firestore" },
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Firebase Firestore", "Gemini API"],
    liveUrl: null,
    repoUrl: "https://github.com/jason-jefferson/youtube-summarizer",
    screenshotSrc: "/images/youtube-ai-knowledge-hub.png",
    screenshotAlt:
      "YouTube AI Knowledge Hub split-screen theater view with embedded player, topic filters, and clickable timestamped AI summaries",
    schematicModules: [
      { code: "LIB", name: "Grid Library", detail: "Searchable video index" },
      { code: "THM", name: "Theater Mode", detail: "Split-screen + [MM:SS]" },
      { code: "SUM", name: "6 Formats", detail: "Structured summaries" },
      { code: "IO", name: "Checklists & JSON", detail: "Scratchpad + Gemini AI" },
    ],
    schematicFooter: "SCHEMATIC · PUBLIC REPO · LOCAL-FIRST · OPTIONAL GEMINI API",
  },
];

export const CAREER_STOPS: CareerStop[] = [
  {
    stopNumber: "01",
    company: "Amazon",
    roleSummary: "Safety Champion · Prev. Associate",
    shortTrack: "Safety compliance & active React/Next.js dev",
    tenureShort: "2025–PRES.",
    tenureFull: "October 2025 – Present",
    location: "Greater Philadelphia Area",
    lineColor: "emerald",
    subRoles: [
      { title: "Safety Champion", tenure: "November 2026 – Present" },
      { title: "Associate", tenure: "October 2025 – November 2026" },
    ],
    highlights: [
      "Promoted from Associate to Safety Champion; partner with site leadership on safety compliance and team operations while maintaining active hands-on frontend development in TypeScript, React, Next.js, and Tailwind CSS.",
      "Shipped Safety Champion Hub as a mobile-first 6-module operations web application supporting daily stow readiness, end-of-stow audits, PPE checkouts, recognitions, directory lookup, and 14-day safety warnings.",
    ],
  },
  {
    stopNumber: "02",
    company: "GoHenry",
    roleSummary: "Frontend Developer",
    shortTrack: "75+ campaign pages · ~15–20 UI components · Angular",
    tenureShort: "2021–2024",
    tenureFull: "April 2021 – December 2024 (3 yrs 9 mos)",
    location: "New York, NY",
    lineColor: "cobalt",
    highlights: [
      "Engineered 75+ responsive promotional campaign landing pages (2–3/month from Oct 2021 to Dec 2024) from Figma designs using React, TypeScript, JavaScript, HTML, and CSS with Google Marketing Platform.",
      "Architected ~15–20 modular, reusable React and TypeScript UI components and conducted weekly peer code reviews within a 3-engineer Agile team to uphold code quality and scalability.",
      "Enhanced the Angular blog web application using Angular and Angular Material — building and modifying email signup, pagination, and section-tab modules with RESTful API and JSON data integration.",
      "Implemented technical SEO, responsive design, and WCAG accessibility standards across the marketing website and Angular blog using Angular, HTML, CSS, and JavaScript to improve search visibility and cross-device usability.",
      "Partnered with Creative, Marketing, and Leadership stakeholders to modernize the GoHenry website using React, Angular, Gatsby, and responsive design best practices.",
    ],
  },
  {
    stopNumber: "03",
    company: "Boathouse Sports",
    roleSummary: "Web Developer",
    shortTrack: "100+ web pages · Shopify Liquid/Ruby · JSON-LD SEO",
    tenureShort: "2015–2020",
    tenureFull: "September 2015 – August 2020 (5 yrs)",
    location: "Philadelphia, PA",
    lineColor: "orange",
    highlights: [
      "Built and deployed 100+ responsive, accessible web pages on Boathouse.com using HTML, CSS, JavaScript, and UI/UX best practices.",
      "Enhanced technical SEO across Boathouse.com using JavaScript, HTML, and CSS with JSON-LD structured data, keyword-rich metadata, RESTful API integrations, and Google Marketing Platform.",
      "Engineered custom Shopify checkout functionality with a Ruby-based product class using Liquid and JSON to group related items for automated quantity discounts, promotional offers, and alternative payment methods.",
      "Developed custom Shopify storefront designs and reusable templates using Liquid, HTML, and CSS to align with brand guidelines and improve the shopping experience.",
    ],
  },
  {
    stopNumber: "04",
    company: "Dossier Systems",
    roleSummary: "Test Engineer",
    shortTrack: "QA automation macros · SaaS & mobile emulator testing",
    tenureShort: "2014–2015",
    tenureFull: "September 2014 – March 2015 (7 mos)",
    location: "King of Prussia, PA",
    lineColor: "slate",
    highlights: [
      "Created Excel macro scripts to streamline QA tracking and spreadsheet management workflows.",
      "Performed quality assurance testing on new releases of the SaaS platform, identifying and documenting defects prior to release.",
      "Executed mobile application testing using smartphone emulators to validate cross-device functionality and reliability.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: "S1",
    category: "Languages",
    lineColor: "cobalt",
    items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "JSON"],
  },
  {
    code: "S2",
    category: "Frameworks & Libraries",
    lineColor: "emerald",
    items: ["React", "Angular", "Angular Material", "Next.js", "Gatsby", "Vite", "jQuery"],
  },
  {
    code: "S3",
    category: "Styling & UI/UX",
    lineColor: "orange",
    items: ["Tailwind CSS", "Sass/SCSS", "Figma", "Responsive Design", "Web Accessibility (WCAG)"],
  },
  {
    code: "S4",
    category: "APIs, E-Commerce & Data",
    lineColor: "cobalt",
    items: [
      "RESTful APIs",
      "Firebase / Firestore",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "SQLite",
      "SSE",
      "Liquid (Shopify)",
      "Ruby (Shopify Scripts)",
      "Jinja",
    ],
  },
  {
    code: "S5",
    category: "Performance, SEO & Marketing",
    lineColor: "emerald",
    items: ["Lighthouse", "Technical SEO", "JSON-LD", "Google Marketing Platform"],
  },
  {
    code: "S6",
    category: "Tools & Workflow",
    lineColor: "slate",
    items: ["Git", "Bitbucket", "Jira", "CI/CD", "npm", "Yarn", "Agile/Scrum"],
  },
];

export const EDUCATION = {
  credential: "Coursework in Computer Science",
  school: "Drexel University",
  location: "Philadelphia, PA",
  tenure: "September 2013 – August 2015",
  honors: ["Eagle Scout"],
};

export const LINE_TOKENS: Record<
  LineColor | "slate",
  { headerBg: string; lineBg: string; badgeBg: string; badgeText: string; ringBorder: string }
> = {
  emerald: {
    headerBg: "var(--header-emerald)",
    lineBg: "var(--line-emerald)",
    badgeBg: "var(--badge-emerald-bg)",
    badgeText: "var(--badge-emerald-ink)",
    ringBorder: "var(--line-emerald)",
  },
  orange: {
    headerBg: "var(--header-orange)",
    lineBg: "var(--line-orange)",
    badgeBg: "var(--badge-orange-bg)",
    badgeText: "var(--badge-orange-ink)",
    ringBorder: "var(--line-orange)",
  },
  cobalt: {
    headerBg: "var(--header-cobalt)",
    lineBg: "var(--line-cobalt)",
    badgeBg: "var(--badge-cobalt-bg)",
    badgeText: "var(--badge-cobalt-ink)",
    ringBorder: "var(--line-cobalt)",
  },
  slate: {
    headerBg: "var(--surface-elevated)",
    lineBg: "var(--border-strong)",
    badgeBg: "var(--surface-panel)",
    badgeText: "var(--ink-secondary)",
    ringBorder: "var(--border-strong)",
  },
};
