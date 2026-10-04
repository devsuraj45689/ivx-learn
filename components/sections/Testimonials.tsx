import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function Testimonials() {
  return (
    <Section>
      <Eyebrow>Students</Eyebrow>
      <SectionHeading>Work from the first cohort will live here.</SectionHeading>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
        As builders finish and ship, we will share their products and notes from
        the program.
      </p>
    </Section>
  );
}
