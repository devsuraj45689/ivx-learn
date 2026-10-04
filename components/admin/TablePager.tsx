import Link from "next/link";
import { PageSizeSelect } from "@/components/admin/PageSizeSelect";

export function TablePager({
  page,
  pageCount,
  total,
  pageSize,
  hrefForPage,
  status,
}: {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  hrefForPage: (page: number) => string;
  status: string;
}) {
  if (!total) return null;

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-muted">
          Showing {start}–{end} of {total}
        </p>
        <PageSizeSelect value={pageSize} status={status} />
      </div>
      <nav aria-label="Table pages" className="flex flex-wrap items-center gap-1">
        <PageLink href={hrefForPage(page - 1)} disabled={page <= 1}>
          Previous
        </PageLink>
        {pages.map((n) => (
          <PageLink key={n} href={hrefForPage(n)} active={n === page}>
            {n}
          </PageLink>
        ))}
        <PageLink href={hrefForPage(page + 1)} disabled={page >= pageCount}>
          Next
        </PageLink>
      </nav>
    </div>
  );
}

function PageLink({
  href,
  children,
  disabled,
  active,
}: {
  href: string;
  children: React.ReactNode;
  disabled?: boolean;
  active?: boolean;
}) {
  const className = `rounded-full border px-3 py-1 ${
    disabled ? "" : "cursor-pointer "
  }${
    active
      ? "border-accent bg-accent text-on-accent"
      : disabled
        ? "pointer-events-none border-line text-muted opacity-50"
        : "border-line text-paper hover:border-accent"
  }`;

  if (disabled) {
    return <span className={className}>{children}</span>;
  }

  return (
    <Link href={href} className={className} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}
