import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
  return (
    <div className="container mx-auto py-10">
      <div className="mb-6 space-y-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-56" />
      </div>
      <Skeleton className="mb-4 h-8 w-full max-w-sm" />
      <div className="overflow-hidden rounded-md border">
        <Skeleton className="h-12 w-full rounded-none" />
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton
            key={index}
            className="h-16 w-full rounded-none border-t"
          />
        ))}
      </div>
    </div>
  );
}
