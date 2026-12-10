"use client";

import { cn } from "@/lib/utils";
import { ArrowUpDown, Check, Copy, MoreHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Checkbox } from "@/components/ui/checkbox";

import type { ColumnDef } from "@tanstack/react-table";

/* =========================================================
   TYPES
========================================================= */

export type OrderProduct = {
  _id: string;
  name: string;
  image?: string;
  price: number;
};

export type OrderUser = {
  _id: string;
  name: string;
  email: string;
};

export type OrderItem = {
  product: OrderProduct | null;
  quantity: number;
  price: number;
  _id: string;
};

export type ShippingAddress = {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  wilaya: string;
  phone: string;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type Order = {
  _id: string;
  user: OrderUser | null;
  items: OrderItem[];
  totalPrice: number;
  status: OrderStatus;
  shippingAddress: ShippingAddress;
  createdAt: string;
  updatedAt: string;
};

/* =========================================================
   API
========================================================= */

/* =========================================================
   STATUS LABELS
========================================================= */

const statusLabels: Record<OrderStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <div
      className={cn(
        "w-max rounded-md px-2.5 py-1 text-xs font-medium",

        status === "pending" && "bg-yellow-500/15 text-yellow-700",

        status === "confirmed" && "bg-blue-500/15 text-blue-700",

        status === "shipped" && "bg-purple-500/15 text-purple-700",

        status === "delivered" && "bg-green-500/15 text-green-700",

        status === "cancelled" && "bg-red-500/15 text-red-700",
      )}
    >
      {statusLabels[status]}
    </div>
  );
}

/* =========================================================
   UPDATE ORDER STATUS
========================================================= */

async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  const response = await fetch(`/api/orders/${orderId}`, {
    method: "PUT",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      status,
    }),
  });

  const text = await response.text();

  console.log("UPDATE STATUS:", response.status);

  console.log("UPDATE RESPONSE:", text);

  if (!response.ok) {
    throw new Error(text || "Impossible de modifier le statut.");
  }
}

/* =========================================================
   ORDER ACTIONS
========================================================= */

