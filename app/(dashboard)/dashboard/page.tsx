import AppCharts from "../../../components/AppCharts";
import AppPieChart from "../../../components/AppPieChart";
import StatsCard from "../../../components/StatsCard";
import { CardList } from "../../../components/CardList";

import { Package, FolderOpen, ShoppingCart, Users } from "lucide-react";

export default async function Home() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/dashboard`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard data");
  }

  const {
    totalProducts,
    totalCategories,
    totalOrders,
    totalUsers,
    latestOrders,
    ordersByStatus,
    ordersByMonth,
  } = await res.json();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Products"
          value={totalProducts}
          description="Products in database"
          icon={Package}
        />

        <StatsCard
          title="Categories"
          value={totalCategories}
          description="Available categories"
          icon={FolderOpen}
        />

        <StatsCard
          title="Orders"
          value={totalOrders}
          description="Total orders"
          icon={ShoppingCart}
        />

        <StatsCard
          title="Users"
          value={totalUsers}
          description="Registered users"
          icon={Users}
        />
      </div>

      <div className="bg-primary-foreground rounded-lg p-4">
        <CardList title="Latest Orders" orders={latestOrders} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="bg-primary-foreground rounded-lg p-4">
          <AppPieChart data={ordersByStatus} />
        </div>

        <div className="bg-primary-foreground rounded-lg p-4">
          <AppCharts chartData={ordersByMonth} />
        </div>
      </div>
    </div>
  );
}
