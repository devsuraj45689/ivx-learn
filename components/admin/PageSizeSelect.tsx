"use client";

import { useRouter } from "next/navigation";
import { PAGE_SIZES, adminListHref } from "@/lib/admin-list";

export function PageSizeSelect({
  value,
  status,
}: {
  value: number;
  status: string;
}) {
  const router = useRouter();

  return (
    <label className="flex items-center gap-2 text-sm text-muted">
      Rows
      <select
        className="cursor-pointer rounded-full border border-line bg-ink px-3 py-1 text-paper"
        value={value}
        aria-label="Rows per page"
        onChange={(event) => router.push(adminListHref(status, 1, Number(event.target.value)))}
      >
        {PAGE_SIZES.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
    </label>
  );
}
