"use client";

import { useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type FormData = {
  title: string;
  category: string;
};

const categories = [
  { _id: "ai", name: "AI" },
  { _id: "web", name: "Web Dev" },
  { _id: "mobile", name: "Mobile" },
];

export default function EventForm() {
  const form = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

      {/* TITLE */}
      <input
        placeholder="Event title"
        {...form.register("title")}
        className="border p-2 w-full"
      />

      {/* CATEGORY */}
      <Select
        onValueChange={(value) =>
          form.setValue("category", value)
        }
      >
        <SelectTrigger>
          <SelectValue placeholder="Select category" />
        </SelectTrigger>

        <SelectContent>
          {categories.map((c) => (
            <SelectItem key={c._id} value={c._id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button className="bg-black text-white px-4 py-2 rounded">
        Create Event
      </button>
    </form>
  );
}