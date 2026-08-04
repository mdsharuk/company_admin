"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Input, Select, Modal } from "antd";
import {
  Edit3,
  Search,
  X,
  Plus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Trash2,
  Table2,
  Columns3,
} from "lucide-react";

export type CommonTableFilter = {
  key: string;
  label: string;
  options: Array<{ label: string; value: string }>;
};

export type CommonTableColumn<T extends Record<string, unknown>> = {
  key: keyof T | string;
  title: string;
  render?: (value: unknown, record: T) => React.ReactNode;
  editable?: boolean;
  inputType?: "text" | "select";
  options?: Array<{ label: string; value: string }>;
  widthClassName?: string;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
};

export type CommonTableProps<T extends Record<string, unknown>> = {
  title: string;
  description?: string;
  data: T[];
  columns: CommonTableColumn<T>[];
  filters?: CommonTableFilter[];
  searchPlaceholder?: string;
  addButtonLabel?: string;
  addButtonClassName?: string;
  emptyText?: string;
  pageSize?: number;
  onAdd?: () => void;
  onRowSave?: (record: T) => void;
  onRowClick?: (record: T) => void;
  searchKey?: (record: T, searchTerm: string) => boolean;
  editable?: boolean;
  onTitleChange?: (title: string) => void;
  onDescriptionChange?: (description: string) => void;
  onAddRow?: (record: T) => void;
  onDeleteRow?: (record: T) => void;
  onAddColumn?: (column: CommonTableColumn<T>) => void;
  onDeleteColumn?: (columnKey: string) => void;
  onCreateTable?: (config: {
    title: string;
    description: string;
    columns: CommonTableColumn<T>[];
  }) => void;
  showCreateTableButton?: boolean;
  createTableButtonLabel?: string;
};

type EditingCell = { rowId: string | number; columnKey: string } | null;

function getRowId<T extends Record<string, unknown>>(
  record: T,
): string | number | null {
  return (
    (record.id as string | number | undefined) ??
    (record._id as string | number | undefined) ??
    (record.key as string | number | undefined) ??
    null
  );
}

