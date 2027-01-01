// ─────────────────────────────────────────────────────────────────────────────
//  THE MOTHER SOURCE
//  Every surface (this site, /kit copy blocks, LinkedIn, Malt, Upwork) is a
//  projection of this file. Change a fact here, then propagate, never the
//  other way round. /kit keeps the hand-written EN/FR prose used to paste into
//  each platform; the structured facts below are what the prose must agree with.
// ─────────────────────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

// One title on every surface since 2026-11-26 (site, CV, share images, LinkedIn banner). Never "Senior".
// Roles stay per position (Co-Founder & CTO of Piktechs, etc.).
const title = { en: 'Software & AI Engineer · Full-Stack, LLM Systems, Agents', fr: 'Ingénieur logiciel et IA · full-stack, systèmes LLM, agents' };

export const identity = {
  name: 'El Mahdi Moubarak',
  // deliberately different on Fiverr and Upwork, where the public first name is "Adam"
  publicNames: { site: 'El Mahdi Moubarak', linkedin: 'El Mahdi MOUBARAK', malt: 'El Mahdi M.', upwork: 'Adam M.', fiverr: 'Adam' },
  title,
  // same as `title`; kept as its own key because the knowledge base reads it
  cvTitle: title,
  // no trailing period: the home hero adds it
  headline: { en: 'I build SaaS products, LLM features and browser agents, and ship them to production', fr: 'Je conçois des SaaS, des fonctionnalités LLM et des agents navigateur, et je les mets en production' },
  // no public city since 2026-11-26: the site shows the country only.
  // Kept as a key because the knowledge base reads it; past places (IMT Nord Europe, ALTAO, Worldline) stay on their entries.
  city: null,
  location: { en: 'France · Remote worldwide, open to hybrid', fr: 'France · télétravail (monde entier), hybride possible' },
  email: 'elmahdi@moubarak.dev',
  website: 'https://moubarak.dev/',
  linkedin: 'https://linkedin.com/in/el-mahdi-moubarak',
  github: 'https://github.com/mahdidaemon',
  calendly: 'https://calendly.com/moubarakelmahdipro/',
  languages: { en: 'French (native) · English (C1, TOEIC) · Spanish (professional)', fr: 'Français (natif) · Anglais (C1, TOEIC) · Espagnol (professionnel)' },
  // first production work in 2019 (Worldline internship); internships and work alongside the 2022 degree included.
  // Public copy gives each role its dates (no "since 2019" since 2026-12-03), never a year count a reader would recompute from the degree date.
  experienceSince: 2019,
  domains: { en: 'healthcare, fintech and cybersecurity', fr: 'santé, fintech et cybersécurité' },
  rates: { maltDaily: '550 €/day', upworkHourly: '$55/hr' },
  availability: { en: 'more than 30 h/week · remote worldwide; hybrid and other arrangements open to discussion', fr: 'plus de 30 h/semaine · télétravail dans le monde entier ; hybride et autres formules à discuter' },
  clientSectors: { en: 'IT & digital services · software publishers · healthcare providers · banking & financial services', fr: 'services numériques et IT · édition de logiciels · fournisseurs de soins de santé · banques et services financiers' },
  entryOffer: { en: 'a paid audit or a 5-10 day proof of concept with one measurable deliverable', fr: 'un audit payant ou une preuve de concept de 5 à 10 jours, avec un livrable mesurable' },
};

