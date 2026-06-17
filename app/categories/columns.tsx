import { ColumnDef } from "@tanstack/react-table";
import { Category } from "./types";

import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const columns = (
  onEdit: (category: Category) => void,
): ColumnDef<Category>[] => [
  {
    accessorKey: "name",
    header: "Name",
  },

  {
    accessorKey: "slug",
    header: "Slug",
    cell: ({ row }) => {
      return (
        <span className="text-xs text-gray-500">
          {row.original.slug || "-"}
        </span>
      );
    },
  },

  {
    accessorKey: "icon",
    header: "Icon",
    cell: ({ row }) => {
      return row.original.icon ? (
        <span className="text-lg">{row.original.icon}</span>
      ) : (
        <span className="text-gray-400">-</span>
      );
    },
  },

  {
    accessorKey: "color",
    header: "Color",
    cell: ({ row }) => {
      return (
        <div className="flex items-center gap-2">
          <div
            className="w-4 h-4 rounded-full border"
            style={{ backgroundColor: row.original.color }}
          />
          <span className="text-xs text-gray-500">{row.original.color}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => {
      return (
        <span className="text-xs text-gray-500">
          {row.original.createdAt
            ? new Date(row.original.createdAt).toLocaleDateString()
            : "-"}
        </span>
      );
    },
  },

  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const category = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>

            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(category._id)}
            >
              Copy Category ID
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => onEdit(category)}
            >
              Edit Category
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="text-red-500 focus:text-red-500"
              onClick={async () => {
                const confirmed = window.confirm("Delete this category?");

                if (!confirmed) return;

                try {
                  const res = await fetch(
                    `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/${category._id}`,
                    {
                      method: "DELETE",
                    },
                  );

                  console.log("Status:", res.status);

                  const text = await res.text();
                  console.log("Response:", text);

                  if (!res.ok) {
                    throw new Error(text);
                  }

                  alert("Category deleted successfully");
                  window.location.reload();
                } catch (error) {
                  console.error("DELETE ERROR:", error);
                  alert("Failed to delete category");
                }
              }}
            >
              Delete Category
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
