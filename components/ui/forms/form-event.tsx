"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  title: z.string().min(2, "Title is required"),

  category: z.string().min(1, "Category is required"),

  description: z.string().min(10, "Description is required"),

  overview: z.string().min(10, "Overview is required"),

  venue: z.string().min(2, "Venue is required"),

  location: z.string().min(2, "Location is required"),

  date: z.string().min(1, "Date is required"),

  time: z.string().min(1, "Time is required"),

  organizer: z.string().min(2, "Organizer is required"),

  agenda: z.string().min(2, "Agenda is required"),

  tags: z.string().min(2, "Tags are required"),

  mode: z.enum(["online", "offline", "hybrid"]),
});

type FormValues = z.infer<typeof formSchema>;
type Category = {
  _id: string;
  name: string;
};
type EventData = {
  _id?: string;
  title?: string;
  category?: string;
  description?: string;
  overview?: string;
  venue?: string;
  location?: string;
  date?: string;
  time?: string;
  organizer?: string;
  agenda?: string[];
  tags?: string[];
  mode?: "online" | "offline" | "hybrid";
};

type Props = {
  event?: EventData | null;
  onSuccess?: () => void;
};
export default function EventForm({
  event,
  onSuccess,
}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),

    defaultValues: {
      title: "",
      category: "",
      description: "",
      overview: "",
      venue: "",
      location: "",
      date: "",
      time: "",
      organizer: "",
      agenda: "",
      tags: "",
      mode: "offline",
    },
  });
  useEffect(() => {
  if (!event) return;

  form.reset({
    title: event.title || "",
    category: event.category || "",
    description: event.description || "",
    overview: event.overview || "",
    venue: event.venue || "",
    location: event.location || "",
    date: event.date || "",
    time: event.time || "",
    organizer: event.organizer || "",
    agenda: event.agenda?.join("\n") || "",
    tags: event.tags?.join(", ") || "",
    mode: event.mode || "offline",
  });
}, [event, form]);
  // ✅ fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        setCategories(data.categories);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };

    fetchCategories();
  }, []);
  async function onSubmit(values: FormValues) {
    const payload = {
      ...values,

      agenda: values.agenda.split("\n").filter(Boolean),

      tags: values.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

try {
  const url = event?._id
    ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/events/${event._id}`
    : `${process.env.NEXT_PUBLIC_BASE_URL}/api/events`;

  const method = event?._id ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed");
  }

  onSuccess?.();
} catch (error) {
  console.error(error);
}  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 m-2">
      <div>
        <label>Title</label>
        <Input {...form.register("title")} />
      </div>

      <div>
        <label>Category</label>

        <select
          {...form.register("category")}
          className="w-full border rounded-md h-10 px-3"
        >
          <option value="">Select category</option>

          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Description</label>
        <textarea
          className="w-full border rounded-md p-2"
          rows={4}
          {...form.register("description")}
        />
      </div>

      <div>
        <label>Overview</label>
        <textarea
          className="w-full border rounded-md p-2"
          rows={3}
          {...form.register("overview")}
        />
      </div>

      <div>
        <label>Venue</label>
        <Input {...form.register("venue")} />
      </div>

      <div>
        <label>Location</label>
        <Input {...form.register("location")} />
      </div>

      <div>
        <label>Date</label>
        <Input type="date" {...form.register("date")} />
      </div>

      <div>
        <label>Time</label>
        <Input type="time" {...form.register("time")} />
      </div>

      <div>
        <label>Organizer</label>
        <Input {...form.register("organizer")} />
      </div>

      <div>
        <label>Agenda</label>
        <textarea
          rows={4}
          className="w-full border rounded-md p-2"
          placeholder={`Introduction
Workshop
Networking`}
          {...form.register("agenda")}
        />
      </div>

      <div>
        <label>Tags</label>
        <Input placeholder="AI, React, Next.js" {...form.register("tags")} />
      </div>

      <div>
        <label>Mode</label>

        <select
          {...form.register("mode")}
          className="w-full border rounded-md h-10 px-3"
        >
          <option value="online">Online</option>
          <option value="offline">Offline</option>
          <option value="hybrid">Hybrid</option>
        </select>
      </div>

<Button type="submit">
  {event ? "Update Event" : "Add Event"}
</Button>    </form>
  );
}
