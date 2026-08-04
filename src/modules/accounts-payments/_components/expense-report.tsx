"use client";

import React, { useMemo, useState } from "react";
import { Select } from "antd";
import { Download, Receipt, TrendingUp, Calculator } from "lucide-react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { BarChart, type BarChartData } from "@/modules/@common/bar-chart";
import { mockExpenses } from "@/data/accounts-payments.data";
import type { Expense } from "@/types/accounts-payments.types";

export default function ExpenseReport() {
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(mockExpenses.map((e) => e.category))).sort(),
    [],
  );

  const filteredExpenses = useMemo(() => {
    let data = mockExpenses;
    if (categoryFilter !== "All") {
      data = data.filter((e) => e.category === categoryFilter);
    }
    if (fromDate) data = data.filter((e) => e.date >= fromDate);
    if (toDate) data = data.filter((e) => e.date <= toDate);
    return data;
  }, [categoryFilter, fromDate, toDate]);

  const totalExpenses = filteredExpenses.reduce((s, e) => s + e.amount, 0);

  const categoryTotals = useMemo(() => {
    const map = new Map<string, number>();
    filteredExpenses.forEach((e) => {
      map.set(e.category, (map.get(e.category) || 0) + e.amount);
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [filteredExpenses]);

  const highestCategory = categoryTotals[0] || ["—", 0];
  const avgMonthly = totalExpenses / 3;

  const chartData: BarChartData[] = categoryTotals.map(([cat, amt]) => ({
    label: cat.length > 10 ? cat.slice(0, 10) + "…" : cat,
    values: [amt],
  }));

  const columns: CommonTableColumn<Expense>[] = [
    { key: "description", title: "Description" },
    { key: "category", title: "Category" },
    {
      key: "amount",
      title: "Amount ($)",
      render: (_, r) => r.amount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    { key: "date", title: "Date" },
    { key: "paidBy", title: "Paid By" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Category</span>
            <Select
              value={categoryFilter}
              onChange={setCategoryFilter}
              options={[
                { label: "All Categories", value: "All" },
                ...categories.map((c) => ({ label: c, value: c })),
              ]}
              className="!min-w-[170px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">From</span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">To</span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>
        <button className="border border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 hover:text-gray-800 px-4 py-2 text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer">
          <Download size={16} />
          Export
        </button>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Expenses"
          value={`$${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="+3.1%"
          up
          icon={Receipt}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          label="Highest Category"
          value={`$${highestCategory[1].toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={TrendingUp}
          color="bg-purple-50 text-purple-600"
        />
        <StatCard
          label="Avg Monthly"
          value={`$${avgMonthly.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          icon={Calculator}
          color="bg-blue-50 text-blue-600"
        />
      </StatCardGrid>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Expenses by Category
        </h3>
        <BarChart data={chartData} colors={["bg-violet-500"]} />
      </div>

      <CommonTable<Expense>
        title="Expense Details"
        description="All recorded expenses"
        data={filteredExpenses}
        columns={columns}
        searchPlaceholder="Search expenses..."
        pageSize={10}
      />
    </div>
  );
}
