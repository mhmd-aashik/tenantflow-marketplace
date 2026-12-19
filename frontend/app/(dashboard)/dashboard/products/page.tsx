import { Suspense } from "react";

import { requireTenant } from "@/lib/auth/require-tenant";
import { ProductManager } from "@/components/dashboard/product-manager";
import { Skeleton } from "@/components/ui/skeleton";

async function TenantProducts() {
  const { tenant, context } = await requireTenant();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Products</h1>

        <p className="text-sm text-muted-foreground">
          {tenant.name} — {context.role}
        </p>
      </div>

      <ProductManager
        key={tenant.id}
        tenantId={tenant.id}
        role={context.role}
      />
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <TenantProducts />
    </Suspense>
  );
}
