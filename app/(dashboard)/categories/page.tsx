"use client";

import { useEffect, useState } from "react";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import CategoryForm from "../../../components/ui/forms/form-category";
import { Button } from "@/components/ui/button";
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

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const [open, setOpen] = useState(false);

  // ✅ fetch categories (clean version)
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/categories");
      const result = await res.json();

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

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const res = await fetch("/api/categories");
        const result = await res.json();

        const categories = Array.isArray(result)
          ? result
          : result.categories || [];

        if (!ignore) {
          setData(categories);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (!ignore) {
          setData([]);
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, []);

  // ✅ ADD
  const handleAdd = () => {
    setSelectedCategory(null);
    setOpen(true);
  };

  // ✅ EDIT
  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setOpen(true);
  };

  // ✅ AFTER CREATE / UPDATE
  const handleSuccess = async () => {
    setOpen(false);
    setSelectedCategory(null);
    await fetchCategories();
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Categories ({data.length})</h1>

        <Sheet open={open} onOpenChange={setOpen}>
          <Button onClick={handleAdd}>Add Category</Button>

          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>
                {selectedCategory ? "Edit Category" : "Add Category"}
              </SheetTitle>
            </SheetHeader>

            <CategoryForm
              category={selectedCategory}
              onSuccess={handleSuccess}
            />
          </SheetContent>
        </Sheet>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : (
        <DataTable columns={columns(handleEdit)} data={data} />
      )}
    </div>
  );
}
