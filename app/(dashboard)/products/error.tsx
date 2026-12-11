"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ProductsError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Products page error:", error);
  }, [error]);

  return (
    <div className="container mx-auto py-10">
      <div className="rounded-md border border-destructive/30 bg-destructive/5 p-6">
        <h1 className="text-lg font-semibold">Unable to load products</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {error.message || "An unexpected error occurred."}
        </p>
        <Button className="mt-4" onClick={() => unstable_retry()}>
          Try again
        </Button>
      </div>
    </div>
  );
}
