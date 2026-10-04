import type { Metadata } from "next";
import { ProgramCompare } from "@/components/courses/ProgramCompare";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Compare programs",
  description:
    "Compare the 30-day and 90-day IVX Learn programs: depth, stack, outcomes, and curriculum outlines.",
  alternates: { canonical: "/curriculum" },
};

export default function CurriculumPage() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="kicker text-muted">Compare</p>
          <h1 className="type-h1 mt-3 max-w-3xl tracking-tight sm:text-[3rem]">
            Same loop. Different depth.
          </h1>
          <p className="measure type-body mt-5 text-muted">
            Build &amp; Ship and Build &amp; Become follow the same product loop. Use this page to
            choose, then open one program for the full curriculum.
          </p>
          <ProgramCompare />
        </div>
      </section>
      <FinalCta />
    </>
  );
}
