import type { Metadata } from "next";
import Link from "next/link";
import { TrackView } from "@/components/analytics/TrackView";
import { JoinLeadForm } from "@/components/join/JoinLeadForm";
import { ButtonLink } from "@/components/ui/Button";
import { liveSession } from "@/data/site";

export const metadata: Metadata = {
  title: "Join IVX Learn",
  description:
    "Live, small-group cohorts where developers build and ship a real AI product. Send a short message on WhatsApp or Telegram to find the right program.",
  alternates: { canonical: "/join" },
};

const struggles = [
  "You have finished tutorials and courses, but never shipped something people actually use.",
  "Your side projects stall halfway, somewhere between the idea and a working app.",
  "AI writes code for you, but you can't tell whether the architecture underneath will hold.",
];

const paths = [
  {
    href: "/courses/30-day-ai-saas",
    name: "Build & Ship",
    duration: "30 days",
    title: "Build your first AI SaaS",
    body: "Take one idea from problem to a deployed AI product in four focused weeks.",
    outcome: "A live AI SaaS, its code on GitHub, and a demo you can show.",
  },
  {
    href: "/courses/ai-product-engineer",
    name: "Build & Become",
    duration: "90 days",
    title: "AI Product Engineer",
    body: "Go deeper into system design, AI engineering, and iterating on a substantial product.",
    outcome: "A production-minded AI product and a full case study of how you built it.",
  },
];

const deliverables = [
  { title: "A deployed product", body: "A real URL you can send to anyone, not a localhost screenshot." },
  { title: "Your GitHub repository", body: "Code you wrote yourself and can walk someone through." },
  { title: "PRD and design", body: "The written thinking behind what you built and why." },
  { title: "A product demo", body: "A walkthrough of the problem, the decisions, and the result." },
];

const notFor = [
  "You are completely new to programming.",
  "You only want recorded videos to watch later.",
  "You can't set aside time to build between sessions.",
  "You mainly want a certificate, not a working product.",
];

const nextSteps = [
  { title: "Send a message", body: "Use the form below. It opens WhatsApp or Telegram with your note ready." },
  { title: "Have a short chat", body: "We ask what you want to build, your experience, and the time you have each week." },
  { title: "Get a clear recommendation", body: "We suggest the 30-day or 90-day path and share batch dates and fees." },
];

export default function JoinPage() {
  return (
    <div className="px-5 py-16 sm:px-8 sm:py-24">
      <TrackView event="join_view" />
      <div className="mx-auto max-w-2xl">
        <section>
          <p className="kicker text-accent">Live cohorts for developers</p>
          <h1 className="type-h1 mt-3 tracking-tight text-balance sm:text-[3rem]">
            Stop collecting tutorials. Ship a real AI product.
          </h1>
          <p className="mt-5 text-lg leading-8 text-muted">
            Build one product end to end, from the problem to a live deploy, with live sessions
            twice a week and direct feedback on your own code. You finish with something people
            can open, not another certificate.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#join" size="lg">
              Message us to join
            </ButtonLink>
            <ButtonLink href="/courses" variant="secondary" size="lg">
              See the programs
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            2 live sessions a week · 2 hours each · Google Meet · Small groups
          </p>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">Sound familiar?</p>
          <h2 className="type-h3 mt-3 tracking-tight">Knowing how to code is not the same as shipping.</h2>
          <ul className="mt-5 grid gap-3">
            {struggles.map((item) => (
              <li
                key={item}
                className="type-sub rounded-xl border border-line bg-elevated px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-lg leading-8 text-muted">
            The missing piece is practice on the whole loop: picking the problem, designing the
            product, deciding the architecture, adding AI where it matters, testing, and
            deploying. That is exactly what you do here, on your own product.
          </p>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">How a session runs</p>
          <h2 className="type-h3 mt-3 tracking-tight">Most of the time is spent building, not listening.</h2>
          <ol className="mt-5 grid gap-2">
            {liveSession.map((part) => (
              <li
                key={part.label}
                className="flex items-center justify-between gap-4 rounded-xl border border-line bg-elevated px-4 py-3"
              >
                <span className="type-sub">{part.label}</span>
                <span className="type-meta shrink-0 text-accent">{part.minutes} min</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-6 text-muted">
            Between sessions you build. Questions go to the WhatsApp group, and your work is
            reviewed live in the next session.
          </p>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">Two paths</p>
          <h2 className="type-h3 mt-3 tracking-tight">Pick the depth that fits your goal.</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {paths.map((path) => (
              <Link
                key={path.href}
                href={path.href}
                className="lift-card flex flex-col rounded-2xl border border-line bg-elevated p-5 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="type-meta text-accent">
                  {path.name} · {path.duration}
                </span>
                <span className="mt-2 text-lg font-semibold text-paper">{path.title}</span>
                <span className="mt-2 text-sm leading-6 text-muted">{path.body}</span>
                <span className="mt-4 text-sm leading-6 text-paper">{path.outcome}</span>
                <span className="mt-4 text-sm font-semibold text-accent">See the curriculum →</span>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">
            Not sure which one? Say so in your message and we will help you choose.
          </p>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">What you leave with</p>
          <h2 className="type-h3 mt-3 tracking-tight">Proof you can build, not just a course you finished.</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {deliverables.map((item) => (
              <li key={item.title} className="rounded-xl border border-line bg-elevated px-4 py-4">
                <p className="font-semibold text-paper">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">Be honest with yourself</p>
          <h2 className="type-h3 mt-3 tracking-tight">This is not for you if…</h2>
          <ul className="mt-5 grid gap-3">
            {notFor.map((item) => (
              <li key={item} className="type-sub flex gap-3 text-paper">
                <span className="mt-0.5 shrink-0 text-muted" aria-hidden>
                  ✕
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">
            You need some programming or web experience. React, Next.js, and TypeScript are
            taught as tools while you build, so you don&apos;t need to know them first.
          </p>
        </section>

        <section className="mt-16">
          <p className="kicker text-accent">What happens next</p>
          <h2 className="type-h3 mt-3 tracking-tight">One message to start. No payment yet.</h2>
          <ol className="mt-5 grid gap-4">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span
                  className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent text-sm font-semibold text-accent"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-paper">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="join" className="mt-16 scroll-mt-24" aria-labelledby="join-heading">
          <h2 id="join-heading" className="type-h3 tracking-tight">
            Ready to build? Send us a message.
          </h2>
          <p className="mt-3 mb-5 text-muted">
            Sending a message is free and commits you to nothing. Payment only happens after you
            have chosen a program and your seat is confirmed.
          </p>
          <JoinLeadForm />
        </section>
      </div>
    </div>
  );
}
