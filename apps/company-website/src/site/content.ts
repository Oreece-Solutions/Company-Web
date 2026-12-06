// Single source of truth for public site copy. Only real work and verifiable
// claims belong here — no invented clients, metrics or testimonials.

export const company = {
  name: "Oreece",
  legalName: "Oreece Business Solutions",
  email: "hello@oreece.co.nz",
  careersEmail: "careers@oreece.co.nz",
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
  /** Skills and qualities we look for. */
  skills?: string[];
  /** Paragraph under "Who we're looking for". */
  lookingFor?: string;
  /** What to include when applying. */
  applyTip?: string;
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
    slug: "full-stack-developer-intern",
    open: true,
    title: "Full-stack Developer Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Build features end to end, from React interfaces to Supabase and PostgreSQL back ends, on live client projects.",
    intro: [
      "Oreece Limited is looking for a Full-stack Developer Intern to join our delivery team in Auckland.",
      "You’ll work across the whole stack on real client websites, portals and business systems, from the screen a customer taps to the database behind it, with code review and guidance from experienced developers.",
    ],
    duties: [
      "Build features end to end across React front ends and Supabase / PostgreSQL back ends",
      "Design simple database tables, APIs and server functions for client projects",
      "Connect apps to third-party services such as payments, email and maps",
      "Write clean, readable TypeScript and take part in code review",
      "Fix bugs and improve performance on live client systems",
      "Help write documentation so clients can run what we build",
    ],
    skills: [
      "Some experience with JavaScript or TypeScript, from study or personal projects",
      "A basic understanding of HTML, CSS and React (or a similar framework)",
      "Familiarity with SQL or a willingness to learn it",
      "Comfort using Git and GitHub",
      "Curiosity about how front end and back end fit together",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and a link to your GitHub or portfolio. Tell us about one project you’ve built and what you’d do differently next time.",
    studies: [
      "Computer Science or Software Engineering",
      "Information Technology or Web Development",
      "A bootcamp or self-taught path with projects to show",
    ],
    gains: [
      "Experience shipping real features to live client systems",
      "Code review and mentoring from our team",
      "A portfolio of launched work you can talk about in interviews",
      "Exposure to the full project cycle, from requirements to launch",
      "A reference and room to grow into a junior developer role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
  {
    slug: "front-end-developer-intern",
    open: true,
    title: "Front-end Developer Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Build responsive, accessible pages and UI for live client websites using React, TypeScript and Tailwind CSS.",
    intro: [
      "Oreece Limited is looking for a Front-end Developer Intern who cares about clean, fast and accessible interfaces.",
      "You’ll turn designs into working pages for real New Zealand businesses, improve existing sites and learn how professional front-end work is planned, reviewed and launched.",
    ],
    duties: [
      "Build responsive pages and components from designs in React, TypeScript and Tailwind CSS",
      "Make sites fast, accessible (WCAG) and easy to use on phones",
      "Improve existing client websites and fix layout bugs across browsers",
      "Work with our designers on UI details, spacing and typography",
      "Help with SEO basics such as page titles, meta data and image optimisation",
      "Take part in code review and keep components tidy and reusable",
    ],
    skills: [
      "Solid HTML and CSS, and some JavaScript or TypeScript",
      "Some experience with React or another component framework",
      "An eye for detail: alignment, spacing and consistency",
      "Basic Git and GitHub skills",
      "Interest in accessibility and performance",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and a link to your portfolio or GitHub. Point us to one page or component you’re proud of.",
    studies: [
      "Computer Science, Software Engineering or IT",
      "Web Development or Interaction Design",
      "A bootcamp or self-taught path with projects to show",
    ],
    gains: [
      "Real, launched client websites for your portfolio",
      "Code review and mentoring from our team",
      "Practical experience with a modern React and Tailwind stack",
      "An understanding of how design, SEO and development work together",
      "A reference and room to grow into a junior developer role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
  {
    slug: "back-end-developer-intern",
    open: true,
    title: "Back-end Developer Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Build APIs, database schemas and integrations that power client websites, portals and automation.",
    intro: [
      "Oreece Limited is looking for a Back-end Developer Intern who enjoys data, logic and making systems work reliably.",
      "You’ll help build the server side of client projects: databases, APIs, authentication and the integrations that connect a business’s tools together.",
    ],
    duties: [
      "Design and update PostgreSQL database tables, relationships and security rules in Supabase",
      "Build APIs and server functions in Node.js and TypeScript",
      "Integrate third-party services such as Stripe, Xero, Google and email providers",
      "Automate business workflows with tools such as n8n",
      "Write tests and logging so problems are easy to find",
      "Keep client data secure and in line with the NZ Privacy Act",
    ],
    skills: [
      "Some experience with JavaScript, TypeScript, Python or a similar language",
      "A basic understanding of SQL and relational databases",
      "Knowing what an API is and how HTTP requests work",
      "Comfort using Git and the command line",
      "A careful, security-minded approach",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and a link to your GitHub. Tell us about an API, database or script you’ve built.",
    studies: [
      "Computer Science or Software Engineering",
      "Information Technology or Information Systems",
      "Data or database-focused study",
    ],
    gains: [
      "Experience building back ends that real businesses rely on",
      "Hands-on work with Supabase, PostgreSQL and integrations",
      "Code review and mentoring from our team",
      "An understanding of security and privacy in practice",
      "A reference and room to grow into a junior developer role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
  {
    slug: "devops-engineer-intern",
    open: true,
    title: "DevOps Engineer Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Help us deploy, monitor and secure client apps with CI/CD, Vercel, Supabase and GitHub Actions.",
    intro: [
      "Oreece Limited is looking for a DevOps Engineer Intern who likes automation, reliability and keeping things running smoothly.",
      "You’ll help us improve how we build, test, deploy and look after client websites and systems, so releases are safe and problems are caught early.",
    ],
    duties: [
      "Set up and improve CI/CD pipelines with GitHub Actions",
      "Manage deployments and environments on Vercel and Supabase",
      "Look after environment variables, secrets, domains and DNS",
      "Set up monitoring, uptime checks, error alerts and backups",
      "Help keep dependencies up to date and fix security warnings",
      "Document deployment steps and runbooks for the team",
    ],
    skills: [
      "An interest in automation, cloud platforms and reliability",
      "Comfort using the command line, Git and GitHub",
      "A basic understanding of how websites are hosted (DNS, HTTPS, servers)",
      "Some scripting in Bash, JavaScript or Python",
      "A methodical, careful approach to changes",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and a link to your GitHub. Tell us about anything you’ve automated, deployed or self-hosted.",
    studies: [
      "Computer Science, Software Engineering or IT",
      "Networking, Cloud Computing or Cybersecurity",
      "Information Systems",
    ],
    gains: [
      "Hands-on experience running production websites and systems",
      "Practical CI/CD, cloud and security skills",
      "Mentoring and review from our team",
      "An understanding of how professional teams release software safely",
      "A reference and room to grow into a DevOps or cloud role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
  {
    slug: "quality-assurance-intern",
    open: true,
    title: "Quality Assurance Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Test client websites and systems before launch, write clear bug reports and help automate tests with Playwright.",
    intro: [
      "Oreece Limited is looking for a Quality Assurance (QA) Intern with a sharp eye for detail.",
      "You’ll make sure every website and system we hand over works properly for real users, on real devices, before it goes live.",
    ],
    duties: [
      "Test client websites, forms and systems before each launch",
      "Write test cases and checklists based on project requirements",
      "Report bugs clearly, with steps to reproduce, screenshots and priority",
      "Check mobile layouts, browsers, accessibility and page speed",
      "Help build automated tests with Playwright",
      "Re-test fixes and confirm issues are closed",
    ],
    skills: [
      "Strong attention to detail and a methodical approach",
      "Clear written English for bug reports",
      "Comfort using different browsers, devices and tools",
      "Basic HTML and JavaScript knowledge is an advantage",
      "Curiosity about how things break and why",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and, if you can, an example bug report or test plan you’ve written (from study or a personal project).",
    studies: [
      "Software Engineering, Computer Science or IT",
      "Information Systems",
      "Software testing courses or certifications (such as ISTQB)",
    ],
    gains: [
      "Real QA experience on live client projects",
      "Practical skills in test planning and test automation",
      "Mentoring from our team",
      "An understanding of the full software delivery cycle",
      "A reference and room to grow into a QA or developer role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
  {
    slug: "technical-business-systems-analyst-intern",
    open: true,
    title: "Technical Business Systems Analyst Intern",
    type: "Internship · Auckland · Part-time",
    summary:
      "Work with clients to understand how their business runs, then turn their needs into clear requirements for our developers.",
    intro: [
      "Oreece Limited is looking for a Technical Business Systems Analyst Intern who enjoys both people and problem-solving.",
      "You’ll be the bridge between our clients and our developers: learning how a business works, finding where software, CRM or automation would help, and writing it down clearly so the right thing gets built.",
    ],
    duties: [
      "Join client meetings and map how their business processes work today",
      "Turn client needs into clear requirements, user stories and acceptance criteria",
      "Draw simple process maps and workflow diagrams",
      "Help design CRM, automation and software workflows",
      "Support testing and check that what we build matches what was agreed",
      "Write user guides and training notes for clients",
    ],
    skills: [
      "Clear written and spoken English",
      "A logical, structured way of thinking",
      "An interest in how businesses run and how technology helps",
      "Comfort with tools such as Excel, Google Sheets, Notion or diagramming apps",
      "Some understanding of databases, CRMs or software is an advantage",
    ],
    lookingFor:
      "You don’t need commercial experience, and career changers are welcome. We value curiosity, initiative, clear communication and a willingness to learn.",
    applyTip: "Include your CV and a short cover note. Tell us about a time you explained something technical in simple words, or improved a process.",
    studies: [
      "Business Informatics or Information Systems",
      "Business Analytics or Business Administration",
      "Information Technology or Computer Science",
      "IT Project Management or Digital Transformation",
    ],
    gains: [
      "Real experience as a business or systems analyst on client projects",
      "Skills in requirements, process mapping and stakeholder communication",
      "Mentoring from our team",
      "An understanding of how software projects are scoped and delivered",
      "A reference and room to grow into a business analyst or consulting role",
    ],
    details: [
      { label: "Company", value: "Oreece Limited" },
      { label: "Location", value: "Auckland, New Zealand" },
      { label: "Position", value: "Internship" },
      { label: "Hours", value: "Part-time, agreed with you at interview" },
      { label: "Experience", value: "Students and recent graduates welcome" },
    ],
    employmentType: "INTERN",
    datePosted: "2026-12-06",
    validThrough: "2027-01-31",
  },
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
    lookingFor:
      "You don’t need to be an experienced salesperson. We value curiosity, clear communication, initiative and a willingness to learn. An understanding of websites, software, CRM platforms, AI tools or digital marketing is an advantage.",
    applyTip: "Include a short introduction: your technical interests, relevant studies or projects, and why you’d like to work with Oreece.",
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
    open: false,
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
