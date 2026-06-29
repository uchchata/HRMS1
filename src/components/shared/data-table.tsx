import { ArrowDownAZ, ArrowUpAZ, Download, Eye, Search } from "lucide-react"
import { ReactNode, useMemo, useState } from "react"
import { toast } from "sonner"

import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface DataColumn<T> {
  key: string
  header: string
  cell: (row: T) => ReactNode
  accessor?: (row: T) => string | number
}

interface DataTableProps<T extends { id: string }> {
  data: T[]
  columns: DataColumn<T>[]
  searchKeys: Array<keyof T>
  searchPlaceholder?: string
  statusKey?: keyof T
  emptyMessage?: string
  pageSize?: number
}

export function DataTable<T extends { id: string }>({
  data,
  columns,
  searchKeys,
  searchPlaceholder = "Search records",
  statusKey,
  emptyMessage = "No records available.",
  pageSize = 5,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<string[]>([])
  const [sortKey, setSortKey] = useState(columns[0]?.key)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")
  const [statusFilter, setStatusFilter] = useState("All")
  const [visibleColumns, setVisibleColumns] = useState<Record<string, boolean>>(
    Object.fromEntries(columns.map((column) => [column.key, true])),
  )

  const statuses = useMemo(() => {
    if (!statusKey) return ["All"]
    return ["All", ...new Set(data.map((item) => String(item[statusKey])))]
  }, [data, statusKey])

  const filtered = useMemo(() => {
    const queried = data.filter((item) => {
      const matchesSearch = searchKeys.some((key) =>
        String(item[key]).toLowerCase().includes(search.toLowerCase()),
      )
      const matchesStatus = !statusKey || statusFilter === "All" || String(item[statusKey]) === statusFilter
      return matchesSearch && matchesStatus
    })

    const activeColumn = columns.find((column) => column.key === sortKey)
    if (!activeColumn) return queried

    return [...queried].sort((a, b) => {
      const left = activeColumn.accessor ? activeColumn.accessor(a) : String(activeColumn.cell(a))
      const right = activeColumn.accessor ? activeColumn.accessor(b) : String(activeColumn.cell(b))
      const comparison = String(left).localeCompare(String(right), undefined, { numeric: true })
      return sortDirection === "asc" ? comparison : -comparison
    })
  }, [columns, data, search, searchKeys, sortDirection, sortKey, statusFilter, statusKey])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pagedRows = filtered.slice((page - 1) * pageSize, page * pageSize)

  const allVisibleIds = pagedRows.map((row) => row.id)
  const allSelectedOnPage = allVisibleIds.length > 0 && allVisibleIds.every((id) => selected.includes(id))

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((value) => (value === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(key)
    setSortDirection("asc")
  }

  const activeColumns = columns.filter((column) => visibleColumns[column.key])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <Input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder={searchPlaceholder} className="pl-9" />
          </div>
          {statusKey ? (
            <select
              value={statusFilter}
              onChange={(event) => { setStatusFilter(event.target.value); setPage(1) }}
              className="h-10 rounded-[8px] border border-[var(--border-input)] bg-white px-3 text-sm text-[var(--text-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Eye className="h-4 w-4" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {columns.map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.key}
                  checked={visibleColumns[column.key]}
                  onCheckedChange={(checked) =>
                    setVisibleColumns((current) => ({ ...current, [column.key]: Boolean(checked) }))
                  }
                >
                  {column.header}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" onClick={() => toast.info("Excel export prepared for this dataset.") }>
            <Download className="h-4 w-4" />
            Excel
          </Button>
          <Button variant="outline" onClick={() => toast.info("PDF export prepared for this dataset.") }>
            <Download className="h-4 w-4" />
            PDF
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-[8px] border border-[var(--border-subtle)]">
        <div className="max-h-[430px] overflow-auto">
          <table className="w-full min-w-[840px] border-collapse">
            <thead className="sticky top-0 z-10 bg-[var(--surface-card)]">
              <tr>
                <th className="w-10 border-b border-[var(--border-subtle)] px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  <Checkbox
                    checked={allSelectedOnPage}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelected((current) => Array.from(new Set([...current, ...allVisibleIds])))
                        return
                      }
                      setSelected((current) => current.filter((id) => !allVisibleIds.includes(id)))
                    }}
                  />
                </th>
                {activeColumns.map((column) => (
                  <th
                    key={column.key}
                    className="border-b border-[var(--border-subtle)] px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]"
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(column.key)}
                      className="inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    >
                      {column.header}
                      {sortKey === column.key ? (
                        sortDirection === "asc" ? <ArrowUpAZ className="h-3.5 w-3.5" /> : <ArrowDownAZ className="h-3.5 w-3.5" />
                      ) : null}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pagedRows.length > 0 ? (
                pagedRows.map((row, index) => {
                  const isSelected = selected.includes(row.id)
                  return (
                    <tr
                      key={row.id}
                      className={cn(
                        index % 2 === 0 ? "bg-white" : "bg-[var(--surface-muted)]/70",
                        "transition-colors hover:bg-indigo-50/50",
                        isSelected && "bg-indigo-50",
                      )}
                    >
                      <td className="border-b border-[var(--border-subtle)] px-3 py-3 align-top">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) =>
                            setSelected((current) =>
                              checked ? [...current, row.id] : current.filter((id) => id !== row.id),
                            )
                          }
                        />
                      </td>
                      {activeColumns.map((column) => (
                        <td key={column.key} className="border-b border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-strong)]">
                          {column.cell(row)}
                        </td>
                      ))}
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={activeColumns.length + 1} className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">
                    {emptyMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[var(--text-muted)]">
          {selected.length} selected · {filtered.length} total records
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
            Previous
          </Button>
          <div className="rounded-[8px] border border-[var(--border-subtle)] bg-white px-3 py-1.5 text-sm text-[var(--text-strong)]">
            Page {page} of {totalPages}
          </div>
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