// Read by the knowledge base only. The two pre-rollout estimates (ALTAO savings, Worldline speed) left every public
// text on 2026-12-12. Mehdi put the ALTAO one back on LinkedIn on 2026-12-31 (one hospital, past data, per year): always
// said as an estimate.
export const proof = [
  { claim: { en: 'Medical platform for hospitals, sole engineer: 5,000+ documents processed.', fr: "Plateforme médicale pour hôpitaux, seul ingénieur : 5 000+ documents traités." }, source: 'ALTAO Santé' },
  { claim: { en: 'Security Rating®, a cyber-rating SaaS used by 200+ organizations.', fr: 'Security Rating®, SaaS de cyber-notation utilisé par 200+ organisations.' }, source: 'Board of Cyber' },
  { claim: { en: "Agentic QA with jev-ultrafast, Browser Use's browser agent: permanent checks on what each plan unlocks and who can do what, each one decided by a SQL query on the database.", fr: "QA par agent navigateur avec jev-ultrafast, l'agent navigateur de Browser Use : des vérifications permanentes sur ce que débloque chaque offre et qui a le droit de faire quoi, chacune tranchée par une requête SQL sur la base." }, source: 'Piktechs' },
  { claim: { en: 'AI card scanner: of four candidate vision models, two obeyed a prompt-injection card and one errored; the fallback is the one that resisted.', fr: "Scanner de cartes IA : sur quatre modèles de vision candidats, deux ont obéi à une carte piégée par injection de prompt et un a planté ; le repli est celui qui a résisté." }, source: 'Piktechs' },
  { claim: { en: 'Paper trading only: ~12,000 simulated trades across 75 strategy configurations (strategy, coin, time frame), settled against the Chainlink oracle; no edge after fees.', fr: "En paper trading seulement : ~12 000 trades simulés sur 75 configurations (stratégie, crypto, durée), réglés contre l'oracle Chainlink ; aucun avantage après frais." }, source: 'Polymarket Up/Down Lab' },
  // PDFold (archived, no paying user) left on 2026-11-26; Mon Jouet Montessori came back the same day with its figures
  // (emoubarak.github.io-runs/affirmations-cv.md); /kit keeps both projects.
  { claim: { en: "Paid corporate AI training: two sessions, in French and English, with a public testimonial from the company's Chief People Officer.", fr: "Formation IA en entreprise, payée : deux sessions, en français et en anglais, avec un témoignage public de la DRH." }, source: 'DRIVECO' },
];

// How I work with AI: principles, each with the place where a reader can check it.
// No vanity numbers here on purpose: the proof is the linked work, not a count.
// Off /cv and /kit since 2026-12-12 (short texts, nothing that reads like a justification); the knowledge base still reads it.
export const aiApproach = {
  intro: { en: "Six rules I follow when I build with AI, each with a link to the work that shows it." },
  // /cv shows these next to the Piktechs entry, which carries the "SQL query decides pass or fail" wording:
  // principle 1 describes the same check without repeating it.
  principles: [
    {
      title: 'Done means I saw it work',
      text: "Before I call a task done, I check it on the product: screenshots at the screen widths people use, and a browser agent that signs in to the test app as a given kind of user. A query on the database then checks the result.",
      proof: { label: 'account-state-check', href: '/work/account-state-check' },
    },
    {
      title: 'An AI feature starts with its threat model',
      text: "A model can read text written by an attacker: a business card, an email, a web page. Before writing the prompt, I list what the feature must never do, then pick the model that passes those tests.",
      proof: { label: 'Piktechs', href: '/work/piktechs' },
    },
    {
      title: 'Extra checks where a bug would go unnoticed',
      text: "On Piktechs, every code change runs the unit and Playwright tests in CI, and only I approve a release to production. Billing, permissions and anything touching another account's data also get mandatory checks and a review by a different model from the one that wrote the code.",
      proof: { label: 'Piktechs', href: '/work/piktechs' },
    },
    {
      title: 'Measure before believing',
      text: "Models give different answers to the same prompt, and backtests overstate results. I repeat each test many times, test out of sample and try to break a result before I trust it. My Polymarket research found no tradable edge; the repository publishes the method and the results.",
      proof: { label: 'Polymarket Up/Down Lab', href: 'https://github.com/mahdidaemon/polymarket-updown-lab' },
    },
    {
      title: 'Put each correction where the next session reads it',
      text: "I write each correction into a file the next agent session reads (a CLAUDE.md rule, a skill or a project memory), the narrowest one that works. If a written rule fails twice, I replace it with a hook that blocks the mistake.",
      proof: { label: 'Agent Harness', href: '/harness' },
    },
    {
      title: 'Automate what I do twice',
      text: "I automate any task I have done twice. An agent runs alone only with an end condition, a budget, a way to check its own work and a way to reach me, and it stops to ask before spending beyond its budget, and before passwords, publishing, a production release or a deletion that cannot be undone.",
      proof: { label: 'Agent Harness', href: '/harness' },
    },
  ],
};

