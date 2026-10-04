export type CourseSlug = "30-day-ai-saas" | "ai-product-engineer";

export type Course = {
  slug: CourseSlug;
  shortName: string;
  title: string;
  duration: string;
  durationDays: number;
  eyebrow: string;
  positioning: string;
  level: string;
  summary: string;
  description: string;
  outcome: string;
  format: string;
  journey: string;
  artifacts: string[];
  mainGoal: string;
  highlights: string[];
  included: string[];
  price: string;
  batch: {
    start: string;
    schedule: string;
    weeklyCommitment: string;
    size: string;
    status: string;
  };
  cta: string;
  fit: string;
  fitNote?: string;
  whatsappMessage: string;
  seoTitle: string;
  seoDescription: string;
};

const sharedPrice = "First cohort pricing will be shared with shortlisted applicants.";
const sharedFormat = "2 live sessions/week · 2 hours/session · Google Meet + WhatsApp";

export const courses: Course[] = [
  {
    slug: "30-day-ai-saas",
    shortName: "30-Day AI SaaS",
    title: "Build Your First AI SaaS",
    duration: "30 days",
    durationDays: 30,
    eyebrow: "30 days · Founding cohort",
    positioning: "Build & Ship",
    level: "For people who want to go from an idea to a working AI SaaS product.",
    summary:
      "Build and deploy one complete AI-powered product through a focused product-building journey.",
    description:
      "Build and deploy one complete AI-powered product through a focused product-building journey.",
    outcome: "One complete deployed AI SaaS product.",
    format: sharedFormat,
    journey: "Discover → Design → Architect → Build → AI → Test → Deploy → Demo",
    artifacts: [
      "Product idea",
      "PRD",
      "UI/UX",
      "GitHub repository",
      "AI integration",
      "Deployed application",
      "Product demo",
    ],
    mainGoal: "Ship one complete AI SaaS",
    highlights: [
      "Product discovery",
      "PRD",
      "UX",
      "Architecture fundamentals",
      "Software development",
      "AI integration",
      "Testing",
      "Deployment",
      "Product demo",
      "Shipping",
    ],
    included: [
      "Live sessions",
      "WhatsApp community",
      "Assignments",
      "Product building",
      "AI integration",
      "Deployment guidance",
    ],
    price: sharedPrice,
    batch: {
      start: "Applications are open. Dates are confirmed with shortlisted applicants.",
      schedule: "2 live sessions/week · 2 hours/session · Google Meet",
      weeklyCommitment: "Plan for build time between the two live sessions",
      size: "Intentionally small. Final cohort size is confirmed before enrollment.",
      status: "Applications open",
    },
    cta: "See the curriculum",
    fit: "Build and ship one AI SaaS.",
    whatsappMessage:
      "Hi IVX Learn — I'm interested in the 30-Day Build Your First AI SaaS program. I'd like to know about the next batch, fit, and enrollment steps.",
    seoTitle: "Build Your First AI SaaS in 30 Days | IVX Learn",
    seoDescription:
      "Build & Ship: a 30-day live cohort. Take one product through the product-engineering loop and deploy an AI SaaS.",
  },
  {
    slug: "ai-product-engineer",
    shortName: "90-Day AI Product Engineer",
    title: "AI Product Engineer",
    duration: "90 days",
    durationDays: 90,
    eyebrow: "90 days · Founding cohort",
    positioning: "Build & Become",
    level:
      "For people who want deeper product-engineering experience, architecture, AI engineering, and iteration.",
    summary:
      "Develop deeper product-engineering capability by building, shipping, and iterating on a substantial AI-powered product.",
    description:
      "Develop deeper product-engineering capability by building, shipping, and iterating on a substantial AI-powered product.",
    outcome:
      "A substantial AI-powered software product, deeper engineering experience, and a complete product case study.",
    format: sharedFormat,
    journey: "Discover → Design → Architect → Engineer → AI → Test → Deploy → Iterate → Ship",
    artifacts: [
      "Product discovery",
      "PRD",
      "System design",
      "Architecture",
      "Production-oriented code",
      "AI architecture",
      "AI-powered features",
      "Deployment",
      "Analytics",
      "Product case study",
      "Portfolio project",
    ],
    mainGoal: "Develop deeper product-engineering skills",
    highlights: [
      "Product engineering",
      "Software architecture",
      "AI engineering",
      "System design",
      "Product development",
      "Testing and quality",
      "Deployment",
      "Product iteration",
    ],
    included: [
      "Live sessions",
      "Engineering curriculum",
      "AI engineering",
      "System design",
      "Product project",
      "Product feedback",
      "WhatsApp community",
    ],
    price: sharedPrice,
    batch: {
      start: "Applications are open. Dates are confirmed with shortlisted applicants.",
      schedule: "2 live sessions/week · 2 hours/session · Google Meet",
      weeklyCommitment: "Plan for engineering and product work between the two live sessions",
      size: "Intentionally small. Final cohort size is confirmed before enrollment.",
      status: "Applications open",
    },
    cta: "See the curriculum",
    fit: "Build, ship, and go deeper.",
    whatsappMessage:
      "Hi IVX Learn — I'm interested in the 90-Day AI Product Engineer program. I'd like to know about the next batch, fit, and enrollment steps.",
    seoTitle: "AI Product Engineer Program | IVX Learn",
    seoDescription:
      "Build & Become: a 90-day live cohort for deeper product engineering, architecture, AI engineering, and iteration.",
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}

export const comparisonRows = [
  { label: "Duration", saas: "30 days", engineer: "90 days" },
  { label: "Positioning", saas: "Build & Ship", engineer: "Build & Become" },
  {
    label: "Purpose",
    saas: "Go from idea to a working AI SaaS",
    engineer: "Deeper product-engineering practice",
  },
  { label: "Product loop", saas: "Complete", engineer: "Complete, with deeper iteration" },
  { label: "Product discovery", saas: "Yes", engineer: "Yes" },
  { label: "Product design", saas: "Yes", engineer: "Yes" },
  { label: "Software engineering", saas: "Core", engineer: "Deeper" },
  {
    label: "Architecture",
    saas: "Fundamentals needed to ship",
    engineer: "Deeper architecture and system design",
  },
  { label: "AI", saas: "Product AI integration", engineer: "AI engineering" },
  { label: "Testing", saas: "Core", engineer: "Deeper quality practices" },
  { label: "Deployment", saas: "Yes", engineer: "Yes" },
  { label: "Monitoring", saas: "Where it applies to the product", engineer: "Yes" },
  { label: "Iteration", saas: "Introduction", engineer: "Major part of the program" },
  {
    label: "Final output",
    saas: "Deployed AI SaaS",
    engineer: "Substantial AI product and case study",
  },
] as const;
