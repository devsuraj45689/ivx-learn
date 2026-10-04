import { enrollmentSteps } from "@/data/site";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function Enrollment() {
  return (
    <Section id="enroll" className="border-t border-line">
      <Eyebrow>Enrollment</Eyebrow>
      <SectionHeading>How enrollment works</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Applying is free. Payment happens only after your seat is confirmed in writing.
      </p>
      <ol className="mt-10 grid lg:grid-cols-4 lg:gap-6">
        {enrollmentSteps.map((step, i) => (
          <li
            key={step.title}
            className="relative border-l border-line pl-6 pb-8 last:pb-0 lg:border-l-0 lg:pb-0 lg:pl-0"
          >
            <span
              className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent lg:hidden"
              aria-hidden
            />
            {i < enrollmentSteps.length - 1 ? (
              <span
                className="absolute top-5 left-12 hidden h-0.5 bg-accent/35 lg:block"
                style={{ width: "calc(100% - 1.5rem)" }}
                aria-hidden
              />
            ) : null}
            <p className="relative inline-flex min-h-10 min-w-10 items-center justify-center rounded-full bg-accent font-mono text-sm font-semibold text-on-accent">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="type-h3 mt-4">{step.title}</h3>
            <p className="type-sub mt-2 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
