import type { Metadata } from "next";
import { ApplyForm } from "@/components/apply/ApplyForm";
import { TrackView } from "@/components/analytics/TrackView";
import { getCourse } from "@/data/courses";

export const metadata: Metadata = {
  title: "Apply",
  description:
    "Apply for the IVX Learn founding cohort. First cohort pricing is shared with shortlisted applicants.",
  alternates: { canonical: "/apply" },
};

export default async function ApplyPage({ searchParams }: PageProps<"/apply">) {
  const params = await searchParams;
  const requested = typeof params.course === "string" ? params.course : undefined;
  const course = requested ? getCourse(requested) : undefined;

  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <TrackView event="enrollment_intent" slug={course?.slug} />
      <div className="mx-auto max-w-3xl">
        <p className="kicker text-muted">Founding cohort</p>
        <h1 className="type-h1 mt-3 max-w-2xl tracking-tight sm:text-[3rem]">Apply to build with us.</h1>
        <p className="measure type-body mt-4 text-muted">
          Tell us who you are and what you want to build. Choose Build &amp; Ship, Build &amp;
          Become, or Not sure yet — help me choose. We decide the path from your goal, the
          depth you want, and the time you can give.
        </p>
        <p className="measure mt-4 text-paper">
          Applying is free and does not guarantee a seat. Founding cohort pricing is shared
          with shortlisted applicants after we confirm the right program.
        </p>
        <div className="mt-10">
          <ApplyForm defaultCourse={course?.slug} />
        </div>
      </div>
    </section>
  );
}
