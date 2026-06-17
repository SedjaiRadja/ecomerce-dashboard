"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Category } from "./types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  category?: Category | null;
  onSuccess?: () => void;
};

export default function CategoryForm({ category, onSuccess }: Props) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      slug: "",
      icon: "",
      color: "#6366f1",
    },
  });

  // fill form when editing
  useEffect(() => {
    if (category) {
      form.reset({
        name: category.name || "",
        slug: category.slug || "",
        icon: category.icon || "",
        color: category.color || "#6366f1",
      });
    }
  }, [category]);

  async function onSubmit(values: FormValues) {
    try {
      const payload = {
        name: values.name,
        slug:
          values.slug || values.name.toLowerCase().trim().replace(/\s+/g, "-"),
        icon: values.icon,
        color: values.color,
      };

      const url = category?._id
        ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/${category._id}`
        : `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories`;

      const method = category?._id ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const text = await res.text();

      let data;
      try {
        data = text ? JSON.parse(text) : null;
      } catch (e) {
        console.error("JSON Parse Error:", e);
        return;
      }

      if (!res.ok) {
        console.error("API Error:", data);
        return;
      }

      console.log("SUCCESS:", data);

      form.reset();
      window.location.reload();

      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 m-2">
      <div>
        <label>Name</label>
        <Input {...form.register("name")} />
      </div>

      <div>
        <label>Slug</label>
        <Input
          placeholder="leave empty for auto generation"
          {...form.register("slug")}
        />
      </div>

      <div>
        <label>Icon</label>
        <Input placeholder="🤖" {...form.register("icon")} />
      </div>

      <div>
        <label>Color</label>
        <Input type="color" {...form.register("color")} />
      </div>

      <Button type="submit">
        {category ? "Update Category" : "Add Category"}
      </Button>
    </form>
  );
}
