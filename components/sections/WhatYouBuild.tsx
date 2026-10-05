import { buildPaths } from "@/data/curriculum";
import { Eyebrow, Section, SectionHeading } from "@/components/ui/Section";

export function WhatYouBuild() {
  return (
    <Section className="border-t border-line">
      <Eyebrow>What you leave with</Eyebrow>
      <SectionHeading>Leave with something you can actually show.</SectionHeading>
      <p className="mt-4 max-w-2xl text-muted">
        Same product-engineering spine. Build &amp; Ship ends in one deployed AI SaaS. Build
        &amp; Become ends in a substantial product, a case study, and a portfolio project.
      </p>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Path
          title="Build & Ship · 30 days"
          lede="One product journey from idea to a deployed AI SaaS."
          steps={buildPaths["30-day-ai-saas"]}
        />
        <Path
          title="Build & Become · 90 days"
          lede="A longer build, with more architecture, AI engineering, iteration, and a case study."
          steps={buildPaths["ai-product-engineer"]}
        />
      </div>
    </Section>
  );
}

function Path({
  title,
  lede,
  steps,
}: {
  title: string;
  lede: string;
  steps: readonly string[];
}) {
  return (
    <div className="lift-card rounded-2xl border border-line bg-elevated p-6">
      <h3 className="type-h3">{title}</h3>
      <p className="type-sub mt-2 text-muted">{lede}</p>
      <ol className="mt-5 space-y-2">
        {steps.map((step, i) => (
          <li key={step} className="type-sub flex items-baseline gap-3">
            <span className="w-8 shrink-0 font-mono text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-paper">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
