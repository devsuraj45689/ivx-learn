import { notForYou, personas } from "@/data/site";
import { StepIcon } from "@/components/graphics/StepIcon";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function WhoItsFor() {
  return (
    <Section id="who">
      <Eyebrow>Who it&apos;s for</Eyebrow>
      <SectionHeading>Which description sounds like you?</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        These are starting points, not separate courses. The product-engineering journey is the
        same. You choose the program by how deeply you want to go.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {personas.map((persona, index) => (
          <li
            key={persona.title}
            className={`lift-card rounded-2xl border border-line bg-elevated p-6 ${
              index === 3 ? "lg:[grid-column:2/span_2]" : "lg:col-span-2"
            }`}
          >
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-line text-accent">
              <StepIcon name={persona.icon} />
            </span>
            <h3 className="type-h3 mt-4 tracking-tight">{persona.title}</h3>
            <p className="type-sub mt-3 text-muted">{persona.body}</p>
          </li>
        ))}
      </ul>
      <div className="lift-card mt-8 rounded-2xl border border-warning/40 bg-warning/10 p-6">
        <h3 className="type-h3 tracking-tight">This may not be for you if:</h3>
        <ul className="type-sub mt-4 grid gap-2 text-paper sm:grid-cols-2">
          {notForYou.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-warning" aria-hidden>
                !
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
