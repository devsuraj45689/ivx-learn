import type { Metadata } from "next";
import { FoundingCohort } from "@/components/sections/FoundingCohort";
import { Instructor } from "@/components/sections/Instructor";
import { ProductLoopDiagram } from "@/components/graphics/ProductLoopDiagram";

export const metadata: Metadata = {
  title: "About",
  description:
    "IVX Learn is a live product-engineering program where developers learn by building and shipping software.",
  alternates: { canonical: "/about" },
};

const aboutJourney = [
  "Problem",
  "Product discovery",
  "PRD",
  "UX",
  "Architecture",
  "Development",
  "AI",
  "Testing",
  "Deployment",
  "Real users",
  "Feedback",
  "Iteration",
  "Shipping",
];

export default function AboutPage() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="pill kicker w-fit border-accent/40 bg-accent-soft text-accent">About</p>
            <h1 className="type-h1 mt-5 max-w-3xl tracking-tight sm:text-[3rem]">
              A different way to learn product engineering.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              IVX Learn is a live product-engineering experience built around shipping real
              software. Developers don&apos;t need another pile of disconnected tutorials. They
              need to take a problem from idea to a working product.
            </p>
            <p className="mt-4 max-w-2xl text-paper">
              That&apos;s why IVX Learn teaches product engineering in live cohorts. You build and
              ship real software. Modern web and AI technologies are the tools inside that work.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {aboutJourney.map((step) => (
                <li key={step} className="pill border-accent/25 bg-elevated text-paper">
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <ProductLoopDiagram compact />
        </div>
      </section>
      <Instructor />
      <FoundingCohort highlighted />
    </>
  );
}
