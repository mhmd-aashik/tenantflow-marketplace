import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getShopProducts } from "@/lib/api/marketplace";
import { ApiError } from "@/lib/api/api-error";
import { ProductCard } from "@/components/marketplace/product-card";
import { ProductListSkeleton } from "@/components/marketplace/product-list-skeleton";

async function ShopProducts({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const { data, meta } = await getShopProducts(slug, {
    page: 1,
    limit: 100,
  }).catch((error: unknown) => {
    if (error instanceof ApiError && error.statusCode === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold capitalize">
        {data[0]?.shop.name ?? slug.replaceAll("-", " ")}
      </h1>

      <p className="text-muted-foreground">{meta.total} products</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default function ShopPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductListSkeleton />}>
      <ShopProducts params={params} />
    </Suspense>
  );
}
