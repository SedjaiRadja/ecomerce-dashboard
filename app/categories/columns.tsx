import { ColumnDef } from "@tanstack/react-table"
import { Category } from "./types"

export const columns: ColumnDef<Category>[] = [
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
      )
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
      )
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
          <span className="text-xs text-gray-500">
            {row.original.color}
          </span>
        </div>
      )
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
      )
    },
  },
]