export const site = {
  name: "IVX Learn",
  tagline: "Stop learning in isolation. Start building real products.",
  description:
    "Live product-engineering programs where developers learn to design, build and ship real software.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ivxlearn.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@ivxlearn.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  portfolio: process.env.NEXT_PUBLIC_PORTFOLIO_URL ?? "",
  telegram:
    process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/+1c-uFvhOsY04YzRl",
  telegramUsername: process.env.NEXT_PUBLIC_TELEGRAM_USERNAME ?? "",
  instructorName: process.env.NEXT_PUBLIC_INSTRUCTOR_NAME ?? "",
  instructorPhoto: process.env.NEXT_PUBLIC_INSTRUCTOR_PHOTO ?? "",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  legalName: process.env.NEXT_PUBLIC_LEGAL_NAME ?? "IVX Learn",
} as const;

export const applyCta = "Apply for Founding Cohort";
export const applyCtaLong = applyCta;
export const exploreCta = "Explore Programs";
export const talkCta = "Talk to us";

export const navItems = [
  { href: "/courses", label: "Programs" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/curriculum", label: "Compare" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export const programLinks = [
  { href: "/courses/30-day-ai-saas", label: "30-Day AI SaaS" },
  { href: "/courses/ai-product-engineer", label: "90-Day AI Product Engineer" },
  { href: "/curriculum", label: "Compare programs" },
] as const;

export const enrollmentSteps = [
  {
    title: "Apply",
    body: "Tell us about yourself and what you want to build.",
  },
  {
    title: "Talk to us",
    body: "We'll look at your goal, the depth you want, and the time you can give, then help you choose a path.",
  },
  {
    title: "Confirm your seat",
    body: "Shortlisted applicants receive batch details and first-cohort pricing in writing.",
  },
  {
    title: "Join the cohort",
    body: "Complete payment through the details provided and join the WhatsApp community.",
  },
] as const;

export const pricingNote =
  "Founding cohort pricing is shared with shortlisted applicants after we understand your goals and confirm the right program.";

export const beforeIvx = [
  "You can build features, but a product still feels like separate pieces.",
  "You use AI tools, and architecture is still hard to decide.",
  "You can implement an interface or an API, and the path from problem to launch is unclear.",
] as const;

export const afterIvx = [
  "Identify a product problem and define what to build.",
  "Write requirements and design the product.",
  "Make architecture decisions for the system you are shipping.",
  "Build the software, integrate AI, test, and deploy.",
  "Collect feedback and iterate on something real.",
] as const;

export const liveSession = [
  { minutes: 15, label: "Recap & questions" },
  { minutes: 25, label: "Concept / framework" },
  { minutes: 50, label: "Live building" },
  { minutes: 25, label: "Student work / review" },
  { minutes: 5, label: "Assignment & next steps" },
] as const;

export const methodology = [
  {
    n: "01",
    title: "Discover",
    icon: "search",
    body: "Identify a real problem and define the opportunity.",
  },
  {
    n: "02",
    title: "Design",
    icon: "flow",
    body: "Map the user experience and product flows.",
  },
  {
    n: "03",
    title: "Architect",
    icon: "layers",
    body: "Decide how the frontend, backend, data and AI fit together.",
  },
  {
    n: "04",
    title: "Build",
    icon: "code",
    body: "Develop the actual product.",
  },
  {
    n: "05",
    title: "Add AI",
    icon: "spark",
    body: "Integrate AI where it creates real product value.",
  },
  {
    n: "06",
    title: "Ship",
    icon: "rocket",
    body: "Test, deploy and put the product in front of users.",
  },
  {
    n: "07",
    title: "Iterate",
    icon: "loop",
    body: "Use feedback to improve what you built.",
  },
] as const;

export const personas = [
  {
    title: "Student Developer",
    icon: "code",
    body: "You know the basics of programming or web development, but haven't shipped a complete product yet.",
  },
  {
    title: "Frontend Developer",
    icon: "flow",
    body: "You can build interfaces and want to get stronger at designing, building and shipping complete software products.",
  },
  {
    title: "Working Developer",
    icon: "loop",
    body: "You already build software and want deeper product-engineering practice across architecture, AI and shipping.",
  },
  {
    title: "Backend Developer",
    icon: "layers",
    body: "You can build APIs and backend systems and want to understand the full journey from product idea to a shipped software product.",
  },
  {
    title: "Software Engineer",
    icon: "rocket",
    body: "You already have engineering experience and want to strengthen your ability to take products from problem discovery through architecture, development and launch.",
  },
] as const;

export const notForYou = [
  "You're completely new to programming.",
  "You only want recorded videos.",
  "You only want to learn prompting.",
  "You cannot dedicate time to building outside live sessions.",
  "You're primarily looking for a certificate rather than a portfolio project.",
] as const;

export const productLoop = [
  {
    label: "Problem discovery",
    icon: "search",
    detail: "Find a real problem worth turning into a product.",
  },
  {
    label: "PRD",
    icon: "doc",
    detail: "Write what you are building, for whom, and why.",
  },
  {
    label: "UX",
    icon: "flow",
    detail: "Map the user experience and the flows you will ship.",
  },
  {
    label: "Architecture",
    icon: "layers",
    detail: "Decide how the frontend, backend, data, and AI fit together.",
  },
  {
    label: "Development",
    icon: "code",
    detail: "Build the actual product, not isolated features.",
  },
  {
    label: "AI",
    icon: "spark",
    detail: "Integrate AI where it creates product value.",
  },
  {
    label: "Testing",
    icon: "check",
    detail: "Prove the product works before you put it in front of users.",
  },
  {
    label: "Deployment",
    icon: "rocket",
    detail: "Ship it so people can use it.",
  },
  {
    label: "Feedback",
    icon: "loop",
    detail: "Learn from use and iterate on something real.",
  },
] as const;

export const aiWorkflow = [
  "Understand",
  "Plan",
  "Ask AI",
  "Generate",
  "Review",
  "Test",
  "Refactor",
  "Ship",
] as const;

export const aiTopics = [
  "AI-assisted coding",
  "Codebase exploration",
  "Architecture discussions",
  "Debugging",
  "Test generation",
  "Refactoring",
  "Documentation",
  "Code review",
  "AI agents for development",
] as const;

export const instructor = {
  heading: "Learn from someone who builds software, not just courses.",
  name: site.instructorName,
  title: "Founder & Instructor · Product Engineering",
  bio: "Product and software engineer with hands-on experience building software across SaaS and modern web applications.",
  message:
    "IVX Learn is built around the way real products are developed: understand the problem, design the solution, make engineering decisions, build with AI, test, deploy and iterate.",
  focus: [
    "Product engineering",
    "Software engineering",
    "SaaS development",
    "System design",
    "AI-assisted development",
    "Shipping real products",
  ],
};

export const foundingCohort = [
  "Small cohort",
  "2 live sessions/week",
  "2 hours/session for the first cohort",
  "Google Meet",
  "WhatsApp community",
  "Product-building assignments",
  "Direct feedback",
] as const;
