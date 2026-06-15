"use client";

import { useEffect, useState } from "react";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import CategoryForm from "../../components/ui/forms/form-category";
import { Button } from "../../components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
type Category = {
  _id: string;
  name: string;
  slug?: string;
  icon?: string;
  color?: string;
  createdAt?: string;
};

export default function CategoryPage() {
  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");

        const result = await res.json();

        // support both formats: [] OR {categories: []}
        const categories = Array.isArray(result)
          ? result
          : result.categories || [];

        setData(categories);
      } catch (err) {
        console.error("Failed to load categories:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categories ({data.length})</h1>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Add Category</Button>
          </SheetTrigger>

          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Add Category</SheetTitle>
            </SheetHeader>

            <CategoryForm />
          </SheetContent>
        </Sheet>
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : (
        <DataTable columns={columns} data={data} />
      )}
    </div>
  );
}
