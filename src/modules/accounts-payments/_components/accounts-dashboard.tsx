"use client";

import React from "react";
import { DollarSign, TrendingUp, AlertTriangle, Receipt } from "lucide-react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { BarChart, type BarChartData } from "@/modules/@common/bar-chart";
import { mockDashboardStats, mockRevenueTrend } from "@/data/accounts-payments.data";

export default function AccountsDashboard() {
  return (
    <div className="space-y-6">
      <StatCardGrid>
        <StatCard label="Total Revenue" value={`$${mockDashboardStats.totalRevenue.toLocaleString()}`} change={mockDashboardStats.revenueChange} up icon={DollarSign} color="bg-emerald-50 text-emerald-600" />
        <StatCard label="Total Paid" value={`$${mockDashboardStats.totalPaid.toLocaleString()}`} change={mockDashboardStats.paidChange} up icon={TrendingUp} color="bg-blue-50 text-blue-600" />
        <StatCard label="Total Due" value={`$${mockDashboardStats.totalDue.toLocaleString()}`} change={mockDashboardStats.dueChange} up={false} icon={AlertTriangle} color="bg-amber-50 text-amber-600" />
        <StatCard label="Total Expense" value={`$${mockDashboardStats.totalExpense.toLocaleString()}`} change={mockDashboardStats.expenseChange} up icon={Receipt} color="bg-rose-50 text-rose-600" />
      </StatCardGrid>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Revenue Trend</h3>
        <BarChart data={mockRevenueTrend as BarChartData[]} colors={["bg-[#0B3A5D]", "bg-blue-500"]} labels={["Revenue", "Paid"]} />
      </div>
    </div>
  );
}
