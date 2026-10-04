export const faqs = [
  {
    q: "Who is this for?",
    a: "Developers who already have some programming or web experience and want to take a product from a problem to shipped software. Your job title does not pick the program.",
  },
  {
    q: "Is this for beginners?",
    a: "Not if you are completely new to programming. You should be comfortable writing code or building for the web. Both programs start from that baseline. The difference is how far you want to go, not whether you are a student or a working developer.",
  },
  {
    q: "What do I need to know before joining?",
    a: "Some programming or web experience. You do not need to arrive as a React, backend, or AI specialist. We confirm fit before enrollment.",
  },
  {
    q: "What is the difference between 30 and 90 days?",
    a: "Both follow the same product-engineering loop. Build & Ship (30 days) takes one product from idea to a deployed AI SaaS. Build & Become (90 days) uses the extra time for architecture, AI engineering, quality, and iteration. Choose from your goal, the depth you want, and the time you can give.",
  },
  {
    q: "Who is the 30-day program for?",
    a: "People who want to build and ship one AI SaaS. It is a focused path through the full product loop, not a beginner track.",
  },
  {
    q: "Who is the 90-day program for?",
    a: "People who want to build and become stronger at product engineering: architecture, AI engineering, testing, deployment, and iteration on a substantial product.",
  },
  {
    q: "Which program should I choose?",
    a: "Choose from your goal, how deep you want to go, how much time you can give, and the outcome you want. If you are unsure, select Not sure yet — help me choose. The conversation decides the path. Your role does not.",
  },
  {
    q: "How much time is required?",
    a: "The first cohort meets twice a week for two hours. You also need time between sessions to build. On the application, tell us whether that is closer to 3–5, 5–8, 8–12, or 12+ hours a week.",
  },
  {
    q: "Is this recorded?",
    a: "No. IVX Learn is a live cohort program. Teaching and building happen on Google Meet, with WhatsApp used for cohort communication and follow-up. Recorded libraries are not the core product.",
  },
  {
    q: "How often are classes?",
    a: "The first cohort will have two live sessions every week, with each session lasting two hours.",
  },
  {
    q: "Where are classes conducted?",
    a: "Live classes run on Google Meet. Assignments and resources are shared with the cohort. You do not need a student login.",
  },
  {
    q: "How do I communicate with the instructor?",
    a: "WhatsApp is the primary communication channel between live sessions. Live discussion and teaching happen on Google Meet.",
  },
  {
    q: "What happens if I miss a session?",
    a: "Tell us on WhatsApp before the session if you can. The cohort is small, so we can point you to the assignment and what to build next. Live sessions are the class. A recording is not a substitute, and this is not a recorded course library.",
  },
  {
    q: "Do I get recordings?",
    a: "No. Teaching happens live on Google Meet. Recordings are not part of the program.",
  },
  {
    q: "Do I need prior coding experience?",
    a: "Some programming or web experience is the baseline for both programs. Your role does not decide Build & Ship versus Build & Become.",
  },
  {
    q: "Do I need to know React?",
    a: "No. IVX Learn is not a framework course. Web and application experience helps you build, and we'll confirm the program is a fit before enrollment. The choice between 30 and 90 days is about depth, not which tools you already know.",
  },
  {
    q: "Will I build a real project?",
    a: "Yes. Build & Ship is centered on one deployed AI SaaS. Build & Become ends with a substantial AI-powered product, a case study, and a portfolio project.",
  },
  {
    q: "Will you teach AI?",
    a: "Yes — as part of building products, not as a standalone AI course. You integrate AI where it creates product value. The 90-day program goes further into AI engineering inside that product work, including how features are designed, evaluated and operated. AI is an engineering multiplier, not the whole program.",
  },
  {
    q: "Will I get a certificate?",
    a: "The focus is on what you build and can show in your portfolio. Certificates are not the primary outcome of the program.",
  },
  {
    q: "Is this a placement program?",
    a: "No. You leave with a product and the ability to show how you took it from problem to launch. IVX Learn does not place graduates and does not guarantee a job.",
  },
  {
    q: "Is a job guaranteed?",
    a: "No. There is no placement rate, salary claim, or job guarantee.",
  },
  {
    q: "How does the application work?",
    a: "Apply with your goal and the time you can give. We talk on WhatsApp, confirm the right program, and share batch details and founding-cohort pricing with shortlisted applicants. Payment happens only after your seat is confirmed in writing.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes — read the Refund Policy page before you pay. Payment happens after your seat is confirmed in writing. If we cancel the cohort, you get a full refund. After live sessions start, fees are not refundable except as written for that batch. Never pay a QR code that did not come from our WhatsApp thread.",
  },
  {
    q: "What is the price?",
    a: "First cohort pricing is shared with shortlisted applicants after we understand their goals and confirm the appropriate program.",
  },
  {
    q: "How does payment work?",
    a: "Apply, talk with us, and confirm your seat. Shortlisted applicants receive batch details and first-cohort pricing in writing. Payment happens after your seat is confirmed, using the details we send. This website does not collect card, UPI PIN, or bank credentials.",
  },
  {
    q: "When does the first cohort start?",
    a: "The first cohort is currently accepting applications. Confirmed applicants will receive the batch schedule before enrollment.",
  },
  {
    q: "How many students are in a batch?",
    a: "The cohort will be intentionally kept small so participants can receive meaningful guidance and feedback. The final cohort size will be confirmed before enrollment.",
  },
] as const;

export const faqGroups = [
  {
    id: "programs",
    label: "Programs & time",
    items: [
      faqs[0],
      faqs[3],
      faqs[4],
      faqs[5],
      faqs[6],
      faqs[7],
      faqs[16],
      faqs[17],
      faqs[18],
      faqs[24],
      faqs[25],
    ],
  },
  {
    id: "prerequisites",
    label: "Prerequisites",
    items: [faqs[1], faqs[2], faqs[14], faqs[15]],
  },
  {
    id: "cohort",
    label: "Live cohort",
    items: [faqs[8], faqs[9], faqs[10], faqs[11], faqs[12], faqs[13]],
  },
  {
    id: "pricing",
    label: "Pricing & application",
    items: [faqs[21], faqs[22], faqs[23], faqs[20], faqs[19]],
  },
] as const;
