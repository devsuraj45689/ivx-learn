"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { StepIcon } from "@/components/graphics/StepIcon";
import { curricula, type CurriculumBlock } from "@/data/curriculum";
import type { CourseSlug } from "@/data/courses";
import { track } from "@/lib/analytics";

type Group = {
  kind: "Week" | "Month";
  number: string;
  label: string;
  span: string;
  blocks: { title: string; note?: string; items: string[] }[];
};

function groupBlocks(blocks: CurriculumBlock[]): Group[] {
  const groups: Group[] = [];
  for (const block of blocks) {
    const match = block.title.match(/^(Week|Month) (\d+)\s*[—-]\s*(.+)$/);
    const kind = (match?.[1] as "Week" | "Month") ?? "Month";
    const number = (match?.[2] ?? "1").padStart(2, "0");
    const label = match ? `${kind} ${number}` : "Curriculum";
    const span = kind === "Month" ? "30 days" : "7 days";
    const title = match ? match[3] : block.title;
    const last = groups[groups.length - 1];
    if (!last || last.label !== label) {
      groups.push({ kind, number, label, span, blocks: [{ title, note: block.note, items: block.items }] });
    } else {
      last.blocks.push({ title, note: block.note, items: block.items });
    }
  }
  return groups;
}

function topicIcon(title: string) {
  const value = title.toLowerCase();
  if (value.includes("discover") || value.includes("research") || value.includes("problem")) return "search";
  if (value.includes("design") || value.includes("ux") || value.includes("ui")) return "flow";
  if (value.includes("architect") || value.includes("system")) return "layers";
  if (value.includes("ai")) return "spark";
  if (value.includes("deploy") || value.includes("delivery") || value.includes("launch") || value.includes("ship")) {
    return "rocket";
  }
  if (value.includes("iterat") || value.includes("quality") || value.includes("test")) return "loop";
  return "code";
}

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted ${
        open ? "bg-accent-soft text-accent" : "group-hover:bg-paper/8 group-hover:text-paper"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </span>
  );
}

export function CourseCurriculum({
  slug,
  outcome,
}: {
  slug: CourseSlug;
  outcome: string;
}) {
  const groups = useMemo(() => groupBlocks(curricula[slug]), [slug]);
  const keys = useMemo(
    () => groups.flatMap((group, groupIndex) => group.blocks.map((_, blockIndex) => `${groupIndex}-${blockIndex}`)),
    [groups],
  );
  const firstInGroup = useMemo(
    () => groups.map((_, groupIndex) => `${groupIndex}-0`),
    [groups],
  );
  const [open, setOpen] = useState<string[]>(firstInGroup);
  const [openSlug, setOpenSlug] = useState(slug);
  const baseId = useId();

  if (openSlug !== slug) {
    setOpenSlug(slug);
    setOpen(firstInGroup);
  }

  useEffect(() => {
    track("curriculum_view", { slug });
  }, [slug]);

  const allOpen = open.length === keys.length && keys.length > 0;

  const toggle = (key: string) => {
    setOpen((current) => {
      const nextOpen = current.includes(key) ? current.filter((item) => item !== key) : [...current, key];
      if (!current.includes(key)) track("curriculum_view", { slug });
      return nextOpen;
    });
  };

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <button
          type="button"
          className="type-meta cursor-pointer font-medium text-paper underline decoration-line underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          onClick={() => setOpen(allOpen ? [] : keys)}
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="space-y-10">
        {groups.map((group, groupIndex) => (
          <section key={group.label} aria-labelledby={`${baseId}-group-${groupIndex}`}>
            <h3
              id={`${baseId}-group-${groupIndex}`}
              className="pill bg-elevated font-semibold tracking-tight text-paper"
            >
              {group.kind} {group.number}
              <span className="ml-2 font-medium text-muted">· {group.span}</span>
            </h3>

            <div className="relative mt-5">
              <span aria-hidden className="absolute bottom-8 left-2 top-8 w-0.5 bg-line-strong" />
              <div className="space-y-3">
                {group.blocks.map((block, blockIndex) => {
                  const key = `${groupIndex}-${blockIndex}`;
                  const isOpen = open.includes(key);
                  const buttonId = `${baseId}-button-${key}`;
                  const panelId = `${baseId}-panel-${key}`;
                  return (
                    <article key={key} className="grid grid-cols-[16px_minmax(0,1fr)] gap-x-4 sm:gap-x-5">
                      <span className="relative flex justify-center pt-6">
                        <span
                          aria-hidden
                          className={`z-10 mt-0.5 size-2.5 rounded-full ${isOpen ? "bg-accent" : "bg-line-strong"}`}
                        />
                      </span>
                      <div
                        className={`rounded-2xl border bg-elevated ${
                          isOpen ? "border-accent/50" : "border-line"
                        }`}
                      >
                        <h4>
                          <button
                            type="button"
                            id={buttonId}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            className="group flex min-h-14 w-full cursor-pointer items-center gap-3 px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6"
                            onClick={() => toggle(key)}
                          >
                            <span className="inline-flex size-8 shrink-0 items-center justify-center text-accent">
                              <StepIcon name={topicIcon(block.title)} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={`block type-h3 tracking-tight ${isOpen ? "" : "font-medium"}`}>
                                {block.title}
                              </span>
                              {block.note && !isOpen ? (
                                <span className="mt-1.5 block type-sub text-muted">{block.note}</span>
                              ) : null}
                            </span>
                            <Chevron open={isOpen} />
                          </button>
                        </h4>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          hidden={!isOpen}
                          className="px-5 pb-5 sm:px-6 sm:pb-6"
                        >
                              {block.note ? <p className="type-sub text-muted">{block.note}</p> : null}
                          <ul className={`flex flex-wrap gap-2 ${block.note ? "mt-4" : ""}`}>
                            {block.items.map((item) => (
                              <li key={item}>
                                <span className="pill bg-ink text-paper">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent-soft px-5 py-5 sm:px-6">
        <span className="mt-0.5 shrink-0 text-accent">
          <StepIcon name="rocket" />
        </span>
        <div>
          <p className="kicker text-accent">Outcome</p>
          <p className="type-body mt-1 text-paper">{outcome}</p>
        </div>
      </div>
    </div>
  );
}
