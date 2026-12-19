import { Suspense } from "react";

import { ProductList } from "@/components/marketplace/product-list";
import { ProductListSkeleton } from "@/components/marketplace/product-list-skeleton";

export default function MarketplacePage() {
  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Explore Marketplace</h1>

      {/* Stream uncached product data independently of the page shell. */}
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductList />
      </Suspense>
    </section>
  );
}
