"use client";

import { courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function CourseSection() {
  return (
    <Section id="courses">
      <Eyebrow>Programs</Eyebrow>
      <SectionHeading>Choose how far you want to go.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Build &amp; Ship takes one product from idea to a deployed AI SaaS. Build &amp; Become
        uses more time for architecture, AI engineering, practice, and iteration. If you are
        unsure, we will help you choose from your goal, depth, and time.
      </p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>
    </Section>
  );
}
