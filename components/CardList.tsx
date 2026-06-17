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

export const CardList = ({
  title,
  events,
}: {
  title: string;
  events: Event[];
}) => {
  const latestEvents = events.slice(0, 5);

  return (
    <div>
      <h1 className="font-medium text-lg mb-6">{title}</h1>

      <div className="flex flex-col gap-3">
        {latestEvents.map((event: Event) => (
          <Card
            key={event._id}
            className="flex flex-row items-center justify-between p-4"
          >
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
                <p className="font-medium text-sm truncate">{event.title}</p>

                <p className="text-xs text-muted-foreground truncate">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <p className="text-sm font-medium">{event.date}</p>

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
