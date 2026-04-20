export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 h-48 w-full animate-pulse rounded-xl bg-gray-100" />
      <div className="h-6 w-3/4 animate-pulse rounded bg-gray-100" />
      <div className="my-3 h-6 w-1/3 animate-pulse rounded bg-gray-100" />
      <div className="h-10 w-full animate-pulse rounded-xl bg-gray-100" />
    </div>
  );
}
