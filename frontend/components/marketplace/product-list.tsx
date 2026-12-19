import { getMarketplaceProducts } from "@/lib/api/marketplace";

export async function ProductList() {
  const { data, meta } = await getMarketplaceProducts({
    page: 1,
    limit: 12,
  });

  return (
    <div className="space-y-4">
      <p className="text-muted-foreground">
        Discover {meta.total} products from independent shops.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((product) => (
          <div key={product.id} className="space-y-2 rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">{product.shop.name}</p>

            <h2 className="font-semibold">{product.name}</h2>

            <p className="text-lg font-bold">
              {new Intl.NumberFormat("en-AE", {
                style: "currency",
                currency: product.currency,
              }).format(product.priceMinor / 100)}
            </p>

            <p className="text-sm">
              {product.inStock ? "In stock" : "Out of stock"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
