"use client";

import { useSyncExternalStore } from "react";
import {
  applyTheme,
  readDockOpen,
  readStoredTheme,
  setDockOpen,
  subscribeDock,
  subscribeTheme,
  themes,
} from "@/lib/theme";

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribeTheme, readStoredTheme, () => "dark");
  const open = useSyncExternalStore(subscribeDock, readDockOpen, () => false);

  return (
    <div
      className="fixed right-6 bottom-6 z-30 hidden items-center gap-2 xl:flex"
      role="group"
      aria-label="Theme"
    >
      {open ? (
        <div
          id="theme-choices"
          className="flex items-center gap-2 rounded-full border border-line bg-elevated/90 p-1.5 shadow-lg backdrop-blur-md"
        >
          {themes.map((item) => {
            const selected = theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`${item.label} theme`}
                aria-pressed={selected}
                title={item.label}
                onClick={() => applyTheme(item.id)}
                className={`size-8 cursor-pointer rounded-full border transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  selected
                    ? "border-paper ring-2 ring-accent ring-offset-2 ring-offset-ink"
                    : "border-line hover:border-paper/50"
                }`}
                style={{ backgroundColor: item.swatch }}
              />
            );
          })}
        </div>
      ) : null}

      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? "theme-choices" : undefined}
        aria-label={open ? "Collapse theme switcher" : "Open theme switcher"}
        title={open ? "Collapse" : "Themes"}
        onClick={() => setDockOpen(!open)}
        className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-line bg-elevated text-paper shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {open ? (
          <ChevronLeft />
        ) : (
          <span
            className="size-4 rounded-full border border-line"
            style={{
              backgroundColor: themes.find((item) => item.id === theme)?.swatch,
            }}
            aria-hidden
          />
        )}
      </button>
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M8.5 3.5 5 7l3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
