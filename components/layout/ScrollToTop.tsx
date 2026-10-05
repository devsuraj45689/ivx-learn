"use client";

import { useEffect, useState } from "react";
import { useMobileNav } from "@/lib/mobile-nav";

const SHOW_AFTER_PX = 400;

export function ScrollToTop() {
  const { open } = useMobileNav();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY >= SHOW_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const show = visible && !open;

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={[
        "fixed right-6 z-50 flex size-11 cursor-pointer items-center justify-center rounded-full",
        "bg-accent text-on-accent shadow-pop",
        "bottom-[calc(4.25rem+env(safe-area-inset-bottom))] xl:bottom-[4.75rem]",
        "transition-opacity duration-300",
        "hover:bg-accent-hover",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        show ? "opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
    >
      <ChevronUp />
    </button>
  );
}

function ChevronUp() {
  return (
    <svg
      className="size-5"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 14 6-6 6 6" />
    </svg>
  );
}
