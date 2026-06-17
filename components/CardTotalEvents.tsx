import { CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
type Props = {
  totalEvents: number;
};

const TotalEvents = async ({ totalEvents }: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">Total Events</CardTitle>

        <CalendarDays className="h-4 w-4 text-muted-foreground" />
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold">{totalEvents}</div>
        <p className="text-xs text-muted-foreground">Events in database</p>
      </CardContent>
    </Card>
  );
};
export default TotalEvents;
