"use client"

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Column } from "./types/Column";
import TableCellViewer from "./TableCellViewer";

interface DataTableConfig {
  columns: Column[];
}

interface DataTableProps<TData extends Record<string, any>, TValue> {
  config: DataTableConfig
  data: TData[];
}

export function DataTable<TData extends Record<string, any>, TValue>({
  config,
  data,
}: DataTableProps<TData, TValue>) {
  const { columns } = config;

  const transformColumns: ColumnDef<TData, TValue>[] = columns.map((col) => ({
    accessorKey: col.column,
    header: col.header,
    cell: ({ row }) => {
      return <TableCellViewer item={row.original[col.column]} type={col.columnType} />
    },
  }))

  const table = useReactTable({
    data,
    columns: transformColumns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="overflow-hidden rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id} className="font-bold bg-gray-100">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export default DataTable;