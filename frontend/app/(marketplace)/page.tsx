import { Button } from "@/components/ui/button";

export default function MarketplacePage() {
  return (
    <section className="mx-auto max-w-7xl space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Explore Marketplace</h1>

        <p className="mt-2 text-muted-foreground">
          Discover products from multiple independent shops.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button>Explore Products</Button>

        <Button variant="secondary">Browse Shops</Button>

        <Button variant="outline">Become a Merchant</Button>

        <Button variant="ghost">Learn More</Button>
      </div>
    </section>
  );
}