export function CommonTable<T extends Record<string, unknown>>({
  title: initialTitle,
  description: initialDescription,
  data: initialData,
  columns: initialColumns,
  filters = [],
  searchPlaceholder = "Search...",
  addButtonLabel,
  addButtonClassName,
  emptyText = "No records found.",
  pageSize: initialPageSize = 10,
  onAdd,
  onRowSave,
  onRowClick,
  searchKey,
  editable = false,
  onTitleChange,
  onDescriptionChange,
  onAddRow,
  onDeleteRow,
  onAddColumn,
  onDeleteColumn,
  onCreateTable,
  showCreateTableButton = false,
  createTableButtonLabel = "Create Table",
}: CommonTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const [editingCell, setEditingCell] = useState<EditingCell>(null);
  const [cellDraftValue, setCellDraftValue] = useState<string>("");
  const cellInputRef = useRef<HTMLInputElement | null>(null);

  const [localTitle, setLocalTitle] = useState(initialTitle);
  const [localDescription, setLocalDescription] = useState(
    initialDescription ?? "",
  );
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [draftTitle, setDraftTitle] = useState(initialTitle);
  const [draftDescription, setDraftDescription] = useState(
    initialDescription ?? "",
  );

  const [localData, setLocalData] = useState<T[]>(initialData);
  const [localColumns, setLocalColumns] =
    useState<CommonTableColumn<T>[]>(initialColumns);
  const [newRowIdCounter, setNewRowIdCounter] = useState(() => Date.now());

  const [showAddColumnModal, setShowAddColumnModal] = useState(false);
  const [newColumnDraft, setNewColumnDraft] = useState({
    key: "",
    title: "",
    inputType: "text" as "text" | "select",
  });

  const [showCreateTableModal, setShowCreateTableModal] = useState(false);
  const [createTableDraft, setCreateTableDraft] = useState({
    title: "",
    description: "",
    columns: [] as Array<{
      key: string;
      title: string;
      inputType: "text" | "select";
    }>,
  });

  useEffect(() => {
    setLocalData(initialData);
  }, [initialData]);
  // Only sync columns on mount, not on every prop change (internal edits would be overwritten)
  const columnsSyncedRef = useRef(false);
  useEffect(() => {
    if (!columnsSyncedRef.current) {
      setLocalColumns(initialColumns);
      columnsSyncedRef.current = true;
    }
  }, [initialColumns]);
  useEffect(() => {
    setLocalTitle(initialTitle);
    setDraftTitle(initialTitle);
  }, [initialTitle]);
  useEffect(() => {
    setLocalDescription(initialDescription ?? "");
    setDraftDescription(initialDescription ?? "");
  }, [initialDescription]);
  useEffect(() => {
    if (editingCell && cellInputRef.current) {
      cellInputRef.current.focus();
      cellInputRef.current.select();
    }
  }, [editingCell]);

  const effectiveData = localData;
  const effectiveColumns = localColumns;

  const isCellEditing = (rowId: string | number | null, columnKey: string) =>
    editingCell?.rowId === rowId && editingCell?.columnKey === columnKey;

  const startCellEdit = (
    rowId: string | number,
    columnKey: string,
    currentValue: unknown,
  ) => {
    setEditingCell({ rowId, columnKey });
    setCellDraftValue(String(currentValue ?? ""));
  };

  const saveCellEdit = () => {
    if (!editingCell) return;
    const { rowId, columnKey } = editingCell;
    setLocalData((prev) =>
      prev.map((row) => {
        if (getRowId(row) !== rowId) return row;
        return { ...row, [columnKey]: cellDraftValue } as T;
      }),
    );
    const updatedRecord = effectiveData.find((r) => getRowId(r) === rowId);
    if (updatedRecord)
      onRowSave?.({ ...updatedRecord, [columnKey]: cellDraftValue } as T);
    setEditingCell(null);
    setCellDraftValue("");
  };

  const cancelCellEdit = () => {
    setEditingCell(null);
    setCellDraftValue("");
  };

  const saveTitle = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== localTitle) {
      setLocalTitle(trimmed);
      onTitleChange?.(trimmed);
    } else {
      setDraftTitle(localTitle);
    }
    setIsEditingTitle(false);
  };

  const saveDescription = () => {
    const trimmed = draftDescription.trim();
    if (trimmed !== localDescription) {
      setLocalDescription(trimmed);
      onDescriptionChange?.(trimmed);
    } else {
      setDraftDescription(localDescription);
    }
    setIsEditingDescription(false);
  };

  const handleAddRow = () => {
    const newRow = { id: newRowIdCounter } as Record<string, unknown>;
    effectiveColumns.forEach((col) => {
      newRow[String(col.key)] = "";
    });
    const record = newRow as T;
    setLocalData((prev) => [...prev, record]);
    setNewRowIdCounter((prev) => prev + 1);
    const firstEditable = effectiveColumns.find((c) => c.editable);
    if (firstEditable)
      startCellEdit(newRowIdCounter, String(firstEditable.key), "");
    onAddRow?.(record);
  };

  const handleDeleteRow = (record: T) => {
    if (!window.confirm("Delete this row?")) return;
    setLocalData((prev) =>
      prev.filter((r) => getRowId(r) !== getRowId(record)),
    );
    onDeleteRow?.(record);
  };

  const handleAddColumn = () => {
    const key = newColumnDraft.key.trim();
    const colTitle = newColumnDraft.title.trim();
    if (!key || !colTitle) return;
    if (effectiveColumns.some((c) => String(c.key) === key)) {
      window.alert("A column with this key already exists.");
      return;
    }
    const newCol: CommonTableColumn<T> = {
      key,
      title: colTitle,
      editable: true,
      inputType: newColumnDraft.inputType,
    };
    setLocalColumns((prev) => [...prev, newCol]);
    setLocalData((prev) => prev.map((row) => ({ ...row, [key]: "" }) as T));
    onAddColumn?.(newCol);
    setNewColumnDraft({ key: "", title: "", inputType: "text" });
    setShowAddColumnModal(false);
  };

  const handleDeleteColumn = (columnKey: string) => {
    const col = effectiveColumns.find((c) => String(c.key) === columnKey);
    if (!window.confirm(`Delete column "${col?.title ?? columnKey}"?`)) return;
    setLocalColumns((prev) => prev.filter((c) => String(c.key) !== columnKey));
    setLocalData((prev) =>
      prev.map((row) => {
        const copy = { ...row } as Record<string, unknown>;
        delete copy[columnKey];
        return copy as T;
      }),
    );
    onDeleteColumn?.(columnKey);
  };

  const handleAddCreateTableColumn = () => {
    setCreateTableDraft((prev) => ({
      ...prev,
      columns: [...prev.columns, { key: "", title: "", inputType: "text" }],
    }));
  };

  const updateCreateTableColumn = (
    index: number,
    field: "key" | "title" | "inputType",
    value: string,
  ) => {
    setCreateTableDraft((prev) => ({
      ...prev,
      columns: prev.columns.map((col, i) =>
        i === index ? { ...col, [field]: value } : col,
      ),
    }));
  };

  const removeCreateTableColumn = (index: number) => {
    setCreateTableDraft((prev) => ({
      ...prev,
      columns: prev.columns.filter((_, i) => i !== index),
    }));
  };

  const handleCreateTable = () => {
    const t = createTableDraft.title.trim();
    if (!t || createTableDraft.columns.length === 0) return;
    const builtColumns: CommonTableColumn<T>[] = createTableDraft.columns
      .filter((c) => c.key.trim() && c.title.trim())
      .map((c) => ({
        key: c.key.trim(),
        title: c.title.trim(),
        editable: true,
        inputType: c.inputType,
      }));
    onCreateTable?.({
      title: t,
      description: createTableDraft.description.trim(),
      columns: builtColumns,
    });
    setCreateTableDraft({ title: "", description: "", columns: [] });
    setShowCreateTableModal(false);
  };

  const filteredData = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    return effectiveData.filter((record) => {
      const matchesSearch =
        normalizedSearch.length === 0
          ? true
          : searchKey
            ? searchKey(record, normalizedSearch)
            : Object.values(record).some(
                (value) =>
                  value != null &&
                  String(value).toLowerCase().includes(normalizedSearch),
              );
      const matchesFilters = filters.every((filter) => {
        const selectedValue = filterValues[filter.key];
        if (!selectedValue || selectedValue === "All") return true;
        return String(record[filter.key as keyof T]) === selectedValue;
      });
      return matchesSearch && matchesFilters;
    });
  }, [effectiveData, filters, filterValues, searchKey, searchTerm]);

  // Reset to page 1 when filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterValues]);

  // Pagination calculations
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

  // Generate page numbers to display
  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safeCurrentPage > 3) pages.push("...");
      const start = Math.max(2, safeCurrentPage - 1);
      const end = Math.min(totalPages - 1, safeCurrentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safeCurrentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="bg-white rounded-[5px] border border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.04)] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 md:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 min-w-0">
            {isEditingTitle ? (
              <Input
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onPressEnter={saveTitle}
                onBlur={saveTitle}
                autoFocus
                size="large"
                className="!text-xl !font-semibold"
              />
            ) : (
              <h2
                className={`text-lg font-semibold text-gray-900 ${editable ? "cursor-pointer hover:text-blue-600 transition-colors inline-flex items-center gap-2 group" : ""}`}
                onClick={() => {
                  if (editable) {
                    setDraftTitle(localTitle);
                    setIsEditingTitle(true);
                  }
                }}
              >
                {localTitle}
                {editable && (
                  <Edit3
                    size={14}
                    className="text-gray-300 group-hover:text-blue-400 transition-colors"
                  />
                )}
              </h2>
            )}
            {isEditingDescription ? (
              <Input
                value={draftDescription}
                onChange={(e) => setDraftDescription(e.target.value)}
                onPressEnter={saveDescription}
                onBlur={saveDescription}
                autoFocus
                className="text-sm mt-1"
              />
            ) : (
              <p
                className={`text-xs text-gray-500 mt-0.5 ${editable ? "cursor-pointer hover:text-gray-700 transition-colors" : ""}`}
                onClick={() => {
                  if (editable) {
                    setDraftDescription(localDescription);
                    setIsEditingDescription(true);
                  }
                }}
              >
                {localDescription || (editable ? "Add a description..." : "")}
              </p>
            )}
          </div>

          {/* Search and Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="!pl-3 !bg-white !w-64"
                allowClear
              />
            </div>
            {addButtonLabel && (
              <button
                onClick={onAdd}
                className={addButtonClassName || "cursor-pointer inline-flex items-center gap-1.5 bg-violet-50 hover:bg-violet-100 active:bg-violet-200 text-violet-700 border border-violet-200 hover:border-violet-300 px-4 py-2 rounded-lg text-sm font-medium transition-all"}
              >
                <Plus size={16} strokeWidth={2} />
                {addButtonLabel}
              </button>
            )}
            {editable && (
              <>
                <button
                  onClick={handleAddRow}
                  className="cursor-pointer inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 active:bg-emerald-200 text-emerald-700 border border-emerald-200 hover:border-emerald-300 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  <Plus size={16} strokeWidth={2} />
                  Add Row
                </button>
                <button
                  onClick={() => setShowAddColumnModal(true)}
                  className="cursor-pointer inline-flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-slate-700 border border-slate-200 hover:border-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  <Columns3 size={15} />
                  Add Column
                </button>
              </>
            )}
            {showCreateTableButton && (
              <button
                onClick={() => setShowCreateTableModal(true)}
                className="cursor-pointer inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 border border-blue-200 hover:border-blue-300 px-4 py-2 rounded-lg text-sm font-medium transition-all"
              >
                <Table2 size={15} />
                {createTableButtonLabel}
              </button>
            )}
          </div>
        </div>
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {filters.map((filter) => (
              <Select
                key={filter.key}
                value={filterValues[filter.key] ?? "All"}
                onChange={(value) =>
                  setFilterValues((current) => ({
                    ...current,
                    [filter.key]: value,
                  }))
                }
                options={[
                  { label: `All ${filter.label}`, value: "All" },
                  ...filter.options,
                ]}
                suffixIcon={<ChevronDown size={14} className="text-gray-400" />}
                className="!min-w-[150px]"
              />
            ))}
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {effectiveColumns.map((column) => {
                const hideClass = column.hideOnMobile
                  ? "hidden md:table-cell"
                  : column.hideOnTablet
                    ? "hidden lg:table-cell"
                    : "";
                return (
                  <th
                    key={String(column.key)}
                    className={`px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider ${column.widthClassName ?? ""} ${hideClass}`}
                  >
                    <div className="flex items-center gap-1.5 group">
                      <span>{column.title}</span>
                      {editable && (
                        <button
                          onClick={() => handleDeleteColumn(String(column.key))}
                          className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all p-0.5 rounded"
                          title={`Delete "${column.title}"`}
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>
                  </th>
                );
              })}
              {editable && <th className="px-4 py-3 w-12" />}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginatedData.length > 0 ? (
              paginatedData.map((record, index) => {
                const rowId = getRowId(record);
                return (
                  <tr
                    key={String(rowId ?? index)}
                    className={`group hover:bg-gray-50/60 transition-colors ${onRowClick ? "cursor-pointer" : ""}`}
                    onClick={() => onRowClick?.(record)}
                  >
                    {effectiveColumns.map((column) => {
                      const colKey = String(column.key);
                      const value = record[column.key as keyof T];
                      const editing =
                        editable &&
                        column.editable &&
                        rowId !== null &&
                        isCellEditing(rowId, colKey);
                      const hideClass = column.hideOnMobile
                        ? "hidden md:table-cell"
                        : column.hideOnTablet
                          ? "hidden lg:table-cell"
                          : "";

                      if (editing) {
                        return (
                          <td
                            key={colKey}
                            className={`px-4 py-3 bg-blue-50/80 ring-2 ring-inset ring-blue-200 rounded-lg relative z-10 ${hideClass}`}
                          >
                            {column.inputType === "select" ? (
                              <Select
                                value={cellDraftValue || undefined}
                                onChange={(val) => {
                                  setCellDraftValue(val);
                                  if (editingCell) {
                                    setLocalData((prev) =>
                                      prev.map((r) => {
                                        if (getRowId(r) !== editingCell.rowId)
                                          return r;
                                        return {
                                          ...r,
                                          [editingCell.columnKey]: val,
                                        } as T;
                                      }),
                                    );
                                    const rec = effectiveData.find(
                                      (r) => getRowId(r) === editingCell.rowId,
                                    );
                                    if (rec)
                                      onRowSave?.({
                                        ...rec,
                                        [editingCell.columnKey]: val,
                                      } as T);
                                    setEditingCell(null);
                                    setCellDraftValue("");
                                  }
                                }}
                                onBlur={cancelCellEdit}
                                options={column.options ?? []}
                                className="w-full"
                                autoFocus
                                defaultOpen
                              />
                            ) : (
                              <Input
                                ref={cellInputRef as never}
                                value={cellDraftValue}
                                onChange={(e) =>
                                  setCellDraftValue(e.target.value)
                                }
                                onPressEnter={saveCellEdit}
                                onBlur={saveCellEdit}
                                onKeyDown={(e) => {
                                  if (e.key === "Escape") cancelCellEdit();
                                }}
                                className="!bg-white"
                                autoFocus
                              />
                            )}
                          </td>
                        );
                      }

                      return (
                        <td
                          key={colKey}
                          className={`px-3 py-3 text-sm text-gray-700 ${
                            editable && column.editable
                              ? "cursor-pointer hover:bg-blue-50/40 select-none transition-colors"
                              : ""
                          } ${hideClass}`}
                          onDoubleClick={() => {
                            if (editable && column.editable && rowId !== null)
                              startCellEdit(rowId, colKey, value);
                          }}
                        >
                          {column.render
                            ? column.render(value, record)
                            : String(value ?? "")}
                        </td>
                      );
                    })}
                    {editable && (
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleDeleteRow(record)}
                          className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-all opacity-0 group-hover:opacity-100"
                          title="Delete row"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={effectiveColumns.length + (editable ? 1 : 0)}
                  className="px-4 py-12 text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                      <Table2 size={20} className="text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500 font-medium">
                      {emptyText}
                    </p>
                    <p className="text-xs text-gray-400">No data to display</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalItems > 0 && (
        <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/30 md:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Left: Info */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="hidden sm:inline">
                Showing {startIndex + 1} to{" "}
                {Math.min(startIndex + pageSize, totalItems)} of {totalItems}{" "}
                entries
              </span>
              <span className="sm:hidden">
                {startIndex + 1}-{Math.min(startIndex + pageSize, totalItems)}{" "}
                of {totalItems}
              </span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="cursor-pointer px-2 py-1 text-xs border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>

            {/* Right: Page Navigation */}
            <div className="flex items-center gap-1">
              {/* First */}
              <button
                onClick={() => setCurrentPage(1)}
                disabled={safeCurrentPage === 1}
                className="cursor-pointer p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="First page"
              >
                <ChevronsLeft size={16} />
              </button>
              {/* Prev */}
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safeCurrentPage === 1}
                className="cursor-pointer p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Page Numbers - Desktop */}
              <div className="hidden sm:flex items-center gap-1">
                {getPageNumbers().map((page, idx) =>
                  page === "..." ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 py-1 text-xs text-gray-400"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`cursor-pointer min-w-[32px] h-8 px-2 text-xs font-medium rounded-md transition-colors ${
                        safeCurrentPage === page
                          ? "border border-gray-200"
                          : "text-gray-700 hover:bg-gray-100 border border-gray-200"
                      }`}
                      style={
                        safeCurrentPage === page
                          ? { backgroundColor: "#0B3A5D", color: "#fff" }
                          : undefined
                      }
                    >
                      {page}
                    </button>
                  ),
                )}
              </div>

              {/* Page Numbers - Mobile (show current only) */}
              <span className="sm:hidden px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-md">
                {safeCurrentPage} / {totalPages}
              </span>

              {/* Next */}
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={safeCurrentPage === totalPages}
                className="cursor-pointer p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Next page"
              >
                <ChevronRight size={16} />
              </button>
              {/* Last */}
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={safeCurrentPage === totalPages}
                className="cursor-pointer p-1.5 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                title="Last page"
              >
                <ChevronsRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {editable && (
        <div className="px-4 py-2 border-t border-gray-100 bg-gray-50/30 md:px-6">
          <p className="text-xs text-gray-400 text-center">
            Double-click any cell to edit &middot; Enter to save &middot; Esc to
            cancel
          </p>
        </div>
      )}

      {/* Add Column Modal */}
      <Modal
        title="Add New Column"
        open={showAddColumnModal}
        onOk={handleAddColumn}
        onCancel={() => {
          setShowAddColumnModal(false);
          setNewColumnDraft({ key: "", title: "", inputType: "text" });
        }}
        okButtonProps={{
          disabled: !newColumnDraft.key.trim() || !newColumnDraft.title.trim(),
        }}
        okText="Add Column"
        className="max-w-[95vw]"
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Column Key
            </label>
            <Input
              value={newColumnDraft.key}
              onChange={(e) =>
                setNewColumnDraft((prev) => ({ ...prev, key: e.target.value }))
              }
              placeholder="e.g. email, department"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Column Title
            </label>
            <Input
              value={newColumnDraft.title}
              onChange={(e) =>
                setNewColumnDraft((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              placeholder="e.g. Email Address"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Input Type
            </label>
            <Select
              value={newColumnDraft.inputType}
              onChange={(value) =>
                setNewColumnDraft((prev) => ({ ...prev, inputType: value }))
              }
              options={[
                { label: "Text Input", value: "text" },
                { label: "Dropdown Select", value: "select" },
              ]}
              className="w-full"
            />
          </div>
        </div>
      </Modal>

      {/* Create Table Modal */}
      <Modal
        title="Create New Table"
        open={showCreateTableModal}
        onOk={handleCreateTable}
        onCancel={() => {
          setShowCreateTableModal(false);
          setCreateTableDraft({ title: "", description: "", columns: [] });
        }}
        okButtonProps={{
          disabled:
            !createTableDraft.title.trim() ||
            createTableDraft.columns.filter(
              (c) => c.key.trim() && c.title.trim(),
            ).length === 0,
        }}
        okText="Create Table"
        width={600}
        className="max-w-[95vw]"
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Table Title
            </label>
            <Input
              value={createTableDraft.title}
              onChange={(e) =>
                setCreateTableDraft((prev) => ({
                  ...prev,
                  title: e.target.value,
                }))
              }
              placeholder="e.g. Student Records"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Description
            </label>
            <Input
              value={createTableDraft.description}
              onChange={(e) =>
                setCreateTableDraft((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              placeholder="Brief description of this table"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-gray-700">
                Columns
              </label>
              <button
                type="button"
                onClick={handleAddCreateTableColumn}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors"
              >
                <Plus size={14} /> Add Column
              </button>
            </div>
            {createTableDraft.columns.length === 0 ? (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                <Columns3 size={24} className="text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-400">
                  No columns yet. Click &quot;Add Column&quot; to start building
                  your table.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {createTableDraft.columns.map((col, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg"
                  >
                    <Input
                      value={col.key}
                      onChange={(e) =>
                        updateCreateTableColumn(idx, "key", e.target.value)
                      }
                      placeholder="key"
                      className="flex-1 !bg-white"
                      size="small"
                    />
                    <Input
                      value={col.title}
                      onChange={(e) =>
                        updateCreateTableColumn(idx, "title", e.target.value)
                      }
                      placeholder="Title"
                      className="flex-1 !bg-white"
                      size="small"
                    />
                    <Select
                      value={col.inputType}
                      onChange={(value) =>
                        updateCreateTableColumn(idx, "inputType", value)
                      }
                      options={[
                        { label: "Text", value: "text" },
                        { label: "Select", value: "select" },
                      ]}
                      className="w-28"
                      size="small"
                    />
                    <button
                      type="button"
                      onClick={() => removeCreateTableColumn(idx)}
                      className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
}
