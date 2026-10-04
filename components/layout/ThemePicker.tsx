"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme, subscribeTheme, themes, type Theme } from "@/lib/theme";

export function ThemePicker({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, readStoredTheme, () => "dark" as Theme);

  return (
    <div className={className} role="group" aria-label="Theme">
      <p className="type-meta mb-2 text-muted">Theme</p>
      <div className="flex gap-2">
        {themes.map((item) => {
          const selected = theme === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => applyTheme(item.id)}
              className={`inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] border px-3 type-meta ${
                selected
                  ? "border-paper bg-paper text-ink"
                  : "border-line bg-transparent text-paper hover:border-line-strong"
              }`}
            >
              <span
                className="size-3.5 rounded-full border border-line"
                style={{ backgroundColor: item.swatch }}
                aria-hidden
              />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
