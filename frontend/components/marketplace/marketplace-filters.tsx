import Link from "next/link";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import type { MarketplaceQuery } from "@/types/marketplace";

export function MarketplaceFilters({
  query,
  pathname = "/",
}: {
  query: MarketplaceQuery;
  pathname?: string;
}) {
  return (
    <form
      action={pathname}
      method="GET"
      className="flex flex-wrap items-center gap-3"
    >
      <Input
        name="search"
        placeholder="Search products..."
        defaultValue={query.search}
        maxLength={100}
        className="min-w-48 flex-1"
      />

      <select
        name="sort"
        defaultValue={query.sort}
        className="h-9 rounded-md border bg-background px-3 text-sm"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="name_asc">Name: A–Z</option>
      </select>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="inStock"
          value="true"
          defaultChecked={query.inStock}
        />
        In stock only
      </label>

      <Button type="submit">Apply</Button>

      <Link
        href={pathname}
        className="text-sm text-muted-foreground hover:underline"
      >
        Reset
      </Link>
    </form>
  );
}
