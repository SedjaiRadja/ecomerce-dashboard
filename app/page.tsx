import AppCharts from "../components/AppCharts";
import AppAreaCharts from "../components/AppAreaCharts";
import AppPieChart from "../components/AppPieChart";
import { CardList } from "../components/CardList";
import TotalEvents from "../components/CardTotalEvents";

async function Home() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/events`, {
    cache: "no-store",
  });

  const data = await res.json();

  const events = Array.isArray(data) ? data : data.events || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppCharts />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        <TotalEvents totalEvents={events.length} />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="Latest Events" events={events} />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">hi</div>
    </div>
  );
}

export default Home;
