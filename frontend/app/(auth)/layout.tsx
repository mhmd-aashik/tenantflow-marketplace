import type { ReactNode } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-2">
          <Link
            href="/"
            className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground"
          >
            <ShoppingBag className="size-6" />
          </Link>

          <h1 className="text-xl font-bold">TenantFlow</h1>

          <p className="text-sm text-muted-foreground">Merchant Portal</p>
        </div>

        {children}

        <p className="text-center text-xs text-muted-foreground">
          TenantFlow Marketplace · Merchant Access
        </p>
      </div>
    </main>
  );
}
