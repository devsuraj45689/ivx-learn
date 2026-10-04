import type { SVGProps } from "react";

const props: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "size-3.5",
  "aria-hidden": true,
};

export function StackMark({ label }: { label: string }) {
  const key = label.toLowerCase();
  if (key.includes("react")) {
    return (
      <svg {...props}>
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key.includes("next")) {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 16V8h.4L16 16" />
        <path d="M16 8v8" />
      </svg>
    );
  }
  if (key.includes("type")) {
    return (
      <svg {...props}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 9h8M12 9v7" />
      </svg>
    );
  }
  if (key.includes("vector") || key.includes("embed")) {
    return (
      <svg {...props}>
        <circle cx="7" cy="8" r="2" />
        <circle cx="17" cy="7" r="2" />
        <circle cx="12" cy="16" r="2" />
        <path d="M9 9.2 11 14.2M15.2 8.8 13 14.2M9 8h6" />
      </svg>
    );
  }
  if (key.includes("auth")) {
    return (
      <svg {...props}>
        <rect x="6" y="11" width="12" height="8" rx="1.5" />
        <path d="M9 11V8a3 3 0 0 1 6 0v3" />
      </svg>
    );
  }
  if (key.includes("api") || key.includes("backend")) {
    return (
      <svg {...props}>
        <rect x="3" y="7" width="7" height="10" rx="1" />
        <rect x="14" y="7" width="7" height="10" rx="1" />
        <path d="M10 12h4" />
      </svg>
    );
  }
  if (key.includes("database") || key.includes("data")) {
    return (
      <svg {...props}>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    );
  }
  if (key.includes("rag") || key.includes("agent") || key.includes("llm") || key.includes("prompt") || key.includes("ai")) {
    return (
      <svg {...props}>
        <path d="M12 3v3M12 18v3M4.2 6.5l2.2 2.2M17.6 15.3l2.2 2.2M3 12h3M18 12h3M4.2 17.5l2.2-2.2M17.6 8.7l2.2-2.2" />
        <circle cx="12" cy="12" r="2.2" />
      </svg>
    );
  }
  if (key.includes("test") || key.includes("security") || key.includes("performance")) {
    return (
      <svg {...props}>
        <path d="m9 12 2 2 4-5" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    );
  }
  if (key.includes("deploy") || key.includes("monitor") || key.includes("analytics")) {
    return (
      <svg {...props}>
        <path d="M4 17h16M7 17V9M12 17V6M17 17v-4" />
      </svg>
    );
  }
  if (key.includes("state")) {
    return (
      <svg {...props}>
        <rect x="4" y="5" width="16" height="5" rx="1" />
        <rect x="4" y="14" width="16" height="5" rx="1" />
        <path d="M8 10v4M16 10v4" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

export function stackTokens(items: string) {
  return items.split(" · ").map((item) => item.trim()).filter(Boolean);
}
