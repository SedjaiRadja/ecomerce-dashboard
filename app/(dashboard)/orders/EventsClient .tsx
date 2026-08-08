"use client";

import { useState } from "react";
import { DataTable } from "./data-table";
import { columns, type Event } from "./columns";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import EventForm from "../../../components/ui/forms/form-event";
export default function EventsClient({
  initialData,
}: {
  initialData: Event[];
}) {
  const [data, setData] = useState(initialData);

  const [open, setOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] =
    useState<Event | null>(null);

  const handleAdd = () => {
    setSelectedEvent(null);
    setOpen(true);
  };

  const handleEdit = (event: Event) => {
    setSelectedEvent(event);
    setOpen(true);
  };

  const refresh = async () => {
    const res = await fetch("/api/events");

    const result = await res.json();

    setData(result.events || []);
  };

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Events ({data.length})
        </h1>

        <Button onClick={handleAdd}>
          Add Event
        </Button>
      </div>

      <Sheet
        open={open}
        onOpenChange={(v) => {
          setOpen(v);

          if (!v) {
            setSelectedEvent(null);
          }
        }}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              {selectedEvent
                ? "Edit Event"
                : "Add Event"}
            </SheetTitle>
          </SheetHeader>

          <EventForm
            event={selectedEvent}
            onSuccess={() => {
              setOpen(false);
              setSelectedEvent(null);
              refresh();
            }}
          />
        </SheetContent>
      </Sheet>

      <DataTable
        columns={columns}
        data={data}
      />
    </div>
  );
}