import Link from "next/link";

import type { PaginationMeta } from "@/types/api";
import type { MarketplaceQuery } from "@/types/marketplace";

export function MarketplacePagination({
  meta,
  query,
  pathname = "/",
}: {
  meta: PaginationMeta;
  query: MarketplaceQuery;
  pathname?: string;
}) {
  function buildUrl(page: number) {
    const params = new URLSearchParams();

    Object.entries({ ...query, page }).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.set(key, String(value));
      }
    });

    return `${pathname}?${params.toString()}`;
  }

  if (meta.totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4">
      {meta.page > 1 && (
        <Link
          href={buildUrl(meta.page - 1)}
          className="rounded-md border px-4 py-2 text-sm"
        >
          Previous
        </Link>
      )}

      <span className="text-sm text-muted-foreground">
        Page {meta.page} of {meta.totalPages}
      </span>

      {meta.page < meta.totalPages && (
        <Link
          href={buildUrl(meta.page + 1)}
          className="rounded-md border px-4 py-2 text-sm"
        >
          Next
        </Link>
      )}
    </div>
  );
}
