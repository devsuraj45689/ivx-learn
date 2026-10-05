import { liveSession } from "@/data/site";
import { GraphicFrame } from "@/components/graphics/GraphicFrame";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

const format = [
  "2 live sessions every week",
  "2 hours per session for the first cohort",
  "Google Meet",
  "WhatsApp cohort community",
  "Assignments and resources",
  "Product feedback",
];

export function LiveLearning() {
  const total = liveSession.reduce((sum, block) => sum + block.minutes, 0);

  return (
    <Section id="live" className="border-t border-line">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Live cohort</Eyebrow>
          <SectionHeading>Live. Small. Hands-on.</SectionHeading>
          <p className="mt-4 max-w-xl text-muted">
            This isn&apos;t a recorded course library. You learn live, build between sessions,
            and stay connected with your cohort through WhatsApp.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {format.map((item) => (
              <li key={item} className="lift-card type-sub rounded-xl border border-line bg-elevated p-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <GraphicFrame
          src="/graphics/live-ai-cohort.png"
          alt="Live cohort workspace: builders sharing a product screen, AI panel, and ship workflow"
          sizes="(min-width: 1024px) 40vw, 90vw"
        />
      </div>
      <h3 className="type-h3 mt-12">A typical 2-hour session</h3>
      <p className="type-sub mt-2 max-w-2xl text-muted">
        An example of how a first-cohort session can run. The timing flexes with the work in
        the room.
      </p>
      <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {liveSession.map((block) => (
          <li key={block.label} className="lift-card rounded-2xl border border-line bg-elevated p-4">
            <p className="font-mono text-2xl font-semibold tracking-tight text-accent">{block.minutes}</p>
            <p className="type-fine mt-1 text-muted">minutes</p>
            <p className="type-meta mt-3 text-paper">{block.label}</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${(block.minutes / total) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
      <p className="type-meta mt-3 font-mono text-muted">Total: 120 minutes</p>
    </Section>
  );
}
