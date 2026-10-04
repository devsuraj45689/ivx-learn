"use client";

import { useId, useState } from "react";
import { productLoop } from "@/data/site";
import { StepIcon } from "@/components/graphics/StepIcon";

export function ProductLoopDiagram({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const step = productLoop[active];
  const baseId = useId();

  const focusStep = (index: number) => {
    setActive(index);
    document.getElementById(`${baseId}-step-${index}`)?.focus();
  };

  return (
    <div className="rounded-2xl border border-accent/30 bg-accent-soft p-5 sm:p-8">
      <ol
        className={
          compact
            ? "grid grid-cols-3 gap-2"
            : "grid grid-cols-3 gap-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9"
        }
      >
        {productLoop.map((item, index) => {
          const selected = index === active;
          return (
            <li key={item.label}>
              <button
                type="button"
                id={`${baseId}-step-${index}`}
                aria-current={selected ? "step" : undefined}
                aria-label={`${item.label}: ${item.detail}`}
                className={`flex h-full w-full cursor-pointer flex-col items-center gap-2 rounded-xl border px-2 py-3 text-center transition-colors ${
                  selected
                    ? "border-accent bg-elevated text-accent"
                    : "border-accent/20 bg-elevated/70 text-paper hover:border-accent hover:text-accent"
                }`}
                onClick={() => setActive(index)}
                onFocus={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                  event.preventDefault();
                  const delta = event.key === "ArrowRight" ? 1 : -1;
                  focusStep((index + delta + productLoop.length) % productLoop.length);
                }}
              >
                <span
                  className={`inline-flex size-11 items-center justify-center rounded-full border-2 ${
                    selected ? "border-accent bg-accent-soft" : "border-accent/50 bg-elevated"
                  } text-accent`}
                >
                  <StepIcon name={item.icon} className="size-5" strokeWidth={2.2} />
                </span>
                <span className="font-mono type-fine text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="type-meta leading-tight">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="type-body mx-auto mt-6 max-w-2xl text-center text-paper">{step.detail}</p>
    </div>
  );
}
