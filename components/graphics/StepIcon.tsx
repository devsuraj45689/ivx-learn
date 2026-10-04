import type { SVGProps } from "react";

type IconName = "search" | "flow" | "layers" | "code" | "spark" | "rocket" | "loop" | "doc" | "check";

export function StepIcon({
  name,
  className = "size-6",
  strokeWidth = 1.6,
}: {
  name: IconName | string;
  className?: string;
  strokeWidth?: number;
}) {
  const props: SVGProps<SVGSVGElement> = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
      );
    case "flow":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="7" height="5" rx="1" />
          <rect x="14" y="4" width="7" height="5" rx="1" />
          <rect x="8.5" y="15" width="7" height="5" rx="1" />
          <path d="M6.5 9v3h11V9M12 12v3" />
        </svg>
      );
    case "layers":
      return (
        <svg {...props}>
          <path d="m12 3 8 4-8 4-8-4 8-4Z" />
          <path d="m4 12 8 4 8-4" />
          <path d="m4 16 8 4 8-4" />
        </svg>
      );
    case "code":
      return (
        <svg {...props}>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case "spark":
      return (
        <svg {...props}>
          <path d="M12 3v4M12 17v4M4.9 6.5l2.8 2.8M16.3 14.7l2.8 2.8M3 12h4M17 12h4M4.9 17.5l2.8-2.8M16.3 9.3l2.8-2.8" />
          <circle cx="12" cy="12" r="2.4" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...props}>
          <path d="M12 15c-3 0-5 2.2-5 5 1.8 0 3.5-.7 5-2 1.5 1.3 3.2 2 5 2 0-2.8-2-5-5-5Z" />
          <path d="M12 15V7c2.5 0 6 3 6 7.5" />
          <path d="M12 15V7C9.5 7 6 10 6 14.5" />
          <circle cx="12" cy="9" r="1" />
        </svg>
      );
    case "loop":
      return (
        <svg {...props}>
          <path d="M4 12a8 8 0 0 1 13.7-5.6L20 8" />
          <path d="M20 4v4h-4" />
          <path d="M20 12a8 8 0 0 1-13.7 5.6L4 16" />
          <path d="M4 20v-4h4" />
        </svg>
      );
    case "doc":
      return (
        <svg {...props}>
          <path d="M7 3.5h7l5 5V20.5H7z" />
          <path d="M14 3.5V9h5.5" />
          <path d="M10 13h6M10 16.5h4" />
        </svg>
      );
    case "check":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <path d="m8.5 12.2 2.3 2.3 4.7-5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}
