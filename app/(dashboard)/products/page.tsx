import Link from "next/link";

import { Button } from "@/components/ui/button";
import { fetchBackendApi } from "@/lib/backend-api";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { isProductArray, type Product } from "./types";

type ProductPageResponse = {
  products: Product[];
  totalPages?: number;
};

function isProductPageResponse(
  value: unknown,
): value is ProductPageResponse {
  if (typeof value !== "object" || value === null || !("products" in value)) {
    return false;
  }

  return (
    isProductArray(value.products) &&
    (!("totalPages" in value) ||
      typeof value.totalPages === "number")
  );
}

async function getProductPage(page: number): Promise<ProductPageResponse> {
  const response = await fetchBackendApi(
    `/api/products?page=${page}&limit=100`,
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Failed to fetch products: ${response.status} - ${message}`);
  }

  const data: unknown = await response.json();

  if (isProductArray(data)) {
    return { products: data, totalPages: 1 };
  }

  if (!isProductPageResponse(data)) {
    throw new Error("The products API returned an unexpected response.");
  }

  return data;
}

async function getProducts(): Promise<Product[]> {
  const firstPage = await getProductPage(1);
  const products = [...firstPage.products];
  const totalPages = firstPage.totalPages ?? 1;

  if (!Number.isInteger(totalPages) || totalPages < 1) {
    throw new Error("The products API returned an invalid page count.");
  }

  for (let page = 2; page <= totalPages; page += 1) {
    const nextPage = await getProductPage(page);
    products.push(...nextPage.products);
  }

  return products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Gestion des produits</p>
          <h1 className="text-2xl font-bold">Products ({products.length})</h1>
        </div>

        <Button asChild>
          <Link href="/products/new">Add New Product</Link>
        </Button>
      </div>

      <DataTable columns={columns} data={products} />
    </div>
  );
}
