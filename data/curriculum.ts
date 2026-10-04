import type { CourseSlug } from "./courses";

export type CurriculumBlock = {
  title: string;
  note?: string;
  items: string[];
};

export type StackGroup = {
  label: string;
  items: string;
};

export const curricula: Record<CourseSlug, CurriculumBlock[]> = {
  "30-day-ai-saas": [
    {
      title: "Week 1 — Discover and design",
      note: "Define the product before choosing how to build it.",
      items: [
        "Problem identification",
        "Product discovery",
        "User research",
        "Competitor analysis",
        "MVP definition",
        "PRD",
        "UX",
        "User flows",
        "UI design",
        "Architecture fundamentals",
      ],
    },
    {
      title: "Week 2 — Build",
      note: "Build the core software product using a modern application stack. These are tools, not separate courses.",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "State management",
        "APIs",
        "Backend",
        "Database",
        "Authentication",
      ],
    },
    {
      title: "Week 3 — Add AI",
      note: "Integrate AI into a real software product.",
      items: [
        "LLM fundamentals",
        "AI APIs",
        "Prompt engineering",
        "Structured outputs",
        "Context engineering",
        "AI product patterns",
        "AI reliability",
      ],
    },
    {
      title: "Week 4 — Test, deploy and launch",
      note: "Take one product from idea to deployed software.",
      items: [
        "Testing",
        "Performance",
        "Security",
        "Deployment",
        "Analytics",
        "Monetization",
        "Launch",
        "Feedback",
        "Iteration",
      ],
    },
  ],
  "ai-product-engineer": [
    {
      title: "Month 1 — Product discovery",
      note: "Start from a real problem, not a technology.",
      items: [
        "Problem identification",
        "User research",
        "Competitor analysis",
        "MVP definition",
        "PRD",
        "Product thinking",
      ],
    },
    {
      title: "Month 1 — Product design",
      note: "Decide how the product should work before implementation.",
      items: ["User flows", "UX", "UI", "Product requirements"],
    },
    {
      title: "Month 1 — Software architecture",
      note: "Decide how the product is structured so it can ship and evolve.",
      items: [
        "Software architecture",
        "API architecture",
        "Backend",
        "Databases",
        "Authentication",
        "System design",
      ],
    },
    {
      title: "Month 1 — Software engineering",
      note: "Build maintainable software systems. The stack below is how you implement the product.",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "State management",
        "APIs",
        "Backend",
        "Database",
      ],
    },
    {
      title: "Month 2 — AI engineering",
      note: "Build reliable AI capabilities inside real software products.",
      items: [
        "LLM fundamentals",
        "Prompt architecture",
        "Structured outputs",
        "Context engineering",
        "Embeddings",
        "Vector databases",
        "RAG",
        "Tool calling",
        "AI workflows",
        "Agents",
        "AI reliability",
        "AI evaluation",
        "Cost optimization",
      ],
    },
    {
      title: "Month 3 — Product development",
      note: "Turn architecture and requirements into a complete product.",
      items: ["Product development", "Architecture", "System design"],
    },
    {
      title: "Month 3 — AI-assisted engineering",
      note: "Use AI to engineer, not to skip engineering.",
      items: [
        "AI-assisted engineering",
        "Codebase exploration",
        "Planning",
        "Debugging",
        "Refactoring",
        "Documentation",
        "Code review",
      ],
    },
    {
      title: "Month 3 — Quality",
      note: "Treat testing, performance and security as part of the product.",
      items: ["Testing", "Performance", "Security"],
    },
    {
      title: "Month 3 — Delivery",
      note: "Ship the product and see how it behaves.",
      items: ["Deployment", "Monitoring", "Analytics"],
    },
    {
      title: "Month 3 — Product iteration",
      note: "Shipping is not the end of engineering. It is where the feedback loop begins.",
      items: ["User feedback", "Monetization", "Iteration"],
    },
  ],
};

export const stacks: Record<CourseSlug, StackGroup[]> = {
  "30-day-ai-saas": [
    { label: "Application development", items: "React · Next.js · TypeScript · State management" },
    { label: "Backend", items: "APIs · Backend · Authentication" },
    { label: "Data", items: "Database" },
    {
      label: "AI",
      items: "AI APIs · Prompt engineering · Structured outputs · Context engineering",
    },
    { label: "Engineering", items: "Testing · Performance · Security" },
    { label: "Delivery", items: "Deployment · Analytics" },
  ],
  "ai-product-engineer": [
    { label: "Application development", items: "React · Next.js · TypeScript · State management" },
    { label: "Backend", items: "APIs · API architecture · Backend · Authentication" },
    { label: "Data", items: "Databases" },
    {
      label: "AI",
      items:
        "LLM fundamentals · Prompt architecture · Structured outputs · Context engineering · Embeddings · Vector databases · RAG · Tool calling · AI workflows · Agents",
    },
    { label: "Engineering", items: "Testing · Performance · Security" },
    { label: "Delivery", items: "Deployment · Monitoring · Analytics" },
  ],
};

