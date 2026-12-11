"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import type { Product } from "@/app/(dashboard)/products/types";

export function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const image = product?.image || product?.images?.[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = product
        ? await fetch(`/api/products/${encodeURIComponent(product._id)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.get("name"),
              description: formData.get("description"),
              price: Number(formData.get("price")),
              category: formData.get("category"),
              stock: Number(formData.get("stock")),
            }),
          })
        : await fetch("/api/products", {
            method: "POST",
            body: formData,
          });

      const message = await response.text();

      if (!response.ok) {
        throw new Error(message || "Failed to save product.");
      }

      router.push("/products");
      router.refresh();
    } catch (submitError) {
      console.error("Save product error:", submitError);
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Failed to save product.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-md border bg-card p-5"
    >
      {error && (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Product name</Label>
          <Input
            id="name"
            name="name"
            defaultValue={product?.name}
            required
            minLength={2}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Input
            id="category"
            name="category"
            defaultValue={product?.category}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Price (DA)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            defaultValue={product?.price}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="stock">Stock quantity</Label>
          <Input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            defaultValue={product?.stock ?? 0}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <textarea
          id="description"
          name="description"
          defaultValue={product?.description}
          required
          minLength={2}
          rows={4}
          className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>

      {product ? (
        <div className="space-y-2">
          <Label>Product image</Label>
          {image ? (
            <Image
              src={image}
              alt={product.name}
              width={96}
              height={96}
              className="h-24 w-24 rounded-md object-cover"
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              No image is set for this product.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            The existing image is retained when editing.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="image">Product image</Label>
          <Input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            required
          />
        </div>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting
          ? "Saving..."
          : product
            ? "Save Changes"
            : "Create Product"}
      </Button>
    </form>
  );
}
