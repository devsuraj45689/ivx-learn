import Link from "next/link";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "banner" | "bannerSecondary";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "btn-primary bg-accent text-on-accent hover:bg-accent-hover focus-visible:outline-accent",
  secondary:
    "btn-secondary border border-line bg-transparent text-paper hover:border-paper/40 hover:bg-paper/5 focus-visible:outline-accent",
  ghost: "btn-ghost text-paper hover:bg-paper/8 focus-visible:outline-accent",
  whatsapp: "btn-whatsapp focus-visible:outline-[#128C7E]",
  banner: "btn-cta-on-dark focus-visible:outline-[#f4f1ea]",
  bannerSecondary: "btn-cta-on-dark-secondary focus-visible:outline-[#f4f1ea]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-3 text-[0.9375rem]",
  lg: "min-h-12 px-6 py-3 text-[0.9375rem]",
};

type ButtonClassOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  disabled?: boolean;
};

export function buttonClassName({
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
}: ButtonClassOptions = {}) {
  return [
    "btn cursor-pointer",
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium tracking-tight",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    sizes[size],
    variants[variant],
    disabled ? "pointer-events-none cursor-not-allowed opacity-60" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

type Common = {
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  href,
  children,
  className = "",
  variant = "primary",
  size = "md",
  onClick,
  "aria-current": ariaCurrent,
  "aria-label": ariaLabel,
}: Common & { href: string; onClick?: () => void; "aria-current"?: "page"; "aria-label"?: string }) {
  const classes = buttonClassName({ variant, size, className });

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-current={ariaCurrent}
        aria-label={ariaLabel}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        target={href.startsWith("http") ? "_blank" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} aria-current={ariaCurrent} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  formAction,
  onClick,
}: Common & {
  type?: "button" | "submit";
  disabled?: boolean;
  formAction?: (formData: FormData) => void | Promise<void>;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      formAction={formAction}
      onClick={onClick}
      className={buttonClassName({ variant, size, className, disabled })}
    >
      {children}
    </button>
  );
}
