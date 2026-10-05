import { methodology } from "@/data/site";
import { StepIcon } from "@/components/graphics/StepIcon";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function Methodology() {
  return (
    <Section id="how-it-works">
      <Eyebrow>How it works</Eyebrow>
      <SectionHeading>Learn by building.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Every cohort follows a complete product-building loop instead of a collection of
        disconnected lectures.
      </p>
      <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
        {methodology.map((step) => (
          <li key={step.n} className="lift-card rounded-2xl border border-line bg-elevated p-4">
            <div className="flex items-center justify-between text-accent">
              <span className="lift-mark">
                <StepIcon name={step.icon} />
              </span>
              <p className="font-mono type-fine">{step.n}</p>
            </div>
            <h3 className="type-meta mt-4 tracking-tight text-paper">{step.title}</h3>
            <p className="type-fine mt-2 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
