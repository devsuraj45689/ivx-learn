import Link from "next/link";
import { courses } from "@/data/courses";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export function CurriculumOverview() {
  return (
    <Section id="curriculum">
      <Eyebrow>Curriculum</Eyebrow>
      <SectionHeading>Read one path, or compare both.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Each program has its own curriculum. Open a program to read the timeline, or compare the two
        paths when you are choosing.
      </p>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <article key={course.slug} className="lift-card rounded-2xl border border-line bg-elevated p-6">
            <p className="kicker text-accent">
              {course.duration}
              {course.positioning ? ` · ${course.positioning}` : ""}
            </p>
            <h3 className="type-h3 mt-3 tracking-tight">{course.shortName}</h3>
            <p className="type-body mt-3 text-muted">{course.outcome}</p>
            <div className="mt-6">
              <ButtonLink href={`/courses/${course.slug}`} variant="secondary">
                View full curriculum
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
      <p className="type-body mt-8">
        <Link href="/curriculum" className="text-link">
          Compare 30-day vs 90-day programs →
        </Link>
      </p>
    </Section>
  );
}
