// Single source of truth for public site copy. Only real work and verifiable
// claims belong here — no invented clients, metrics or testimonials.

export const company = {
  name: "Oreece",
  legalName: "Oreece Business Solutions",
  email: "hello@oreece.co.nz",
  careersEmail: "info.oreece@gmail.com",
  phone: "+64 22 354 1659",
  phoneHref: "tel:+64223541659",
  whatsapp: "https://wa.me/64223541659?text=" + encodeURIComponent("Kia ora Oreece, I'd like to talk about a project."),
  regions: ["Aotearoa New Zealand", "Sri Lanka"],
};

// Add the profile URL to show an icon in the footer; empty entries are hidden.
export const socials: { name: "Facebook" | "LinkedIn" | "TikTok" | "Instagram"; url: string }[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/oreece" },
  { name: "Facebook", url: "https://www.facebook.com/oreecesolutions" },
  { name: "TikTok", url: "https://www.tiktok.com/@oreece.limited" },
  { name: "Instagram", url: "https://www.instagram.com/oreece.limited" },
];

export const founderSocials: typeof socials = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/nishangamage/" },
  { name: "Facebook", url: "https://www.facebook.com/nishan.gamage.3998/" },
  { name: "Instagram", url: "https://www.instagram.com/nishangamage_" },
  { name: "TikTok", url: "https://www.tiktok.com/@nishan_gamage" },
];

export type ServiceSlug = "software" | "ai" | "marketing";

