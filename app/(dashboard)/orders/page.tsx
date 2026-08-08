import { columns, Event } from "./columns";
import { DataTable } from "./data-table";
import { Button } from "../../../components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import EventForm from "../../../components/ui/forms/form-event";
async function getData(): Promise<Event[]> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/events`,
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch events");
  }

  const data = await res.json();

  return data.events || [];
}

export default async function EventsPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Events ({data.length})</h1>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Add Event</Button>
          </SheetTrigger>

          <SheetContent className="overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Add Event</SheetTitle>
            </SheetHeader>

            <EventForm />
          </SheetContent>
        </Sheet>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
