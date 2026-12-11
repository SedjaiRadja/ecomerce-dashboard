import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductForm } from "@/components/products/product-form";
import { Button } from "@/components/ui/button";
import { fetchBackendApi } from "@/lib/backend-api";

import { isProduct } from "../../types";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await fetchBackendApi(
    `/api/products/${encodeURIComponent(id)}`,
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Failed to load product: ${response.status} - ${message}`);
  }

  const data: unknown = await response.json();

  if (!isProduct(data)) {
    throw new Error("The products API returned an unexpected product.");
  }

  return (
    <div className="container mx-auto max-w-3xl py-10">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/products">Back to products</Link>
        </Button>
        <p className="text-sm text-muted-foreground">Gestion des produits</p>
        <h1 className="text-2xl font-bold">Edit Product</h1>
      </div>

      <ProductForm product={data} />
    </div>
  );
}
