import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";

import { getMarketplaceProduct } from "@/lib/api/marketplace";
import { ApiError } from "@/lib/api/api-error";
import { ProductCard } from "@/components/marketplace/product-card";
import { Skeleton } from "@/components/ui/skeleton";

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const product = await getMarketplaceProduct(id).catch((error: unknown) => {
    if (error instanceof ApiError && error.statusCode === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <section className="mx-auto max-w-5xl space-y-6 p-6">
      <Link href="/" className="text-sm hover:underline">
        ← Back to marketplace
      </Link>

      <div className="grid gap-6 md:grid-cols-2">
        <ProductCard product={product} />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <p className="text-muted-foreground">
            {product.description ?? "No description available."}
          </p>

          <Link href={`/shops/${product.shop.slug}`} className="underline">
            Visit {product.shop.name}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<Skeleton className="m-6 h-96" />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
