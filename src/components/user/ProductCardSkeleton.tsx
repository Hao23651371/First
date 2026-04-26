export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="aspect-[4/3] w-full animate-pulse bg-gray-100" />
      <div className="space-y-2 p-3">
        <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
        <div className="h-6 w-4/5 animate-pulse rounded bg-gray-100" />
        <div className="h-8 w-1/2 animate-pulse rounded bg-gray-100" />
        <div className="h-9 w-full animate-pulse rounded-md bg-gray-100" />
      </div>
    </div>
  );
}
