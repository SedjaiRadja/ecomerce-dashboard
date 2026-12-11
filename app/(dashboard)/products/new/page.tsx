import Link from "next/link";

import { ProductForm } from "@/components/products/product-form";
import { Button } from "@/components/ui/button";

export default function NewProductPage() {
  return (
    <div className="container mx-auto max-w-3xl py-10">
      <div className="mb-6">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/products">Back to products</Link>
        </Button>
        <p className="text-sm text-muted-foreground">Gestion des produits</p>
        <h1 className="text-2xl font-bold">Add New Product</h1>
      </div>

      <ProductForm />
    </div>
  );
}
