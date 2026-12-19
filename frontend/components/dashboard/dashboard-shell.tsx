import type { ReactNode } from "react";
import Link from "next/link";

import {
  LayoutDashboard,
  Package,
  Settings,
  Store,
  ShoppingBag,
} from "lucide-react";

import { requireSession } from "@/lib/auth/require-session";
import { LogoutButton } from "../auth/logout-button";
import { resolveTenant } from "@/lib/auth/require-tenant";
import { TenantSwitcher } from "./tenant-switcher";

const navigation = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Products",
    href: "/dashboard/products",
    icon: Package,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export async function DashboardShell({ children }: { children: ReactNode }) {
  const { tenants } = await requireSession();
  const activeTenant = await resolveTenant();

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-64 shrink-0 flex-col border-r bg-muted/20">
        <div className="flex items-center gap-3 border-b p-5">
          <Store className="size-6" />

          <div>
            <h2 className="font-semibold">TenantFlow</h2>
            <p className="text-xs text-muted-foreground">Merchant Portal</p>
          </div>
        </div>

        <div className="border-b p-4">
          <p className="text-xs text-muted-foreground">Shop memberships</p>

          <p className="mt-1 text-lg font-semibold">{tenants.length} shops</p>
        </div>

        <div className="border-b p-4">
          <TenantSwitcher
            tenants={tenants}
            activeTenantId={activeTenant?.tenant.id ?? ""}
          />
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navigation.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="space-y-2 border-t p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted"
          >
            <ShoppingBag className="size-4" />
            Marketplace
          </Link>

          <LogoutButton />
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6">{children}</main>
    </div>
  );
}