// Published publicly by the people quoted. Never paraphrased, never anonymised upward.
export const testimonials = [
  {
    quote: { en: 'Learning how to use AI effectively is becoming a real lever for efficiency and impact. During our ChatGPT Workshop, "Make AI work for you", we explored how AI can support us from the very first question to the automation of a complete business process. A big thank you to El Mahdi MOUBARAK for leading this insightful and energizing session. He brought both technical depth and a very practical mindset.' },
    author: 'Bérénice Harfouf-Ponthus', role: { en: 'Chief People Officer', fr: 'DRH' }, org: 'DRIVECO',
    source: 'LinkedIn', public: true,
  },
  {
    quote: { en: 'We trusted El Mahdi with the mobile app for our delivery service. He taught himself what he needed and built the app autonomously. I recommend him strongly.', fr: "Nous avons fait confiance à El Mahdi pour notre projet de développement de l'application mobile d'un service de livraison. Il a su se former et développer l'application mobile en autonomie. Je vous le recommande fortement !" },
    author: 'Leo Durfort', role: { en: 'CEO', fr: 'CEO' }, org: 'Deuspi',
    source: 'Malt', public: true,
  },
];

// The offer, as stated on Malt and Upwork. The homepage shows the first three.
export const services = [
  {
    title: "SaaS & Web Apps",
    description: "Your product from the spec to a first version in production: architecture, code and deployment, with one engineer on the whole stack.",
    audience: "For founders starting a product",
  },
  {
    title: "AI Automation & Agents",
    description: "AI agents and LLM workflows that take a manual task off your team: sorting incoming requests, updating the client record, drafting replies for you to review.",
    audience: "For teams that repeat the same task every day",
  },
  {
    title: "LLM Integration",
    description: "Data extraction from scans and PDFs, and OpenAI, Claude or Gemini models inside your existing product, with rate limits, a fallback model and evaluation in place.",
    audience: "For products that already have users and need an AI feature",
  },
  {
    title: "AI-Generated MVP Rescue",
    description: "An app built with Lovable, Bolt, Cursor or Claude Code that breaks in production: audit, security (auth, Supabase RLS, exposed API keys), refactoring, tests, deployment.",
    audience: "For founders whose prototype cannot ship",
  },
  {
    title: "Self-Hosted AI Agents",
    description: "Installing and securing agent runtimes on your own server or VPS (OpenClaw, Hermes Agent, GPT- and Claude-based agents, or a custom stack), wired into Slack, WhatsApp, Telegram, your CRM and Google Workspace, with custom skills and MCP.",
    audience: "For teams who want their agents on their own infrastructure",
  },
  {
    title: "Shopify Where It Gets Technical",
    description: "Custom apps, Liquid, checkout work, and order-to-fulfilment automation connecting Shopify to your factory, ERP, CRM or AI workflows.",
    audience: "For stores past what themes and plugins can do",
  },
  {
    title: "Corporate AI Training",
    description: "Hands-on AI sessions in French or English, built on your company's own processes, from the first prompt to automating a complete business process.",
    audience: "For companies onboarding their teams to AI",
  },
];

