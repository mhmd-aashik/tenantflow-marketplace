import type { ReactNode } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export default function MarketplaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <nav className="mx-auto flex max-w-7xl items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <ShoppingBag className="size-6" />
            TenantFlow
          </Link>

          <div className="flex items-center gap-4 text-sm">
            <Link href="/">Marketplace</Link>
            <Link href="/dashboard">Merchant Portal</Link>
            <Link href="/login">Sign in</Link>
          </div>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t p-4 text-center text-sm text-muted-foreground">
        TenantFlow Marketplace
      </footer>
    </div>
  );
}
