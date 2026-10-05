import { afterIvx, beforeIvx } from "@/data/site";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function Transformation() {
  return (
    <Section className="border-t border-line">
      <Eyebrow>The shift</Eyebrow>
      <SectionHeading>From implementing features to shipping a product.</SectionHeading>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="lift-card rounded-2xl border border-error/35 bg-error/10 p-6">
          <p className="kicker text-error">Before</p>
          <h3 className="type-h3 mt-2 tracking-tight">Building features in isolation</h3>
          <ul className="mt-5 space-y-3">
            {beforeIvx.map((item) => (
              <li key={item} className="type-sub flex gap-3 text-muted">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-error" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lift-card rounded-2xl border border-accent/35 bg-accent-soft p-6">
          <p className="kicker text-accent">After the cohort</p>
          <h3 className="type-h3 mt-2 tracking-tight">Shipping a complete product</h3>
          <ul className="mt-5 space-y-3">
            {afterIvx.map((item) => (
              <li key={item} className="type-sub flex gap-3 text-paper">
                <span className="mt-0.5 shrink-0 text-accent" aria-hidden>
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="measure type-sub mt-6 text-muted">
        These are skills you practice on a real build. The cohort does not promise a job,
        a salary, or a placement.
      </p>
    </Section>
  );
}