// Experiences: the English text of his LinkedIn profile (2027-01-01), word for word (minus the web addresses in the KSUR line); a change goes to both. Light markup, rendered by Experience.astro on the home page: **bold** for a key phrase,
// ==text== for a result (accent colour). The knowledge base keeps ** and drops ==.
// `proof`: one line seen without opening the job, a fact already in its text (or a quote from `testimonials`).
// `logo`: square picture in public/logos/square. `url` links the company name; `links` are the proofs shown under the role (case studies, store, testimonial).
export const experiences = [
  {
    // 2027-01-01 (Mehdi): Piktechs and KSUR each have their line, seen at once (they were grouped under "Own ventures").
    // The CV PDFs follow since the same day; they keep more technical detail and a longer skills list.
    company: "Piktechs",
    logo: "piktechs",
    url: "https://piktechs.com",
    role: "Co-Founder & CTO",
    period: "Mar 2026 – Present",
    location: "France · Remote",
    summary: "B2B SaaS for field sales teams: NFC/QR digital business cards, lead capture and qualification, CRM sync, and team workspaces.",
    achievements: [
      "**Took the platform to production**, including an **Android app on Google Play** from the same codebase (Capacitor).",
      "Implemented **live Stripe billing** (customer portal, webhooks, per-seat team plans) and multi-tenant workspaces isolated by **Postgres row-level security**.",
      "Built an **AI business-card scanner** using a vision LLM with per-user quotas, prompt-injection protection, and an on-device OCR fallback.",
      "Wired automated CI tests, a **browser agent** verifying plan permissions on staging, and an **AI agent harness** driving routine ops and code maintenance.",
    ],
    links: [
      { label: "See the project", href: "/work/piktechs" },
    ],
    stack: ["React", "TypeScript", "Supabase (Postgres, RLS, Edge Functions)", "Stripe", "Capacitor", "Vision LLM (OpenRouter)", "Playwright", "GitHub Actions"],
  },
  {
    // 2026-12-31 (Mehdi): EMM is not shown any more, and Amazzool is a project of KSUR.
    company: "KSUR",
    logo: "ksur",
    url: "https://www.agence-ksur.com/",
    role: "CTO",
    period: "Mar 2026 – Present",
    location: "France · Remote",
    summary: "Technical lead at a digital agency for SMBs, partnering with THE ICON in Belgium.",
    achievements: [
      "Lead **architecture, delivery, and self-hosted infrastructure** across client projects (web apps, mobile apps, CRMs, automations, and technical SEO/GEO).",
      "Designed and built **Amazzool**, a mobile marketplace for Sudan and its diaspora, before its public launch.",
      "Built a reusable **AI agent harness** and automation layer to handle routine maintenance, ops, and delivery.",
    ],
    links: [{ label: "See Amazzool", href: "/work/amazzool" }],
    stack: ["TypeScript", "React", "Capacitor", "Supabase", "Python", "Claude Code", "Docker", "Hetzner", "SEO / GEO"],
  },
  {
    company: "DRIVECO",
    logo: "driveco",
    url: "https://www.driveco.com",
    role: "AI Trainer",
    period: "Jun 2026 – Jul 2026",
    proof: "“Technical depth and a very practical mindset”, says its Chief People Officer",
    location: "Paris (Hybrid)",
    summary: "**Two corporate AI workshops** (\"Make AI work for you\"), in French and English, for DRIVECO's business teams (EV charging operator).",
    achievements: [
      "Built the training material in both languages: presentation and **ten practical exercises** (sales, HR, finance, supply chain, support) covering ChatGPT connectors (Notion, Outlook, SharePoint, Slack) and custom GPTs.",
      "Led both sessions, taking teams from first prompts to automating a complete business process.",
    ],
    links: [
      { label: "Public testimonial on LinkedIn", href: "https://www.linkedin.com/posts/el-mahdi-moubarak_merci-%C3%A0-toute-l%C3%A9quipe-driveco-de-mavoir-share-7480266785208926210-AIX7/" },
    ],
    stack: ["ChatGPT", "Custom GPTs", "Connectors (Notion, Outlook, SharePoint, Slack)"],
  },
  {
    company: "Board of Cyber",
    logo: "board-of-cyber",
    url: "https://www.boardofcyber.io",
    role: "Full-Stack Engineer",
    period: "Mar 2023 – Feb 2026",
    proof: "A cyber-rating SaaS used by 200+ organizations",
    location: "Paris (Remote)",
    summary: "Mostly front-end, in a **20-engineer team** on Security Rating®, a SaaS cyber-rating platform used by ==200+ organizations== (client platform, back office and manager office).",
    achievements: [
      "Built **Angular components**, handled version upgrades across the shared codebase, and maintained Spectator test coverage.",
      "Built a Python **vulnerability-scanning probe** on nmap to automate attack-surface data collection for cyber ratings.",
      "Maintained the company marketing site in collaboration with Customer Success Managers, handling UI updates and SEO optimization.",
    ],
    stack: ["Angular", "AngularJS", "TypeScript", "Python", "nmap", "Spectator", "Docker", "CI/CD"],
  },
  {
    company: "ALTAO Santé",
    logo: "altao",
    url: "https://www.linkedin.com/company/altao---recherche-developpement-marketing-sante",
    role: "Full-Stack & AI Engineer",
    period: "Sep 2021 – Sep 2022",
    proof: "Sole engineer, 5,000+ hospital documents processed",
    location: "Lille (On-site)",
    summary: "**Sole software engineer** on a medical platform helping hospitals correct discharge summaries (==5,000+ documents processed==, estimated ==~€700k/year== potential value on one hospital's historical data).",
    achievements: [
      "Gathered requirements with physicians, wrote technical specs and designed the interface.",
      "Integrated **ML prediction models** and rule engines built by the Data Science team.",
      "Deployed and monitored the **AWS infrastructure**.",
    ],
    stack: ["Vue.js", "Django", "Python", "PostgreSQL", "AWS"],
    links: [{ label: "See the project", href: "/work/altao-discharge-summary-tool" }],
  },
  {
    company: "Deuspi",
    logo: "deuspi",
    url: "https://www.linkedin.com/company/deuspi/",
    role: "Mobile Software Engineer",
    period: "Mar 2021 – Jun 2021",
    location: "Lille (Remote)",
    summary: "**Sole mobile engineer** on the v1 of a React Native gamified grocery delivery app, taking the product from web-only to mobile.",
    achievements: [
      "Built the mobile frontend from the designer's wireframes to production.",
      "Co-defined REST API contracts with the backend engineer for real-time order tracking and inventory sync.",
    ],
    stack: ["React Native", "JavaScript", "REST APIs"],
    links: [{ label: "See the project", href: "/work/deuspi" }],
  },
  {
    company: "Worldline",
    logo: "worldline",
    url: "https://worldline.com",
    role: "Full-Stack Engineer",
    period: "Apr 2019 – Aug 2019",
    location: "Seclin (On-site)",
    summary: "Internal R&D tool for interactive MQTT payment demos.",
    achievements: [
      "Built a web application to create, store and replay payment test sets, replacing manual MQTT debugging requests.",
    ],
    stack: ["Vue.js", "Spring Boot", "Java", "MQTT", "Docker"],
  },
];

