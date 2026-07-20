"use client";

import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  sortable?: boolean;
  cell?: (row: T) => React.ReactNode;
  className?: string;
  headerClassName?: string;
}

interface DataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: DataTableColumn<T>[];
  keyField?: string;
  searchPlaceholder?: string;
  searchKeys?: string[];
  actions?: (row: T) => React.ReactNode;
  loading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
  pageSize?: number;
}

function getValue<T extends Record<string, unknown>>(row: T, key: string): unknown {
  return key.split(".").reduce((obj, k) => {
    if (obj && typeof obj === "object") return (obj as Record<string, unknown>)[k];
    return undefined;
  }, row as unknown);
}

function formatCell(value: unknown): React.ReactNode {
  if (value === null || value === undefined) return <span className="text-muted-foreground/40">—</span>;
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value instanceof Date) return value.toLocaleDateString();
  if (typeof value === "object") return JSON.stringify(value).slice(0, 40);
  return String(value);
}

export function AdminDataTable<T extends Record<string, unknown>>({
  data,
  columns,
  keyField = "id",
  searchPlaceholder = "Search…",
  searchKeys,
  actions,
  loading = false,
  emptyMessage = "No items found",
  emptyDescription = "Create your first item to get started.",
  pageSize = 25,
}: DataTableProps<T>) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!search) return data;
    const q = search.toLowerCase();
    const keys = searchKeys ?? columns.map((c) => c.key);
    return data.filter((row) =>
      keys.some((key) => {
        const val = getValue(row, key);
        return val !== null && val !== undefined && String(val).toLowerCase().includes(q);
      })
    );
  }, [data, search, searchKeys, columns]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const av = getValue(a, sortKey);
      const bv = getValue(b, sortKey);
      const cmp = String(av ?? "").localeCompare(String(bv ?? ""), undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function toggleSort(key: string) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      <div className="relative max-w-xs">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder={searchPlaceholder}
          className={cn(
            "w-full rounded-lg border border-white/8 bg-white/4 py-2 pl-9 pr-3",
            "text-sm text-foreground placeholder:text-muted-foreground/60",
            "outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20",
            "transition-colors"
          )}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/6">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/6 bg-white/2">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 text-left",
                    col.headerClassName
                  )}
                >
                  {col.sortable ? (
                    <button
                      onClick={() => toggleSort(col.key)}
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {col.header}
                      {sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ChevronUp size={12} />
                        ) : (
                          <ChevronDown size={12} />
                        )
                      ) : (
                        <ArrowUpDown size={11} className="opacity-40" />
                      )}
                    </button>
                  ) : (
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {col.header}
                    </span>
                  )}
                </th>
              ))}
              {actions && (
                <th className="px-4 py-3 text-right">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Actions
                  </span>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-white/4">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3.5">
                      <div className="h-4 rounded bg-white/5 animate-pulse" />
                    </td>
                  ))}
                  {actions && (
                    <td className="px-4 py-3.5">
                      <div className="h-4 w-16 ml-auto rounded bg-white/5 animate-pulse" />
                    </td>
                  )}
                </tr>
              ))
            ) : paginated.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-4 py-16 text-center"
                >
                  <p className="text-sm font-medium text-foreground">
                    {emptyMessage}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {emptyDescription}
                  </p>
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => (
                <tr
                  key={String(getValue(row, keyField) ?? idx)}
                  className="border-b border-white/4 hover:bg-white/2 transition-colors"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn("px-4 py-3.5 text-sm", col.className)}
                    >
                      {col.cell
                        ? col.cell(row)
                        : formatCell(getValue(row, col.key))}
                    </td>
                  ))}
                  {actions && (
                    <td className="px-4 py-3.5 text-right">
                      {actions(row)}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {!loading && sorted.length > 0 && (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {sorted.length} {sorted.length === 1 ? "item" : "items"}
            {search && ` matching "${search}"`}
          </span>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded px-2 py-1 hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Prev
              </button>
              <span className="px-2">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded px-2 py-1 hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
