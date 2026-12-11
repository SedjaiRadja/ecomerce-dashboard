"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { Product } from "./types";

function ProductActions({ product }: { product: Product }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}"?`)) {
      return;
    }

    try {
      const response = await fetch(
        `/api/products/${encodeURIComponent(product._id)}`,
        { method: "DELETE" },
      );
      const message = await response.text();

      if (!response.ok) {
        throw new Error(message || "Failed to delete product.");
      }

      alert("Product deleted successfully.");
      window.location.reload();
    } catch (error) {
      console.error("Delete product error:", error);
      alert(error instanceof Error ? error.message : "Failed to delete product.");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Open product actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem
          onSelect={() =>
            router.push(`/products/${encodeURIComponent(product._id)}/edit`)
          }
        >
          Edit product
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() => void handleDelete()}
        >
          Delete product
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export const columns: ColumnDef<Product>[] = [
  {
    id: "image",
    header: "Image",
    cell: ({ row }) => {
      const product = row.original;
      const image = product.image || product.images?.[0];

      return image ? (
        <Image
          src={image}
          alt={product.name}
          width={48}
          height={48}
          className="h-12 w-12 rounded-md object-cover"
        />
      ) : (
        <div className="flex h-12 w-12 items-center justify-center rounded-md bg-muted">
          <Package className="h-5 w-5 text-muted-foreground" />
        </div>
      );
    },
  },
  {
    accessorKey: "name",
    header: "Product",
    cell: ({ row }) => (
      <div className="min-w-[140px]">
        <p className="font-medium">{row.original.name}</p>
        <p className="max-w-[260px] truncate text-xs text-muted-foreground">
          {row.original.description}
        </p>
      </div>
    ),
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => (
      <span className="whitespace-nowrap font-medium">
        {row.original.price.toLocaleString("fr-FR")} DA
      </span>
    ),
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => row.original.category || "—",
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => (
      <span className="tabular-nums">{row.original.stock}</span>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) =>
      row.original.createdAt
        ? new Date(row.original.createdAt).toLocaleDateString("fr-FR")
        : "—",
  },
  {
    id: "actions",
    enableSorting: false,
    enableHiding: false,
    cell: ({ row }) => <ProductActions product={row.original} />,
  },
];
