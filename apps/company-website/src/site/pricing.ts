// Website plans and the Black Friday offer. Prices are NZD, excluding GST.
// The sale switches itself off at `sale.endsAt` — no code change needed afterwards.

export const sale = {
  name: "Black Friday",
  // Cyber Monday, end of day, New Zealand daylight time.
  endsAt: new Date("2026-11-30T23:59:59+13:00"),
  headline: "Black Friday: 50% off setup on website plans",
  terms: "50% off the one-time setup fee on Basic and Standard plans for sign-ups confirmed by 11:59pm NZDT, Monday 30 November 2026. Monthly or annual billing as chosen.",
};

export const saleLive = (now = new Date()) => now < sale.endsAt;

// Setup price multiplier during the sale (0.5 = 50% off).
export const SETUP_DISCOUNT = 0.5;

export type Plan = {
  id: "basic" | "standard" | "custom";
  name: string;
  tag: string;
  monthly: number | null; // null = quoted
  fromPrice?: number; // "From $X / month" for custom
  setup: number | null;
  blurb: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    tag: "Small businesses",
    monthly: 59,
    setup: 149,
    blurb: "A simple, professional online presence.",
    features: [
      "One-page responsive website",
      "About, services and contact sections",
      "Contact / enquiry form",
      "Mobile-friendly design",
      "Basic SEO setup",
      "Hosting and SSL",
      "Technical maintenance",
    ],
    cta: "Start with Basic",
  },
  {
    id: "standard",
    name: "Standard",
    tag: "Most popular",
    monthly: 99,
    setup: 249,
    popular: true,
    blurb: "Everything a growing small business needs.",
    features: [
      "Up to 5 website pages",
      "Customised professional design",
      "Individual service pages",
      "Contact and quote request forms",
      "Google Maps integration",
      "Basic on-page SEO",
      "Google Analytics integration",
      "Hosting, SSL and backups",
      "Basic monthly content updates",
    ],
    cta: "Choose Standard",
  },
  {
    id: "custom",
    name: "Custom",
    tag: "Bigger ambitions",
    monthly: null,
    fromPrice: 199,
    setup: null,
    blurb: "A website built around how your business actually works.",
    features: [
      "Everything in Standard",
      "Unlimited pages",
      "Online booking or e-commerce",
      "Custom features and integrations (CRM, payments, inventory)",
      "Advanced SEO with a monthly report",
      "Priority support",
      "Daily backups",
      "More monthly content update time",
    ],
    cta: "Get a quote",
  },
];

// Annual billing: pay for 10 months, get 12.
export const ANNUAL_MONTHS = 10;

export const pricingFaqs = [
  {
    q: "Are prices in NZD and do they include GST?",
    a: "All prices are in New Zealand dollars and exclude GST where applicable.",
  },
  {
    q: "What does the one-time setup fee cover?",
    a: "Design, building your site, loading your content, connecting your domain and going live.",
  },
  {
    q: "Can I move to a bigger plan later?",
    a: "Yes. Start on Basic and move up to Standard or Custom when you need more pages or features — we carry your site across.",
  },
  {
    q: "What is the difference between monthly and annual billing?",
    a: "Same plan, same features. Annual billing is paid up front for the year and costs the same as 10 months — two months free.",
  },
];

// Social media management packages. Standard monthly prices, NZD excluding GST.
export type SocialPlan = {
  id: "starter" | "growth" | "pro";
  name: string;
  monthly: number;
  blurb: string;
  features: string[];
  popular?: boolean;
};

export const socialPlans: SocialPlan[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 199,
    blurb: "A steady, professional presence on two platforms.",
    features: [
      "8 posts a month",
      "6 graphics or carousels + 2 short videos",
      "Facebook and TikTok",
      "Captions, content calendar and scheduling",
      "Monthly performance summary",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 349,
    popular: true,
    blurb: "More content, more platforms and someone answering your customers.",
    features: [
      "12 posts a month",
      "8 graphics or carousels + 4 short videos",
      "Facebook, Instagram and TikTok",
      "2 Google Business Profile posts a month",
      "Replies to comments and messages on weekdays",
      "Monthly report + 20-minute call",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 599,
    blurb: "Full social presence plus a managed ad campaign.",
    features: [
      "16 posts a month",
      "10 graphics or carousels + 6 short videos",
      "Facebook, Instagram, TikTok and LinkedIn",
      "4 Google Business Profile posts a month",
      "Replies to comments and messages on weekdays",
      "1 managed Facebook/Instagram ad campaign a month",
      "Monthly report + 30-minute call",
    ],
  },
];

// Comparison table rows: [label, starter, growth, pro]. "✓" = included, "–" = not included.
export const socialCompare: [string, string, string, string][] = [
  ["Posts per month", "8", "12", "16"],
  ["Branded graphics or carousels", "6", "8", "10"],
  ["Short videos, up to 30 seconds", "2", "4", "6"],
  ["Platforms", "Facebook, TikTok", "+ Instagram", "+ Instagram, LinkedIn"],
  ["Captions and hashtag research", "✓", "✓", "✓"],
  ["Monthly content calendar", "✓", "✓", "✓"],
  ["Scheduling and publishing", "✓", "✓", "✓"],
  ["Google Business Profile posts", "–", "2 a month", "4 a month"],
  ["Replies to comments and messages", "–", "Weekdays", "Weekdays"],
  ["Managed ad campaign", "–", "–", "1 a month"],
  ["Monthly reporting", "Summary", "Report + 20-min call", "Report + 30-min call"],
];

export const socialTerms = [
  "No setup fee.",
  "3-month minimum, then month to month with 30 days' notice.",
  "Videos are edited from your footage or stock clips. On-site filming is quoted separately.",
  "Ad spend is paid separately. Follower and sales numbers are not guaranteed.",
  "Your accounts and content stay yours.",
];