function OrderActions({ order }: { order: Order }) {
  /* =======================================================
     COPY ORDER ID
  ======================================================= */

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(order._id);

      alert("ID de la commande copié.");
    } catch (error) {
      console.error("Copy order ID error:", error);

      alert("Impossible de copier l'ID.");
    }
  };

  /* =======================================================
     HANDLE UPDATE STATUS
  ======================================================= */

  const handleUpdateStatus = async (status: OrderStatus) => {
    try {
      await updateOrderStatus(order._id, status);

      alert("Statut de la commande modifié avec succès.");

      window.location.reload();
    } catch (error) {
      console.error("UpdateStatus error:", error);

      alert(
        error instanceof Error ? error.message : "Une erreur est survenue.",
      );
    }
  };

  /* =======================================================
     HANDLE CANCEL ORDER
  ======================================================= */

  const handleCancelOrder = async () => {
    try {
      const response = await fetch(
        `/api/orders/${encodeURIComponent(order._id)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: "cancelled" }),
        },
      );

      const text = await response.text();

      if (!response.ok) {
        throw new Error(text || "Impossible d'annuler la commande.");
      }

      alert("Commande annulée et stock restauré avec succès.");
      window.location.reload();
    } catch (error) {
      console.error("Cancel order error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Impossible d'annuler la commande.",
      );
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <MoreHorizontal className="h-4 w-4" />

          <span className="sr-only">Ouvrir les actions</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>

        {/* =================================================
            COPY ID
        ================================================= */}

        <DropdownMenuItem onClick={handleCopyId}>
          <Copy className="mr-2 h-4 w-4" />
          Copier l&apos;ID
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* =================================================
            UPDATE STATUS
        ================================================= */}

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Check className="mr-2 h-4 w-4" />
            Modifier le statut
          </DropdownMenuSubTrigger>

          <DropdownMenuSubContent>
            {/* PENDING */}

            <DropdownMenuItem
              disabled={
                order.status === "pending" || order.status === "cancelled"
              }
              onClick={() => handleUpdateStatus("pending")}
            >
              En attente
            </DropdownMenuItem>

            {/* CONFIRMED */}

            <DropdownMenuItem
              disabled={
                order.status === "confirmed" || order.status === "cancelled"
              }
              onClick={() => handleUpdateStatus("confirmed")}
            >
              Confirmée
            </DropdownMenuItem>

            {/* SHIPPED */}

            <DropdownMenuItem
              disabled={
                order.status === "shipped" || order.status === "cancelled"
              }
              onClick={() => handleUpdateStatus("shipped")}
            >
              Expédiée
            </DropdownMenuItem>

            {/* DELIVERED */}

            <DropdownMenuItem
              disabled={
                order.status === "delivered" || order.status === "cancelled"
              }
              onClick={() => handleUpdateStatus("delivered")}
            >
              Livrée
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            {/* CANCELLED */}

            <DropdownMenuItem
              disabled={order.status !== "pending"}
              onClick={() => handleUpdateStatus("cancelled")}
              className="text-red-600 focus:text-red-600"
            >
              Annulée
            </DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        {/* =================================================
            CANCEL ORDER
        ================================================= */}

        <DropdownMenuItem
          disabled={order.status !== "pending"}
          onClick={handleCancelOrder}
          className="text-red-600 focus:text-red-600"
        >
          Annuler la commande
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* =========================================================
   COLUMNS
========================================================= */

export const columns: ColumnDef<Order>[] = [
  /* =======================================================
     SELECT
  ======================================================= */

  {
    id: "select",

    enableSorting: false,
    enableHiding: false,

    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || table.getIsSomePageRowsSelected()
        }
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(Boolean(value))
        }
        aria-label="Sélectionner toutes les commandes"
      />
    ),

    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(Boolean(value))}
        aria-label="Sélectionner la commande"
      />
    ),
  },

  /* =======================================================
     ORDER ID
  ======================================================= */

  {
    accessorKey: "_id",

    header: "Commande",

    cell: ({ row }) => {
      const id = row.original._id;

      return <span className="font-mono text-xs">#{id.slice(-6)}</span>;
    },
  },

  /* =======================================================
     FIRST NAME
  ======================================================= */

  {
    id: "firstName",

    header: "Prénom",

    accessorFn: (row) => row.shippingAddress?.firstName || "",

    cell: ({ row }) => (
      <span className="font-medium">
        {row.original.shippingAddress.firstName}
      </span>
    ),
  },

  /* =======================================================
     LAST NAME
  ======================================================= */

  {
    id: "lastName",

    header: "Nom",

    accessorFn: (row) => row.shippingAddress?.lastName || "",

    cell: ({ row }) => (
      <span className="font-medium">
        {row.original.shippingAddress.lastName}
      </span>
    ),
  },

  /* =======================================================
     EMAIL
  ======================================================= */

  {
    id: "email",

    header: "Email",

    accessorFn: (row) => row.user?.email || "",

    cell: ({ row }) => (
      <span className="text-sm text-muted-foreground">
        {row.original.user?.email || "—"}
      </span>
    ),
  },

  /* =======================================================
     PHONE
  ======================================================= */

  {
    id: "phone",

    header: "Téléphone",

    accessorFn: (row) => row.shippingAddress?.phone || "",

    cell: ({ row }) => (
      <span className="text-sm">{row.original.shippingAddress.phone}</span>
    ),
  },

  /* =======================================================
     ADDRESS
  ======================================================= */

  {
    id: "address",

    header: "Adresse",

    accessorFn: (row) => row.shippingAddress?.street || "",

    cell: ({ row }) => {
      const address = row.original.shippingAddress;

      return (
        <div className="flex min-w-[180px] flex-col">
          <span className="font-medium">{address.street}</span>

          <span className="text-xs text-muted-foreground">
            {address.city}, {address.wilaya}
          </span>
        </div>
      );
    },
  },

  /* =======================================================
     PRODUCTS
  ======================================================= */

  {
    id: "products",

    header: "Produits",

    accessorFn: (row) =>
      row.items.map((item) => item.product?.name || "").join(" "),

    cell: ({ row }) => {
      const items = row.original.items;

      const totalQuantity = items.reduce(
        (total, item) => total + item.quantity,
        0,
      );

      return (
        <div className="flex min-w-[200px] flex-col gap-1">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-sm">
                {item.product?.name || "Produit supprimé"}
              </span>

              <span className="text-xs text-muted-foreground">
                ×{item.quantity}
              </span>
            </div>
          ))}

          <span className="mt-1 text-xs text-muted-foreground">
            Total : {totalQuantity} {totalQuantity > 1 ? "articles" : "article"}
          </span>
        </div>
      );
    },
  },

  /* =======================================================
     TOTAL
  ======================================================= */

  {
    accessorKey: "totalPrice",

    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Total
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),

    cell: ({ row }) => {
      const total = row.original.totalPrice;

      return (
        <span className="whitespace-nowrap font-medium">
          {total.toLocaleString("fr-FR")} DA
        </span>
      );
    },
  },

  /* =======================================================
     STATUS
  ======================================================= */

  {
    accessorKey: "status",

    header: "Statut",

    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },

  /* =======================================================
     DATE
  ======================================================= */

  {
    accessorKey: "createdAt",

    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Date
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),

    cell: ({ row }) => {
      const date = new Date(row.original.createdAt);

      return (
        <div className="flex flex-col">
          <span className="text-sm">{date.toLocaleDateString("fr-FR")}</span>

          <span className="text-xs text-muted-foreground">
            {date.toLocaleTimeString("fr-FR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      );
    },
  },

  /* =======================================================
     ACTIONS
  ======================================================= */

  {
    id: "actions",

    enableSorting: false,
    enableHiding: false,

    cell: ({ row }) => <OrderActions order={row.original} />,
  },
];
