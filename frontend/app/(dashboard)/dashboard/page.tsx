import { Suspense } from "react";

import { requireSession } from "@/lib/auth/require-session";
import { Skeleton } from "@/components/ui/skeleton";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateShopForm } from "@/components/dashboard/create-shop-form";

async function DashboardOverview() {
  const { tenants } = await requireSession();

  const ownedShops = tenants.filter((tenant) => tenant.role === "OWNER").length;

  const managedShops = tenants.filter(
    (tenant) => tenant.role === "ADMIN",
  ).length;

  return (
    <section className="space-y-6">
      <div>
        <CreateShopForm />

        <p className="text-muted-foreground">Manage your marketplace shops.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Total shops", value: tenants.length },
          { label: "Owned shops", value: ownedShops },
          { label: "Managed shops", value: managedShops },
        ].map(({ label, value }) => (
          <Card key={label}>
            <CardHeader>
              <CardTitle className="text-sm">{label}</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-3xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your shops</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {tenants.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              You have not joined or created a shop yet.
            </p>
          ) : (
            tenants.map((tenant) => (
              <div
                key={tenant.id}
                className="flex items-center justify-between rounded-md border p-4"
              >
                <div>
                  <p className="font-medium">{tenant.name}</p>

                  <p className="text-sm text-muted-foreground">{tenant.slug}</p>
                </div>

                <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium">
                  {tenant.role}
                </span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<Skeleton className="h-64 w-full" />}>
      <DashboardOverview />
    </Suspense>
  );
}
