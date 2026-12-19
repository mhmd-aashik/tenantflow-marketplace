import { getMarketplaceProducts, getShopProducts } from "@/lib/api/marketplace";

import {
  parseMarketplaceQuery,
  type SearchParams,
} from "@/lib/utils/marketplace-query";

import { ProductCard } from "./product-card";
import { MarketplaceFilters } from "./marketplace-filters";
import { MarketplacePagination } from "./marketplace-pagination";

export async function ProductList({
  searchParams,
  shopSlug,
}: {
  searchParams: Promise<SearchParams>;
  shopSlug?: string;
}) {
  const query = parseMarketplaceQuery(await searchParams);

  const { data, meta } = shopSlug
    ? await getShopProducts(shopSlug, query)
    : await getMarketplaceProducts(query);

  const pathname = shopSlug ? `/shops/${encodeURIComponent(shopSlug)}` : "/";

  return (
    <div className="space-y-6">
      <MarketplaceFilters
        key={JSON.stringify(query)}
        query={query}
        pathname={pathname}
      />

      <p className="text-sm text-muted-foreground">
        {meta.total} products found
      </p>

      {data.length === 0 ? (
        <div className="rounded-lg border p-10 text-center">
          No products found.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <MarketplacePagination meta={meta} query={query} pathname={pathname} />
    </div>
  );
}
