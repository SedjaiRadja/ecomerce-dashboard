import { Card } from "@/components/ui/card";
import Image from "next/image";
type Event = {
  _id: string;
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
};
export async function getEvents(): Promise<Event[]> {
  const res = await fetch("http://localhost:3000/api/events", {
    cache: "no-store",
  });

  const data = await res.json();

  return Array.isArray(data) ? data : data.events || [];
}

export const CardList = async ({ title }: { title: string }) => {
  const events = await getEvents();
  const latestEvents = events.slice(0, 5);  return (
    <div>
  <h1 className="font-medium text-lg mb-6">
    {title}
  </h1>

  <div className="flex flex-col gap-3">
    {latestEvents.map((event) => (
      <Card
        key={event._id}
        className="flex flex-row items-center justify-between p-4"
      >
        {/* Left Side */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md">
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col min-w-0">
            <p className="font-medium text-sm truncate">
              {event.title}
            </p>

            <p className="text-xs text-muted-foreground truncate">
              {event.location}
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-end shrink-0">
          <p className="text-sm font-medium">
            {event.date}
          </p>

          <p className="text-xs text-muted-foreground capitalize">
            {event.mode}
          </p>
        </div>
      </Card>
    ))}
  </div>
</div>
  );
};