"use client"

import { cn } from "@/lib/utils"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"

export type Event = {
  _id: string
  title: string
  category: string
  location: string
  date: string
  time: string
  organizer: string
  mode: "online" | "offline" | "hybrid"
}

export const columns: ColumnDef<Event>[] = [
  {
    id: "select",
    enableSorting: false,
    enableHiding: false,

    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() ? true : false)
        }
        onCheckedChange={(value) =>
          table.toggleAllPageRowsSelected(!!value)
        }
        aria-label="Select all"
      />
    ),

    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) =>
          row.toggleSelected(!!value)
        }
        aria-label="Select row"
      />
    ),
  },

  {
    accessorKey: "title",
    header: "Title",
  },

  {
    accessorKey: "category",
    header: "Category",
  },

  {
    accessorKey: "location",
    header: "Location",
  },

  {
    accessorKey: "date",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() =>
          column.toggleSorting(column.getIsSorted() === "asc")
        }
      >
        Date
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },

  {
    accessorKey: "time",
    header: "Time",
  },

  {
    accessorKey: "organizer",
    header: "Organizer",
  },

  {
    accessorKey: "mode",
    header: "Mode",
    cell: ({ row }) => {
      const mode = row.getValue("mode") as Event["mode"]

      return (
        <div
          className={cn(
            "px-2 py-1 rounded-md w-max text-xs",
            mode === "online" && "bg-green-500/30",
            mode === "offline" && "bg-blue-500/30",
            mode === "hybrid" && "bg-orange-500/30"
          )}
        >
          {mode}
        </div>
      )
    },
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const event = row.original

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
              onClick={() =>
                navigator.clipboard.writeText(event._id)
              }
            >
              Copy Event ID
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem>View Event</DropdownMenuItem>
            <DropdownMenuItem>Edit Event</DropdownMenuItem>

            <DropdownMenuSeparator />
            
            <DropdownMenuItem variant="destructive">
              Delete Event
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]