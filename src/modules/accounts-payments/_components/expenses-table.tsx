"use client";

import React, { useState } from "react";
import { Button } from "antd";
import { Plus } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockExpenses } from "@/data/accounts-payments.data";
import type { Expense } from "@/types/accounts-payments.types";

type Props = { onAdd?: () => void; onEdit?: (expense: Expense) => void };

export default function ExpensesTable({ onAdd, onEdit }: Props) {
  const [search] = useState("");
  const [categoryFilter] = useState<string>("");

  const filtered = mockExpenses.filter((e) => {
    const matchSearch = !search || e.description.toLowerCase().includes(search.toLowerCase()) || e.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = !categoryFilter || e.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "description", title: "Description" },
    { key: "category", title: "Category" },
    { key: "amount", title: "Amount ($)", render: (_v, r) => { const e = r as unknown as Expense; return `$${e.amount.toFixed(2)}`; } },
    { key: "date", title: "Date" },
    { key: "paidBy", title: "Paid By" },
  ];

  const categories = [...new Set(mockExpenses.map((e) => e.category))];
  const filters: CommonTableFilter[] = [
    { key: "category", label: "Category", options: categories.map((c) => ({ label: c, value: c })) },
  ];

  return (
    <div className="space-y-4">
      <CommonTable
        title="Expenses"
        description="Track and manage all expenses"
        data={filtered as unknown as Record<string, unknown>[]}
        columns={columns}
        filters={filters}
        searchPlaceholder="Search by description or category..."
        onAdd={onAdd}
        addButtonLabel="Add Expense"
        searchKey={(r: Record<string, unknown>, term: string) => { const e = r as unknown as Expense; return e.description.toLowerCase().includes(term.toLowerCase()) || e.category.toLowerCase().includes(term.toLowerCase()); }}
      />
      <div className="flex justify-end bg-white rounded-xl border border-gray-200 p-4">
        <span className="text-sm font-semibold text-gray-900">Total: ${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
