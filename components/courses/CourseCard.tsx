"use client";

import Link from "next/link";
import type { Course } from "@/data/courses";
import { ButtonLink } from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="lift-card flex h-full flex-col rounded-2xl border border-line bg-elevated p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <p className="kicker text-accent">
          {course.duration}
          {course.positioning ? ` · ${course.positioning}` : ""}
        </p>
        {course.slug === "ai-product-engineer" ? (
          <span className="pill border-accent/40 bg-accent-soft text-accent">Deeper path</span>
        ) : null}
      </div>
      <h3 className="type-h3 mt-3 tracking-tight sm:text-2xl">
        <Link href={`/courses/${course.slug}`} onClick={() => track("course_view", { slug: course.slug })}>
          {course.shortName}
        </Link>
      </h3>
      <p className="type-body mt-3 text-paper">{course.summary}</p>
      <p className="type-sub mt-6 text-paper">{course.journey}</p>
      <p className="mt-6 kicker text-muted">You practice</p>
      <ul className="type-sub mt-3 grid gap-2 text-paper sm:grid-cols-2">
        {course.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-accent" aria-hidden>
              →
            </span>
            {item}
          </li>
        ))}
      </ul>
      <p className="type-sub mt-6 text-muted">
        <span className="text-paper">You leave with: </span>
        {course.outcome}
      </p>
      <div className="mt-auto pt-8">
        <ButtonLink
          href={`/courses/${course.slug}`}
          onClick={() => track("course_cta_click", { slug: course.slug })}
        >
          {course.cta}
        </ButtonLink>
      </div>
    </article>
  );
}
