"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),

  slug: z.string().optional(),

  icon: z.string().optional(),

  color: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function CategoryForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      name: "",
      slug: "",
      icon: "",
      color: "#6366f1",
    },
  });

  async function onSubmit(values: FormValues) {
    const payload = {
      name: values.name,
      slug:
        values.slug || values.name.toLowerCase().trim().replace(/\s+/g, "-"),
      icon: values.icon,
      color: values.color,
    };

    const res = await fetch(
      "http://localhost:3001/api/categories",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      console.log("ERROR:", data);
      return;
    }

    console.log("SUCCESS:", data);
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

      <Button type="submit">Add Category</Button>
    </form>
  );
}
