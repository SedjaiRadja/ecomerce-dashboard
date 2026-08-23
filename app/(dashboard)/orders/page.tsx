import { cookies } from "next/headers";
import { columns, Order } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Order[]> {
  const cookieStore = await cookies();

  const cookieHeader = cookieStore
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/orders`, {
    cache: "no-store",
    headers: {
      Cookie: cookieHeader,
    },
  });

  const text = await res.text();

  console.log("ORDERS STATUS:", res.status);
  console.log("ORDERS RESPONSE:", text);

  if (!res.ok) {
    throw new Error(`Failed to fetch orders: ${res.status} - ${text}`);
  }

  const data = JSON.parse(text);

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