export const services: {
  slug: ServiceSlug;
  eyebrow: string;
  title: string;
  summary: string;
  outcomes: string[];
  capabilities: string[];
}[] = [
  {
    slug: "software",
    eyebrow: "01",
    title: "Custom software & platforms",
    summary:
      "Business systems built around how your team actually works — from customer-facing web apps to the operational platforms that run your back office.",
    outcomes: [
      "Replace spreadsheets and paper forms with one system of record",
      "Give staff fast, mobile-friendly tools on the shop floor or in the field",
      "Own your code, your data and your roadmap",
    ],
    capabilities: [
      "Web & mobile applications",
      "Internal platforms, CRMs & portals",
      "Workflow, inventory & operations systems",
      "Integrations with Xero, payment and booking tools",
      "Cloud architecture on Supabase, Vercel & AWS",
      "Support, maintenance & continuous improvement",
    ],
  },
  {
    slug: "ai",
    eyebrow: "02",
    title: "AI & automation",
    summary:
      "Practical AI that removes manual work — agents, automations and data pipelines with a human approval step wherever it matters.",
    outcomes: [
      "Hours of repetitive admin handed to reliable workflows",
      "AI drafts, people approve — nothing goes out unchecked",
      "Clear audit trails for every automated decision",
    ],
    capabilities: [
      "AI agents & assistants on Claude and leading models",
      "Workflow automation with n8n",
      "Document, email & data extraction",
      "Lead capture, routing & follow-up automation",
      "Reporting & analytics pipelines",
      "Privacy-first design aligned to the NZ Privacy Act 2020",
    ],
  },
  {
    slug: "marketing",
    eyebrow: "03",
    title: "Digital marketing & growth",
    summary:
      "Websites and campaigns that turn local search and social attention into enquiries — measured, accountable and built to rank in the markets you sell to.",
    outcomes: [
      "Be found by customers searching in your region",
      "Turn website traffic into qualified enquiries",
      "Know what is working, every month, in plain language",
    ],
    capabilities: [
      "Conversion-focused websites",
      "Local SEO & Google Business Profile",
      "Social media content & scheduling",
      "Paid search & social campaigns",
      "Analytics, tracking & reporting",
      "Brand identity & content design",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  location: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string[];
  stack: string[];
  services: ServiceSlug[];
  industry: IndustrySlug;
  url?: string;
  image?: string;
  status: string;
  tone: "ink" | "red" | "pounamu" | "sand";
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "jcp-car-parts",
    client: "JCP Car Parts",
    sector: "Automotive · Dismantling",
    location: "Auckland",
    title: "A barcode-driven operations platform for a vehicle dismantler",
    summary:
      "From vehicle intake to sellable stock, every part is tracked through stripping, photography, QC and put-away — on phones on the floor and dashboards in the office.",
    challenge:
      "Parts moved between strip, store and sales teams on paper forms, with no reliable picture of what was in stock, where it was, or who handled it.",
    solution: [
      "End-to-end workflow: intake → strip → handover → photo → QC → put-away → final QA",
      "Mobile floor app with camera and handheld-scanner barcode support that keeps working offline",
      "Store team management: zones, work queues, stock counts and picking",
      "Business rules enforced in the database with a complete audit trail",
    ],
    stack: ["Next.js", "Supabase", "PostgreSQL", "PWA"],
    services: ["software"],
    industry: "automotive",
    url: "https://jcpcarparts.co.nz",
    image: "/work/jcp.jpg",
    status: "Platform delivered · rollout in progress",
    tone: "ink",
  },
  {
    slug: "rusteze-auto-spa",
    client: "Rusteze Auto Spa",
    sector: "Automotive · Detailing",
    location: "Auckland",
    title: "A bilingual website and CMS for an Auckland detailing studio",
    summary:
      "A fast, search-optimised website in English and te reo Māori, with a private admin portal for enquiries, bookings, services, gallery, blog and reviews.",
    challenge:
      "The studio needed a premium online presence that ranked locally and let the team manage content and enquiries without a developer.",
    solution: [
      "Server-rendered site built for speed and local SEO, with structured data",
      "English and te reo Māori language support",
      "Admin portal for enquiries, bookings, customers, services, gallery and blog",
      "Interactive before/after comparisons and quote forms with spam protection",
    ],
    stack: ["React", "TanStack Start", "Supabase", "Tailwind CSS"],
    services: ["software", "marketing"],
    industry: "automotive",
    url: "https://rustezeautospa.co.nz",
    image: "/work/rusteze.jpg",
    status: "Live",
    tone: "red",
  },
  {
    slug: "pristine-pro-moving",
    client: "Pristine Pro Moving",
    sector: "Moving · Removals",
    location: "Auckland",
    title: "A quote-first website and operations platform for an Auckland moving company",
    summary:
      "A fast, local-SEO website that turns visitors into quote requests, backed by an admin platform for leads, quotes, bookings, jobs, staff and vehicles.",
    challenge:
      "A new moving business needed to earn trust online from day one and run quoting, bookings and jobs from one place as it grows from a single operator to a multi-vehicle team.",
    solution: [
      "Quote-first website with a quick-quote bar, service and service-area pages, and click-to-call and WhatsApp throughout",
      "CRM with a lead pipeline, follow-ups, line-item quotes and quote-to-booking conversion",
      "Booking calendar, job checklists, and staff and vehicle assignment with double-booking warnings",
      "Review workflow, analytics dashboards, a lightweight CMS and spam-protected forms",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    services: ["software", "marketing"],
    industry: "trades",
    url: "https://www.pristinemovers.co.nz",
    image: "/work/pristine.jpg",
    status: "Website live · operations platform built",
    tone: "pounamu",
  },
  {
    slug: "lucky-ceylon-tours",
    client: "Lucky Ceylon Tours",
    sector: "Tourism · Travel",
    location: "Sri Lanka",
    title: "A tour booking website that turns browsers into enquiries",
    summary:
      "A tourism website where travellers explore destinations, shortlist favourites into a personal itinerary and send a tailored enquiry in a few clicks.",
    challenge:
      "International travellers needed to understand the offer quickly and trust an operator they had never met before reaching out.",
    solution: [
      "Destination explorer with build-your-own itinerary",
      "Tour package catalogue",
      "Structured enquiry flow that captures travel dates and preferences",
      "SEO-ready pages for international search",
    ],
    stack: ["Next.js", "React"],
    services: ["software", "marketing"],
    industry: "tourism",
    url: "https://luckyceylontour.com",
    image: "/work/lucky-ceylon.jpg",
    status: "Live",
    tone: "sand",
  },
];

// Businesses we work with. `href` links to a case study where one exists; `logo` is the partner's own
// logo (from their site, project files or supplied by them), shown on a dark tile when `dark` is set and
// a little larger when `tall` (stacked logos).
export const partners: { name: string; href?: string; logo?: string; dark?: boolean; tall?: boolean }[] = [
  { name: "Fernfresh Limited", logo: "/partners/fernfresh.png", tall: true },
  { name: "Pristine Pro Limited", href: "/work/pristine-pro-moving", logo: "/partners/pristine.png" },
  { name: "Rusteze Auto Spa", href: "/work/rusteze-auto-spa", logo: "/partners/rusteze.png", dark: true },
  { name: "Talent Staff Recruitment", logo: "/partners/talent-staff.png", tall: true },
  { name: "JCP Car Parts", href: "/work/jcp-car-parts", logo: "/partners/jcp.png" },
  { name: "Lucky Ceylon Tours", href: "/work/lucky-ceylon-tours", logo: "/partners/lucky-ceylon.png" },
];

export const principles = [
  {
    title: "One accountable lead",
    body: "A single point of contact who knows your business, works around your time zone and answers the phone.",
  },
  {
    title: "Fixed scope, clear pricing",
    body: "Proposals with scope, milestones and price agreed up front. No surprise invoices.",
  },
  {
    title: "You own everything",
    body: "Your code, your data, your accounts. Full handover documentation, no lock-in.",
  },
  {
    title: "Secure by default",
    body: "Least-privilege access, audit trails and privacy built in from day one — not bolted on.",
  },
];

export const process = [
  {
    step: "Discover",
    body: "We map your workflows, goals and constraints, then agree a scoped proposal with a fixed price.",
  },
  {
    step: "Design",
    body: "Clickable prototypes you can test with your team before a line of production code is written.",
  },
  {
    step: "Build",
    body: "Short delivery cycles with a working demo every fortnight, so you always know where things stand.",
  },
  {
    step: "Run & improve",
    body: "Launch support, monitoring and a roadmap for what comes next — at a pace that suits you.",
  },
];

export type IndustrySlug = "automotive" | "tourism" | "trades" | "professional" | "retail" | "nfp";

// Only automotive, tourism and trades have delivered case studies; the rest describe what we build, not past clients.
export const industries: { slug: IndustrySlug; name: string; summary: string; builds: string[] }[] = [
  {
    slug: "automotive",
    name: "Automotive",
    summary: "Dismantlers, workshops and detailers running stock, jobs and bookings across the floor and the office.",
    builds: ["Barcode inventory & parts tracking", "Workshop job and booking systems", "Quote and enquiry websites that rank locally"],
  },
  {
    slug: "tourism",
    name: "Tourism & hospitality",
    summary: "Operators who need international travellers to trust them and enquire before they have ever met.",
    builds: ["Tour catalogues & itinerary builders", "Booking and enquiry flows", "Multilingual, SEO-ready websites"],
  },
  {
    slug: "trades",
    name: "Trades & field services",
    summary: "Teams quoting, scheduling and invoicing from vans and job sites rather than desks.",
    builds: ["Mobile job sheets & photo capture", "Scheduling and dispatch", "Quote-to-invoice workflows with Xero"],
  },
  {
    slug: "professional",
    name: "Professional services",
    summary: "Firms where client intake, documents and follow-up eat into billable time.",
    builds: ["Client portals & CRMs", "Document and email automation with AI", "Lead capture and follow-up workflows"],
  },
  {
    slug: "retail",
    name: "Retail & e-commerce",
    summary: "Retailers joining up online stores, stock and marketing so every channel tells the same story.",
    builds: ["Online stores & product catalogues", "Stock and order integrations", "Paid social and search campaigns"],
  },
  {
    slug: "nfp",
    name: "Not-for-profit",
    summary: "Organisations doing more with small teams and accountable budgets.",
    builds: ["Donor and volunteer management", "Reporting automation for funders", "Accessible, low-maintenance websites"],
  },
];

export const engagements = [
  {
    title: "Discovery sprint",
    fit: "Best when the problem is clear but the solution is not",
    body: "Two weeks to map the problem, prototype the solution and price the build — with no commitment beyond it.",
    includes: ["Stakeholder workshops", "Clickable prototype", "Fixed-price build proposal"],
  },
  {
    title: "Fixed-scope project",
    fit: "Best for new systems, websites and automations",
    body: "A defined outcome, timeline and price, delivered in fortnightly increments you can see and test.",
    includes: ["Agreed scope & milestones", "Fortnightly demos", "Launch support & handover docs"],
  },
  {
    title: "Monthly partnership",
    fit: "Best once a system is live and growing",
    body: "A dedicated team on a retainer for continuous improvement, support and growth marketing.",
    includes: ["Prioritised monthly roadmap", "Support & maintenance", "Plain-language monthly report"],
  },
];

export const faqs = [
  {
    q: "How do you price projects?",
    a: "After a discovery call we send a written proposal with scope, milestones and a fixed price in NZD (excluding GST where applicable). If the scope changes, we agree the change in writing before any extra work starts.",
  },
  {
    q: "Who owns the code and data?",
    a: "You do. Code lives in repositories and cloud accounts you own, and we hand over documentation at the end of every engagement. There is no lock-in.",
  },
  {
    q: "Where is the team based?",
    a: "We are based in New Zealand, with a delivery team in Sri Lanka, and work with clients around the world. Your lead agrees meeting times that suit your time zone, and sharing delivery is how we keep enterprise-grade engineering affordable.",
  },
  {
    q: "Where is our data stored?",
    a: "We agree the hosting region with you up front, for example Australia or New Zealand, the United States or Europe, wherever the platform supports it. Personal information is handled in line with the NZ Privacy Act 2020.",
  },
  {
    q: "Can you work with our existing systems?",
    a: "Yes. Most projects integrate with tools you already use, such as Xero, payment providers, booking systems or Microsoft 365, rather than replacing them.",
  },
  {
    q: "What happens after launch?",
    a: "Every launch includes a support period. After that you can move to a monthly partnership, take the system in-house with our documentation, or call on us as needed.",
  },
];

// Tools we build with — not partner or reseller claims.
export const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Supabase",
  "PostgreSQL",
  "Vercel",
  "AWS",
  "n8n",
  "Claude",
  "Xero",
  "Tailwind CSS",
];

export const trustPractices = [
  {
    title: "Least-privilege access",
    body: "Staff and systems get only the access they need. Database rules enforce permissions, not just the user interface.",
  },
  {
    title: "Audit trails",
    body: "Business-critical actions are recorded with who, what and when, so you can answer questions long after the fact.",
  },
  {
    title: "Privacy by design",
    body: "We collect only what is needed and design around the information privacy principles of the NZ Privacy Act 2020.",
  },
  {
    title: "Your accounts, your keys",
    body: "Production systems run in cloud accounts you own. We are invited in, and access is removed when an engagement ends.",
  },
  {
    title: "Human approval for AI",
    body: "AI drafts and recommends; a person approves anything that reaches a customer or changes a record that matters.",
  },
  {
    title: "Tested before it ships",
    body: "Automated tests, code review and staging environments before production — and a rollback plan for every release.",
  },
];

// Open roles on /careers. Each gets its own page (/careers/<slug>) and Google
// JobPosting data. Keep pay and hours exactly as offered; remove a role (or
// set open: false) when it is filled.
export type Job = {
  slug: string;
  open: boolean;
  title: string;
  type: string;
  summary: string;
  intro: string[];
  duties: string[];
  studies: string[];
  gains: string[];
  details: { label: string; value: string }[];
  pay?: { min: number; max: number; unit: "HOUR" };
  hoursPerWeek?: string;
  employmentType: "PART_TIME" | "FULL_TIME" | "INTERN" | "CONTRACTOR";
  datePosted: string;
  validThrough: string;
};

export const jobs: Job[] = [
  {
    slug: "technical-business-development-representative",
    open: true,
    title: "Technical Business Development Representative",
    type: "Part-time · Auckland · Entry level welcome",
    summary:
      "Help connect New Zealand businesses with websites, custom software, CRM and automation that make a real difference. Ideal if you study IT, software, business informatics or marketing.",
    intro: [
      "Oreece Limited is looking for a motivated person with an interest in technology and business development to help us connect businesses with digital solutions that make a difference.",
      "We work across website development, custom software, CRM systems, AI and business automation, and digital marketing. This role lets you combine your technical interests with real-world business experience while helping a New Zealand technology company grow.",
    ],
    duties: [
      "Research businesses and identify opportunities for digital transformation",
      "Contact potential clients and introduce relevant technology solutions",
      "Understand business challenges and spot where websites, software, CRM or automation would help",
      "Support lead generation, client meetings, proposals and follow-ups",
      "Work with our founder to understand client requirements",
      "Keep prospect information and sales activity up to date in our CRM",
      "Learn how technology projects move from first conversation to delivery",
    ],
    studies: [
      "Information Technology or Computer Science",
      "Software Engineering or Web Development",
      "Business Informatics or Business Analytics",
      "Information Systems or Digital Transformation",
      "IT Project Management, Marketing or Business Development",
    ],
    gains: [
      "Practical experience in technology consulting and business development",
      "Exposure to real client requirements and digital projects",
      "Experience explaining technical solutions in business-friendly language",
      "Communication, sales, discovery and client-relationship skills",
      "Guidance from a growing technology business",
      "Room to grow into technical consulting, solutions consulting, account management or business development as the company grows",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Part-time" },
      { label: "Hours", value: "About 8–10 hours per week to start, by agreement" },
      { label: "Pay", value: "NZ$24–26 per hour depending on experience, plus clearly defined performance bonuses" },
      { label: "Experience", value: "Entry level welcome; no sales experience needed" },
    ],
    pay: { min: 24, max: 26, unit: "HOUR" },
    hoursPerWeek: "8–10",
    employmentType: "PART_TIME",
    datePosted: "2026-10-28",
    validThrough: "2026-12-31",
  },
  {
    slug: "software-engineering-intern",
    open: true,
    title: "Software Engineering Intern",
    type: "Internship · Flexible",
    summary:
      "Work on real client projects across React, TypeScript and Supabase, with code review and mentoring from our founder.",
    intro: [
      "Work on real client projects across React, TypeScript and Supabase, with code review and mentoring from our founder.",
    ],
    duties: [
      "Build features and fix bugs on live client websites and systems",
      "Write clean, tested code and take part in code review",
      "Learn how projects go from requirements to delivery",
    ],
    studies: ["Computer Science, Software Engineering, IT or a related field"],
    gains: ["Real client work for your portfolio", "Mentoring and code review", "Flexible hours around study"],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand (flexible)" },
      { label: "Position", value: "Internship" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-10-28",
    validThrough: "2026-12-31",
  },
];
