"use client";

import { useState } from "react";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { Input } from "@/components/ui/input";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { Order } from "./columns";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataTable<TData, TValue>({
  columns,
  data,
}: DataTableProps<TData, TValue>) {
  const [filterValue, setFilterValue] = useState("");

  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),

    getFilteredRowModel: getFilteredRowModel(),

    state: {
      globalFilter: filterValue,
    },

    onGlobalFilterChange: setFilterValue,

    globalFilterFn: (row, _columnId, filterValue) => {
      const search = String(filterValue)
        .toLowerCase()
        .trim();

      if (!search) {
        return true;
      }

      const order = row.original as Order;

      /*
      |--------------------------------------------------------------------------
      | INFORMATIONS CLIENT
      |--------------------------------------------------------------------------
      */

      const firstName =
        order.shippingAddress?.firstName || "";

      const lastName =
        order.shippingAddress?.lastName || "";

      const customerName =
        order.user?.name || "";

      const email =
        order.user?.email || "";

      /*
      |--------------------------------------------------------------------------
      | INFORMATIONS LIVRAISON
      |--------------------------------------------------------------------------
      */

      const phone =
        order.shippingAddress?.phone || "";

      const city =
        order.shippingAddress?.city || "";

      const wilaya =
        order.shippingAddress?.wilaya || "";

      const street =
        order.shippingAddress?.street || "";

      /*
      |--------------------------------------------------------------------------
      | INFORMATIONS COMMANDE
      |--------------------------------------------------------------------------
      */

      const orderId = order._id || "";

      const status = order.status || "";

      /*
      |--------------------------------------------------------------------------
      | PRODUITS
      |--------------------------------------------------------------------------
      */

      const products =
        order.items
          ?.map(
            (item) =>
              item.product?.name || ""
          )
          .join(" ") || "";

      /*
      |--------------------------------------------------------------------------
      | TEXTE RECHERCHABLE
      |--------------------------------------------------------------------------
      */

      const searchableText = `
        ${firstName}
        ${lastName}
        ${customerName}
        ${email}
        ${phone}
        ${city}
        ${wilaya}
        ${street}
        ${orderId}
        ${status}
        ${products}
      `
        .toLowerCase()
        .trim();

      return searchableText.includes(search);
    },
  });

  return (
    <div>
      {/* SEARCH */}

      <div className="flex items-center py-4">
        <Input
          placeholder="Rechercher une commande..."
          value={filterValue}
          onChange={(e) =>
            setFilterValue(e.target.value)
          }
          className="max-w-sm"
        />
      </div>

      {/* TABLE */}

      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table
              .getHeaderGroups()
              .map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map(
                    (header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column
                                .columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    )
                  )}
                </TableRow>
              ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table
                .getRowModel()
                .rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={
                      row.getIsSelected()
                        ? "selected"
                        : undefined
                    }
                  >
                    {row
                      .getVisibleCells()
                      .map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef
                              .cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Aucune commande trouvée.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}