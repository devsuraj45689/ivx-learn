import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { FinalCta } from "@/components/sections/FinalCta";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Build & Ship in 30 days, or Build & Become in 90 days. Same product-engineering loop, different depth.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="kicker text-muted">Programs</p>
          <h1 className="type-h1 mt-3 max-w-3xl tracking-tight sm:text-[3rem]">
            Choose how far you want to go.
          </h1>
          <p className="measure type-body mt-5 text-muted">
            Build &amp; Ship takes one AI SaaS from idea to deployment. Build &amp; Become uses
            more time for architecture, AI engineering, practice, and iteration.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/courses/30-day-ai-saas">Explore 30-day</ButtonLink>
            <ButtonLink href="/courses/ai-product-engineer" variant="secondary">
              Explore 90-day
            </ButtonLink>
            <ButtonLink href="/curriculum" variant="secondary">
              Compare both
            </ButtonLink>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
