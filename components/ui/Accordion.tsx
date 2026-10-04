"use client";

import { useId, useState } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

export function Accordion({
  items,
  analyticsEvent,
}: {
  items: { q: string; a: string }[];
  analyticsEvent?: AnalyticsEvent;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            key={item.q}
            className={`rounded-xl border bg-elevated ${
              isOpen ? "border-line-strong" : "border-line"
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="type-h3 flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left tracking-tight text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={() => {
                  const next = isOpen ? null : index;
                  setOpen(next);
                  if (next !== null && analyticsEvent) {
                    track(analyticsEvent, { question: item.q });
                  }
                }}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
                  event.preventDefault();
                  const delta = event.key === "ArrowDown" ? 1 : -1;
                  const next = (index + delta + items.length) % items.length;
                  document.getElementById(`${baseId}-button-${next}`)?.focus();
                }}
              >
                {item.q}
                <span aria-hidden className="text-muted">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              data-open={isOpen}
              className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 ease-out data-[open=true]:grid-rows-[1fr]"
            >
              <div className="overflow-hidden">
                <p className="type-body px-5 pb-5 text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
