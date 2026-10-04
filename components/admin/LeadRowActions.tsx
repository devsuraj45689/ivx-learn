"use client";

import Link from "next/link";
import { archiveLead, deleteLead, restoreLead } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import type { Application } from "@/lib/application-types";

function EyeIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16" />
      <path d="M9 7V5h6v2" />
      <path d="M7 7l1 13h8l1-13" />
    </svg>
  );
}

function RefundIcon() {
  return (
    <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h11a5 5 0 1 1 0 10H8" />
      <path d="M8 6 4 10l4 4" />
    </svg>
  );
}

const iconBtn =
  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2";

export function LeadRowActions({ row }: { row: Application }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        href={`/admin/applications/${row.id}`}
        aria-label={`View ${row.name || "lead"}`}
        title="View"
        className={`${iconBtn} bg-accent text-on-accent hover:bg-accent-hover focus-visible:outline-accent`}
      >
        <EyeIcon />
      </Link>
      <Link
        href={`/admin/applications/${row.id}/refund`}
        aria-label={`Refund ${row.name || "lead"}`}
        title="Refund"
        className={`${iconBtn} bg-[#c27800] text-white hover:bg-[#a36600] focus-visible:outline-[#c27800]`}
      >
        <RefundIcon />
      </Link>
      <details className="relative">
        <summary
          aria-label={`Delete ${row.name || "lead"}`}
          title="Delete"
          className={`${iconBtn} cursor-pointer list-none bg-[#c43131] text-white hover:bg-[#a82525] focus-visible:outline-[#c43131] [&::-webkit-details-marker]:hidden`}
        >
          <TrashIcon />
        </summary>
        <div className="absolute right-0 z-20 mt-2 w-56 rounded-2xl border border-line bg-elevated p-3 shadow-lg">
          <p className="mb-3 type-fine text-muted">
            Archive hides this lead. Permanent delete cannot be undone.
          </p>
          <form className="flex flex-col gap-2">
            <input type="hidden" name="id" value={row.id} />
            {row.archived ? (
              <Button type="submit" variant="secondary" size="sm" formAction={restoreLead}>
                Restore
              </Button>
            ) : (
              <Button type="submit" variant="secondary" size="sm" formAction={archiveLead}>
                Archive
              </Button>
            )}
            <input type="hidden" name="confirm" value="yes" />
            <Button
              type="submit"
              size="sm"
              variant="secondary"
              formAction={deleteLead}
              className="border-[#c43131] text-[#c43131] hover:border-[#c43131] hover:bg-[#c43131]/10"
              onClick={(event) => {
                if (!window.confirm(`Permanently delete ${row.name || "this lead"}?`)) {
                  event.preventDefault();
                }
              }}
            >
              Permanently delete
            </Button>
          </form>
        </div>
      </details>
    </div>
  );
}
