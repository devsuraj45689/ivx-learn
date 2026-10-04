type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  className = "h-8 max-w-[9.75rem] sm:h-9 sm:max-w-[11.5rem]",
  priority = false,
}: BrandLogoProps) {
  return (
    <span className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-wordmark-dark.png"
        alt="IVX Learn"
        width={877}
        height={152}
        className={`brand-logo-dark w-auto ${className}`}
        fetchPriority={priority ? "high" : undefined}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-wordmark-light.png"
        alt=""
        width={830}
        height={149}
        className={`brand-logo-light w-auto ${className}`}
        aria-hidden
        fetchPriority={priority ? "high" : undefined}
      />
    </span>
  );
}
