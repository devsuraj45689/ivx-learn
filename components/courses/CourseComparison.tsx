import { comparisonRows } from "@/data/courses";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { SectionCta } from "@/components/sections/SectionCta";

export function CourseComparison() {
  return (
    <Section id="compare" className="border-t border-line">
      <Eyebrow>Compare</Eyebrow>
      <SectionHeading>Same loop. Different depth.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Build &amp; Ship and Build &amp; Become follow the same product loop. The longer path
        spends more time on architecture, AI engineering, quality, and iteration.
      </p>

      <div className="mt-10 hidden overflow-x-auto md:block">
        <table className="type-body w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="py-4 pr-4 font-medium"> </th>
              <th className="py-4 pr-4 font-medium text-paper">30-Day AI SaaS</th>
              <th className="rounded-t-xl bg-accent-soft px-4 py-4 font-medium text-paper">
                <span className="flex flex-wrap items-center gap-2">
                  90-Day AI Product Engineer
                  <span className="pill border-accent/40 bg-elevated text-accent">Deeper path</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.label} className="border-b border-line">
                <th className="py-4 pr-4 font-medium text-paper">{row.label}</th>
                <td className="py-4 pr-4 text-muted">{row.saas}</td>
                <td className="bg-accent-soft/50 px-4 py-4 text-paper">{row.engineer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 space-y-4 md:hidden">
        <p className="pill w-fit border-accent/40 bg-accent-soft text-accent">90-day · Deeper path</p>
        {comparisonRows.map((row) => (
          <div key={row.label} className="lift-card rounded-xl border border-line bg-elevated p-5">
            <p className="type-meta">{row.label}</p>
            <p className="type-body mt-3 text-muted">
              <span className="text-paper">30-day:</span> {row.saas}
            </p>
            <p className="type-body mt-2 text-muted">
              <span className="text-paper">90-day:</span> {row.engineer}
            </p>
          </div>
        ))}
      </div>

      <SectionCta
        source="comparison"
        heading="Ready to choose a path?"
        body="Apply if you know which program you want. If you are still deciding, talk to us and we will help you choose from your goal, depth, and time."
        whatsappMessage="Hi IVX Learn — I'm not sure which program fits. Can we talk through 30-day vs 90-day?"
      />
    </Section>
  );
}
