"use client";

import React, { useMemo } from "react";
import { Download, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { BarChart, type BarChartData } from "@/modules/@common/bar-chart";
import { mockInvoices, mockExpenses } from "@/data/accounts-payments.data";

type MonthlyRow = {
  id: string;
  month: string;
  revenue: number;
  expenses: number;
  netProfit: number;
  margin: number;
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

const monthlyRevenue = [4200, 5100, 4800, 6200, 5500, 7100, 7890];
const monthlyExpenses = [3100, 3800, 3200, 4500, 3900, 4800, 5577];

export default function ProfitLossReport() {
  const totalRevenue = monthlyRevenue.reduce((a, b) => a + b, 0);
  const totalExpenses = monthlyExpenses.reduce((a, b) => a + b, 0);
  const netProfit = totalRevenue - totalExpenses;
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  const monthlyData = useMemo(() => {
    return months.map((month, i) => ({
      id: `pl-${i}`,
      month,
      revenue: monthlyRevenue[i],
      expenses: monthlyExpenses[i],
      netProfit: monthlyRevenue[i] - monthlyExpenses[i],
      margin:
        monthlyRevenue[i] > 0
          ? ((monthlyRevenue[i] - monthlyExpenses[i]) / monthlyRevenue[i]) * 100
          : 0,
    }));
  }, []);

  const chartData: BarChartData[] = months.map((month, i) => ({
    label: month,
    values: [monthlyRevenue[i], monthlyExpenses[i]],
  }));

  const columns: CommonTableColumn<MonthlyRow>[] = [
    { key: "month", title: "Month" },
    {
      key: "revenue",
      title: "Revenue",
      render: (_, r) => (
        <span className="text-emerald-600 font-medium">
          ${r.revenue.toLocaleString()}
        </span>
      ),
    },
    {
      key: "expenses",
      title: "Expenses",
      render: (_, r) => (
        <span className="text-red-600 font-medium">
          ${r.expenses.toLocaleString()}
        </span>
      ),
    },
    {
      key: "netProfit",
      title: "Net Profit",
      render: (_, r) => (
        <span
          className={r.netProfit >= 0 ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}
        >
          ${r.netProfit.toLocaleString()}
        </span>
      ),
    },
    {
      key: "margin",
      title: "Margin (%)",
      render: (_, r) => (
        <span
          className={r.margin >= 0 ? "text-emerald-600 font-medium" : "text-red-600 font-medium"}
        >
          {r.margin.toFixed(1)}%
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-900">
          Profit &amp; Loss Summary
        </h2>
        <button className="border border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 hover:text-gray-800 px-4 py-2 text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer">
          <Download size={16} />
          Export
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-emerald-600">
              ${totalRevenue.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-red-600">
              ${totalExpenses.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Net Profit</p>
            <p
              className={`text-2xl font-bold ${netProfit >= 0 ? "text-emerald-600" : "text-red-600"}`}
            >
              ${netProfit.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Profit Margin</p>
            <p
              className={`text-2xl font-bold ${profitMargin >= 0 ? "text-emerald-600" : "text-red-600"}`}
            >
              {profitMargin.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Monthly Comparison
        </h3>
        <BarChart
          data={chartData}
          colors={["bg-blue-500", "bg-red-400"]}
          labels={["Revenue", "Expenses"]}
        />
      </div>

      <CommonTable<MonthlyRow>
        title="Monthly Breakdown"
        description="Revenue vs expenses by month"
        data={monthlyData}
        columns={columns}
        pageSize={12}
      />
    </div>
  );
}
