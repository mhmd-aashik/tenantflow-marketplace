import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 shrink-0 space-y-5 border-r p-4">
        <Skeleton className="h-10 w-full" />

        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-9 w-full" />
        ))}
      </aside>

      <main className="flex-1 space-y-6 p-6">
        <Skeleton className="h-8 w-48" />

        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <Skeleton key={index} className="h-28 w-full" />
          ))}
        </div>

        <Skeleton className="h-64 w-full" />
      </main>
    </div>
  );
}
