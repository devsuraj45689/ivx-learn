"use client";

import { useState } from "react";
import Link from "next/link";
import { comparisonRows, courses } from "@/data/courses";
import { curricula, stacks } from "@/data/curriculum";
import { ButtonLink } from "@/components/ui/Button";

const decisionRows = [
  comparisonRows.find((row) => row.label === "Purpose"),
  comparisonRows.find((row) => row.label === "Duration"),
  comparisonRows.find((row) => row.label === "Software engineering"),
  comparisonRows.find((row) => row.label === "Architecture"),
  comparisonRows.find((row) => row.label === "AI"),
  comparisonRows.find((row) => row.label === "Final output"),
].filter((row): row is (typeof comparisonRows)[number] => Boolean(row));

export function ProgramCompare() {
  const [open, setOpen] = useState<string | null>(null);
  const thirty = courses[0];
  const ninety = courses[1];

  return (
    <div>
      <div className="mt-10 hidden overflow-x-auto md:block">
        <table className="type-body w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-line text-muted">
              <th className="py-4 pr-4 font-medium"> </th>
              <th className="py-4 pr-4 font-medium text-paper">{thirty.shortName}</th>
              <th className="rounded-t-xl bg-accent-soft px-4 py-4 font-medium text-paper">
                <span className="flex flex-wrap items-center gap-2">
                  {ninety.shortName}
                  <span className="pill border-accent/40 bg-elevated text-accent">Deeper path</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <th className="py-4 pr-4 font-medium text-paper">Best for</th>
              <td className="py-4 pr-4 text-muted">{thirty.fit}</td>
              <td className="bg-accent-soft/50 px-4 py-4 text-paper">{ninety.fit}</td>
            </tr>
            <tr className="border-b border-line">
              <th className="py-4 pr-4 font-medium text-paper">Live format</th>
              <td className="py-4 pr-4 text-muted">2 sessions/week · 2 hours</td>
              <td className="bg-accent-soft/50 px-4 py-4 text-paper">2 sessions/week · 2 hours</td>
            </tr>
            {decisionRows.map((row) => (
              <tr key={row.label} className="border-b border-line">
                <th className="py-4 pr-4 font-medium text-paper">{row.label}</th>
                <td className="py-4 pr-4 text-muted">{row.saas}</td>
                <td className="bg-accent-soft/50 px-4 py-4 text-paper">{row.engineer}</td>
              </tr>
            ))}
            <tr className="border-b border-line">
              <th className="py-4 pr-4 align-top font-medium text-paper">Stack</th>
              <td className="py-4 pr-4 align-top text-muted">{stackSummary(thirty.slug)}</td>
              <td className="bg-accent-soft/50 px-4 py-4 align-top text-paper">{stackSummary(ninety.slug)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 space-y-4 md:hidden">
        <p className="pill w-fit border-accent/40 bg-accent-soft text-accent">90-day · Deeper path</p>
        <CompareCard label="Best for" saas={thirty.fit} engineer={ninety.fit} />
        <CompareCard label="Live format" saas="2 sessions/week · 2 hours" engineer="2 sessions/week · 2 hours" />
        {decisionRows.map((row) => (
          <CompareCard key={row.label} label={row.label} saas={row.saas} engineer={row.engineer} />
        ))}
        <CompareCard label="Stack" saas={stackSummary(thirty.slug)} engineer={stackSummary(ninety.slug)} />
      </div>

      <h2 className="type-h2 mt-14 tracking-tight">Curriculum outline</h2>
      <p className="type-body mt-3 max-w-2xl text-muted">
        Open a module for the topics. The full timeline, with notes and outcomes, lives on each program page.
      </p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {courses.map((course) => (
          <div key={course.slug}>
            <h3 className="type-h3">{course.shortName}</h3>
            <ul className="mt-4 space-y-3">
              {curricula[course.slug].map((block) => {
                const key = `${course.slug}-${block.title}`;
                const expanded = open === key;
                return (
                  <li key={block.title} className="rounded-xl border border-line bg-elevated">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      className="type-meta flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left text-paper"
                      onClick={() => setOpen(expanded ? null : key)}
                    >
                      {block.title}
                      <span aria-hidden className="text-muted">
                        {expanded ? "−" : "+"}
                      </span>
                    </button>
                    {expanded ? (
                      <div className="px-4 pb-4">
                        {block.note ? <p className="type-sub text-muted">{block.note}</p> : null}
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {block.items.map((item) => (
                            <li key={item} className="pill bg-ink text-paper">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <div className="mt-5">
              <ButtonLink href={`/courses/${course.slug}`}>View full {course.shortName} curriculum</ButtonLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompareCard({ label, saas, engineer }: { label: string; saas: string; engineer: string }) {
  return (
    <div className="rounded-xl border border-line bg-elevated p-5">
      <p className="type-meta">{label}</p>
      <p className="type-body mt-3 text-muted">
        <span className="text-paper">30-day:</span> {saas}
      </p>
      <p className="type-body mt-2 text-muted">
        <span className="text-paper">90-day:</span> {engineer}
      </p>
    </div>
  );
}

function stackSummary(slug: (typeof courses)[number]["slug"]) {
  return stacks[slug]
    .map((group) => {
      const lead = group.items.split(" · ").slice(0, 3).join(", ");
      return `${group.label}: ${lead}`;
    })
    .join(" · ");
}

export function ComparePrompt({ className = "" }: { className?: string }) {
  return (
    <p className={`type-sub rounded-2xl border border-accent/40 bg-accent-soft px-4 py-4 text-paper ${className}`}>
      Not sure which path fits your goals?{" "}
      <Link href="/curriculum" className="text-link">
        Compare 30-day vs 90-day programs →
      </Link>
    </p>
  );
}

export function PathSwitch({ slug }: { slug: "30-day-ai-saas" | "ai-product-engineer" }) {
  const deeper = slug === "30-day-ai-saas";
  const href = deeper ? "/courses/ai-product-engineer" : "/courses/30-day-ai-saas";
  const lead = deeper
    ? "Looking for deeper architecture, RAG, and AI agent systems instead?"
    : "Want a focused path that ships one AI SaaS?";
  const label = deeper
    ? "Explore the 90-Day AI Product Engineer program"
    : "Explore the 30-Day AI SaaS program";

  return (
    <p className="type-body mt-8 max-w-2xl text-muted">
      {lead}{" "}
      <Link href={href} className="text-link">
        {label} →
      </Link>
    </p>
  );
}