export const learningSkills = [
  {
    title: "Product thinking",
    body: "Understand a problem, define an MVP, and write a PRD.",
  },
  {
    title: "Product design",
    body: "Map user flows and make UX decisions before you build.",
  },
  {
    title: "Software engineering",
    body: "Build the frontend, backend and data layer of a real product. React, Next.js and TypeScript are part of that work.",
  },
  {
    title: "Architecture",
    body: "Decide how the system fits together so the product can ship and evolve.",
  },
  {
    title: "AI engineering",
    body: "Integrate AI where it creates product value. The 90-day program spends more time on AI engineering inside the product.",
  },
  {
    title: "Testing and quality",
    body: "Test the software and treat reliability as part of the product.",
  },
  {
    title: "Deployment and operations",
    body: "Deploy the product and see how it behaves once people use it.",
  },
  {
    title: "Product iteration",
    body: "Use feedback to improve what you shipped.",
  },
] as const;

export const buildPaths: Record<CourseSlug, string[]> = {
  "30-day-ai-saas": [
    "Product idea",
    "PRD",
    "UI/UX",
    "GitHub repository",
    "AI integration",
    "Deployed application",
    "Product demo",
  ],
  "ai-product-engineer": [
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
};

export const outcomes30 = [
  "Identify a product problem",
  "Define an MVP",
  "Write a PRD",
  "Design the product",
  "Architect the essential system",
  "Build the software",
  "Integrate AI",
  "Test",
  "Deploy",
  "Demonstrate the product",
];

export const outcomes90Intro =
  "The same product loop, with more time and depth in:";

export const outcomes90 = [
  "Software architecture",
  "System design",
  "Backend engineering",
  "Databases",
  "AI engineering",
  "RAG",
  "AI workflows",
  "Agents",
  "Evaluation",
  "Cost optimization",
  "Testing",
  "Performance",
  "Security",
  "Monitoring",
  "Analytics",
  "Product iteration",
  "AI-assisted engineering",
];

export const outcomeGroups30 = [
  {
    title: "Product",
    items: ["Identify a product problem", "Define an MVP", "Write a PRD", "Design the product"],
  },
  {
    title: "Engineering",
    items: ["Architect the essential system", "Build the software", "Integrate AI"],
  },
  {
    title: "Ship",
    items: ["Test", "Deploy", "Demonstrate the product"],
  },
] as const;

export const outcomeGroups90 = [
  {
    title: "Product",
    items: outcomeGroups30[0].items,
  },
  {
    title: "Systems",
    items: ["Software architecture", "System design", "Backend engineering", "Databases"],
  },
  {
    title: "AI engineering",
    items: ["AI engineering", "RAG", "AI workflows", "Agents", "Evaluation", "Cost optimization", "AI-assisted engineering"],
  },
  {
    title: "Quality and shipping",
    items: ["Testing", "Performance", "Security", "Monitoring", "Analytics", "Product iteration"],
  },
] as const;

export const deliverableCards30 = [
  { title: "PRD", body: "A written product definition for the SaaS you ship." },
  { title: "UI / UX", body: "User flows and interface for the product." },
  { title: "GitHub repository", body: "The application code for the product." },
  { title: "AI integration", body: "AI inside the product, not a standalone demo." },
  { title: "Deployed application", body: "A live AI SaaS people can open." },
  { title: "Product demo", body: "A walkthrough of what you built and why." },
] as const;

export const deliverableCards90 = [
  { title: "PRD", body: "A written product definition for the project." },
  { title: "System design", body: "How the frontend, backend, data, and AI fit together." },
  { title: "Architecture", body: "The structure of the system you are shipping." },
  { title: "Application codebase", body: "The software you build and iterate on." },
  { title: "AI-powered product", body: "AI features designed, built, and evaluated in the product." },
  { title: "Deployment", body: "A running product with monitoring and analytics where they apply." },
  { title: "Product case study", body: "How the product was defined, built, shipped, and improved." },
  { title: "Portfolio project", body: "Work you can show: the product plus the case study." },
] as const;
