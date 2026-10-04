import Link from "next/link";
import { redirect } from "next/navigation";
import { ApplicationsBoard } from "@/components/admin/ApplicationsBoard";
import { TablePager } from "@/components/admin/TablePager";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin-auth";
import { adminListHref, parsePageSize } from "@/lib/admin-list";
import { listApplications } from "@/lib/applications";
import { applicationStatuses, statusLabels, type ApplicationStatus } from "@/lib/application-types";

export default async function ApplicationsPage({ searchParams }: PageProps<"/admin/applications">) {
  const email = await requireAdmin();
  if (!email) redirect("/admin/login");

  const params = await searchParams;
  const statusFilter = typeof params.status === "string" ? params.status : "all";
  const pageSize = parsePageSize(typeof params.size === "string" ? params.size : undefined);
  const requestedPage = Number.parseInt(typeof params.page === "string" ? params.page : "1", 10);
  const rows = await listApplications();
  const active = rows.filter((row) => !row.archived);
  const archived = rows.filter((row) => row.archived);
  const filtered =
    statusFilter === "archived"
      ? archived
      : statusFilter === "all"
        ? active
        : active.filter((row) => row.status === statusFilter);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Number.isFinite(requestedPage)
    ? Math.min(Math.max(1, requestedPage), pageCount)
    : 1;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="kicker text-muted">Leads</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Applications</h1>
        </div>
        <ButtonLink href="/admin/applications/new" size="sm">
          Add
        </ButtonLink>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterLink href={adminListHref("all", 1, pageSize)} active={statusFilter === "all"}>
          All ({active.length})
        </FilterLink>
        {applicationStatuses.map((status) => {
          const count = active.filter((row) => row.status === status).length;
          return (
            <FilterLink
              key={status}
              href={adminListHref(status, 1, pageSize)}
              active={statusFilter === status}
            >
              {statusLabels[status as ApplicationStatus]} ({count})
            </FilterLink>
          );
        })}
        <FilterLink href={adminListHref("archived", 1, pageSize)} active={statusFilter === "archived"}>
          Archived ({archived.length})
        </FilterLink>
      </div>

      <ApplicationsBoard rows={paged} />
      <TablePager
        page={page}
        pageCount={pageCount}
        total={filtered.length}
        pageSize={pageSize}
        hrefForPage={(next) => adminListHref(statusFilter, next, pageSize)}
        status={statusFilter}
      />
    </div>
  );
}

function FilterLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3 py-1 text-sm ${
        active ? "border-accent bg-accent text-on-accent" : "border-line text-paper hover:border-accent"
      }`}
    >
      {children}
    </Link>
  );
}
