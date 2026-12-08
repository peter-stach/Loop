import { Skeleton } from "@/components/ui/skeleton";

export function PageSkeleton({ stats = true }: { stats?: boolean }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-fade-in">
      <div className="mb-8 space-y-2.5">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      {stats ? (
        <div className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="space-y-3 bg-card px-5 py-4">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-7 w-28" />
            </div>
          ))}
        </div>
      ) : null}
      <div className="rounded-lg border">
        <div className="flex gap-2 border-b px-5 py-3">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-8 w-32" />
        </div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-b px-5 py-3.5 last:border-0">
            <Skeleton className="size-8 rounded-full" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="ml-auto h-4 w-20" />
            <Skeleton className="hidden h-4 w-24 sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
