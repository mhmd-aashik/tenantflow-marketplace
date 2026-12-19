import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ApiError } from "@/lib/api/api-error";
import { ProductList } from "@/components/marketplace/product-list";
import { ProductListSkeleton } from "@/components/marketplace/product-list-skeleton";

import type { SearchParams } from "@/lib/utils/marketplace-query";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
};

async function ShopProducts({ params, searchParams }: Props) {
  const { slug } = await params;

  const products = await ProductList({
    searchParams,
    shopSlug: slug,
  }).catch((error: unknown) => {
    if (error instanceof ApiError && error.statusCode === 404) {
      notFound();
    }

    throw error;
  });

  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <h1 className="text-3xl font-bold capitalize">
        {slug.replaceAll("-", " ")}
      </h1>

      {products}
    </section>
  );
}

export default function ShopPage(props: Props) {
  return (
    <Suspense fallback={<ProductListSkeleton />}>
      <ShopProducts {...props} />
    </Suspense>
  );
}
