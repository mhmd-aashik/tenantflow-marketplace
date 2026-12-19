import Link from "next/link";
import { Package } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

import type { MarketplaceProduct } from "@/types/marketplace";

export function ProductCard({ product }: { product: MarketplaceProduct }) {
  const price = new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: product.currency,
  }).format(product.priceMinor / 100);

  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-3">
        <Link href={`/products/${product.id}`}>
          <div className="flex aspect-square items-center justify-center rounded-lg bg-muted">
            <Package className="size-12 text-muted-foreground" />
          </div>
        </Link>

        <Link
          href={`/shops/${product.shop.slug}`}
          className="text-xs text-muted-foreground hover:underline"
        >
          {product.shop.name}
        </Link>

        <Link
          href={`/products/${product.id}`}
          className="block font-semibold hover:underline"
        >
          {product.name}
        </Link>

        <p className="text-xl font-bold">{price}</p>

        <p
          className={`text-xs ${
            product.inStock ? "text-green-600" : "text-destructive"
          }`}
        >
          {product.inStock ? "In stock" : "Out of stock"}
        </p>
      </CardContent>
    </Card>
  );
}
