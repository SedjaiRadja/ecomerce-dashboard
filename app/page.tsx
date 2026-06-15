
import AppCharts from "../components/AppCharts";
import AppAreaCharts from "../components/AppAreaCharts";
import AppPieChart from "../components/AppPieChart";
import { CardList } from "../components/CardList";
import ToDoList from "../components/ToDoList";
import EventStats from "../components/CardTotalEvents";
async function Home() {
  const res = await fetch("http://localhost:3000/api/events", {
    cache: "no-store",
  });
  const data = await res.json();

  // normalize data
  const events = Array.isArray(data) ? data : data.events || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppCharts />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        <EventStats totalEvents={events.length} />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="Latest Events" />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        <AppPieChart events={events} />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppAreaCharts />
      </div>

      <div className="bg-primary-foreground p-4 rounded-lg">
        hi
      </div>
    </div>
  );
}

export default Home;
