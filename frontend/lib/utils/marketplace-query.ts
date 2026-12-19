import type { MarketplaceQuery, MarketplaceSort } from "@/types/marketplace";

export type SearchParams = Record<string, string | string[] | undefined>;

export function parseMarketplaceQuery(params: SearchParams): MarketplaceQuery {
  const page = Number(params.page);

  const sorts: MarketplaceSort[] = [
    "newest",
    "price_asc",
    "price_desc",
    "name_asc",
  ];

  const sort = sorts.find((value) => value === params.sort);

  return {
    page: Number.isInteger(page) && page > 0 ? Math.min(page, 100000) : 1,
    limit: 12,
    search:
      typeof params.search === "string"
        ? params.search.trim().slice(0, 100)
        : undefined,
    sort: sort ?? "newest",
    inStock: params.inStock === "true" ? true : undefined,
  };
}
