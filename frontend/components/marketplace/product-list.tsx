import { getMarketplaceProducts } from "@/lib/api/marketplace";
import { ProductCard } from "./product-card";

export async function ProductList() {
  const { data, meta } = await getMarketplaceProducts({
    page: 1,
    limit: 12,
  });

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        {meta.total} products available
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
