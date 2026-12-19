import { Suspense } from "react";

import { ProductList } from "@/components/marketplace/product-list";
import { ProductListSkeleton } from "@/components/marketplace/product-list-skeleton";

import type { SearchParams } from "@/lib/utils/marketplace-query";

export default function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Explore Marketplace</h1>

      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
