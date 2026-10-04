export const PAGE_SIZES = [10, 20, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 10;

export function parsePageSize(value: string | undefined) {
  const size = Number.parseInt(value ?? "", 10);
  return PAGE_SIZES.includes(size as (typeof PAGE_SIZES)[number]) ? size : DEFAULT_PAGE_SIZE;
}

export function adminListHref(status: string, page = 1, size = DEFAULT_PAGE_SIZE) {
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (size !== DEFAULT_PAGE_SIZE) params.set("size", String(size));
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/admin/applications?${query}` : "/admin/applications";
}

export function countCreatedSince(isoDates: string[], windowMs: number) {
  const start = Date.now() - windowMs;
  return isoDates.filter((iso) => new Date(iso).getTime() >= start).length;
}
