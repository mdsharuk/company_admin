"use client";

import React from "react";
import { DollarSign, TrendingUp, Calendar } from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { revenueByMonth, revenueByPlan } from "./dashboard.mock";

function MiniBarChart({ data }: { data: { month: string; amount: number; target?: number }[] }) {
  const maxAmount = Math.max(...data.map((d) => d.amount));
  return (
    <div className="flex items-end gap-1.5 h-40">
      {data.map((d, i) => {
        const height = (d.amount / maxAmount) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
              ${(d.amount / 1000).toFixed(0)}k
            </div>
            <div
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-t transition-colors cursor-pointer"
              style={{ height: `${height}%` }}
            />
            <span className="text-[10px] text-gray-400 truncate w-full text-center">{d.month.split(" ")[0]}</span>
          </div>
        );
      })}
    </div>
  );
}

export function RevenueSummary() {
  const currentMonth = revenueByMonth[revenueByMonth.length - 1];
  const previousMonth = revenueByMonth[revenueByMonth.length - 2];
  const monthlyChange = previousMonth
    ? ((currentMonth.amount - previousMonth.amount) / previousMonth.amount) * 100
    : 0;
  const totalRevenue = revenueByMonth.reduce((sum, d) => sum + d.amount, 0);

  const planColumns: CommonTableColumn<(typeof revenueByPlan)[0]>[] = [
    {
      key: "plan",
      title: "Plan",
      render: (_value, record) => (
        <span className="text-sm text-gray-700">
          {record.plan}
        </span>
      ),
    },
    {
      key: "count",
      title: "Companies",
      hideOnMobile: true,
      render: (value) => <span className="text-sm font-medium text-gray-900">{String(value)}</span>,
    },
    {
      key: "revenue",
      title: "MRR Contribution",
      hideOnMobile: true,
      render: (value) => (
        <span className="text-sm font-semibold text-gray-900">${Number(value).toLocaleString()}</span>
      ),
    },
    {
      key: "percentage",
      title: "% of Total",
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${Number(value)}%` }}
            />
          </div>
          <span className="text-sm text-gray-600">{String(value)}%</span>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-100">
              <DollarSign size={16} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-500">Current Month Revenue</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">${currentMonth.amount.toLocaleString()}</p>
          <p className={`text-xs mt-1 ${monthlyChange >= 0 ? "text-green-600" : "text-red-600"}`}>
            {monthlyChange >= 0 ? "+" : ""}
            {monthlyChange.toFixed(1)}% vs last month
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <TrendingUp size={16} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Year-to-Date Revenue</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Last 12 months</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-purple-100">
              <Calendar size={16} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">Avg Revenue / Company</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            ${Math.round(totalRevenue / 45).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Across 45 companies</p>
        </div>
      </div>

      {/* Revenue Chart + Plan Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900">Revenue Trend (Last 12 Months)</h3>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-blue-500 rounded-full" /> Actual
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 bg-gray-300 rounded-full" /> Target
              </span>
            </div>
          </div>
          <MiniBarChart data={revenueByMonth} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Revenue by Plan</h3>
          <div className="space-y-3">
            {revenueByPlan.map((item) => (
              <div key={item.plan}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{item.plan}</span>
                  <span className="text-sm text-gray-500">${item.revenue.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Total MRR</span>
              <span className="font-semibold text-gray-900">$175,500</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Revenue Table */}
      <CommonTable
        title="Monthly Revenue Details"
        description="Revenue breakdown by month"
        data={revenueByMonth as unknown as Record<string, unknown>[]}
        columns={planColumns as unknown as CommonTableColumn<Record<string, unknown>>[]}
        searchPlaceholder="Search months..."
        editable={false}
      />
    </div>
  );
}
