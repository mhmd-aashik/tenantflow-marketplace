import type { ReactNode } from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 border-r p-6">
        <h2 className="text-xl font-bold">TenantFlow</h2>

        <nav className="mt-8 flex flex-col gap-4">
          <Link href="/dashboard">Overview</Link>
          <Link href="/dashboard/products">Products</Link>
          <Link href="/dashboard/settings">Settings</Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
