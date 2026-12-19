import type { ReactNode } from "react";

export default function MarketplaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b p-4">TenantFlow Marketplace</header>

      <main className="flex-1">{children}</main>

      <footer className="border-t p-4 text-center">
        TenantFlow Marketplace
      </footer>
    </div>
  );
}
