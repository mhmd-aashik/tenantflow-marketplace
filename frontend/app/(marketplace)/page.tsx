import { getMarketplaceProducts } from "@/lib/api/marketplace";

export default async function MarketplacePage() {
  const { data, meta } = await getMarketplaceProducts({
    page: 1,
    limit: 12,
  });

  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Explore Marketplace</h1>

        <p className="text-muted-foreground">
          Discover {meta.total} products from independent shops.
        </p>
      </div>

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
    </section>
  );
}
