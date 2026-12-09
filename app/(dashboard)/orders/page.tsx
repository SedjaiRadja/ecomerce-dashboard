import { columns, Order } from "./columns";
import { DataTable } from "./data-table";
import { fetchBackendApi } from "@/lib/backend-api";

async function getData(): Promise<Order[]> {
  const res = await fetchBackendApi("/api/orders");

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch orders: ${res.status} - ${text}`);
  }

  const data = await res.json();

  return data.orders || [];
}

export default async function OrdersPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">Gestion des commandes</p>

        <h1 className="text-2xl font-bold">Orders ({data.length})</h1>
      </div>

      <DataTable columns={columns} data={data} />
    </div>
  );
}