export const education = [
  {
    degree: "Engineering Degree (Master's level) in CS, Networks & Telecoms",
    school: "IMT Nord Europe",
    logo: "imt-nord-europe",
    period: "2017 – 2022",
    detail: "Lille, France.",
  },
  {
    degree: "Scientific Baccalaureate, Math Major",
    school: "Lycée Français International Louis-Massignon",
    period: "2017",
    detail: "AEFE network · Casablanca, Morocco.",
  },
];

export const certifications = [
  { name: 'TOEIC', provider: 'ETS', issued: 'December 2020' },
];

// The 15 skills of his LinkedIn profile, in its order (2027-01-01): the tools are in each experience's stack.
export const skills = [
  { label: "AI", items: ["AI Agents", "Large Language Models (LLM)", "Harness Engineering", "Model Context Protocol (MCP)", "Browser Automation"] },
  { label: "Product & architecture", items: ["Full-Stack Development", "Software Architecture", "Software as a Service (SaaS)", "Product Development", "Mobile Application Development", "DevOps"] },
  { label: "Core stack", items: ["TypeScript", "Python", "React.js", "PostgreSQL"] },
  // spoken languages are in identity.languages, shown under Skills on the home page
];

// The detailed list, read by the knowledge base only since 2027-01-01 (the home page shows `skills`).
export const techGroups = [
  // 2026-11-26: only skills that a piece of work on the site or the CV shows (emoubarak.github.io-runs/affirmations-cv.md)
  { label: "AI & Automation", items: ["AI Agents", "Harness engineering", "Claude Code (skills, hooks, subagents, MCP)", "Browser agents & agentic QA (Browser Use, TypeSafe Jev)", "LLM APIs (OpenAI, Claude, Gemini, OpenRouter)", "LLM evaluation & prompt-injection testing", "Local LLMs (llama.cpp, GGUF)", "OCR & Vision pipelines"] },
  { label: "Web & Mobile Dev", items: ["TypeScript", "JavaScript", "Next.js", "React", "React Native", "Capacitor", "Angular", "Vue.js", "Node.js", "Python", "Django", "PostgreSQL", "Supabase"] },
  { label: "Cloud & DevOps", items: ["AWS (EC2, Route53, Amplify)", "Docker", "CI/CD", "Vercel"] },
  { label: "Payments & SEO", items: ["Stripe", "SEO"] },
];

export const interests = [
  { title: "Philosophy", detail: "Back to first principles, then make do with what's at hand: the French call it système D. Jung for what hides under the surface, the doors of perception for what the mind filters out, nature for the simplest answers." },
  { title: "Guitar", detail: "17 years. Former VP of the Music Club at IMT Nord Europe." },
];

// Projects live in projects.json (one entry per project), read through projects.js.
