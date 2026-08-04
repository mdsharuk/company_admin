"use client";

import React, { useMemo, useState } from "react";
import { Download, DollarSign, TrendingUp, AlertCircle } from "lucide-react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { BarChart } from "@/modules/@common/bar-chart";
import { mockInvoices, mockRevenueTrend } from "@/data/accounts-payments.data";

type RevenueRow = {
  id: string;
  studentName: string;
  invoiceCount: number;
  totalInvoiced: number;
  totalPaid: number;
  balanceDue: number;
};

export default function RevenueReport() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const totalRevenue = mockInvoices.reduce((s, i) => s + i.totalAmount, 0);
  const totalCollected = mockInvoices.reduce((s, i) => s + i.paidAmount, 0);
  const outstanding = totalRevenue - totalCollected;

  const studentData = useMemo(() => {
    const map = new Map<
      string,
      { invoiceCount: number; totalInvoiced: number; totalPaid: number }
    >();
    mockInvoices.forEach((inv) => {
      const existing = map.get(inv.studentName) || {
        invoiceCount: 0,
        totalInvoiced: 0,
        totalPaid: 0,
      };
      existing.invoiceCount += 1;
      existing.totalInvoiced += inv.totalAmount;
      existing.totalPaid += inv.paidAmount;
      map.set(inv.studentName, existing);
    });
    return Array.from(map.entries()).map(([name, data], idx) => ({
      id: `rev-${idx}`,
      studentName: name,
      invoiceCount: data.invoiceCount,
      totalInvoiced: data.totalInvoiced,
      totalPaid: data.totalPaid,
      balanceDue: data.totalInvoiced - data.totalPaid,
    }));
  }, []);

  const filteredStudentData = useMemo(() => {
    if (!fromDate && !toDate) return studentData;
    return studentData.filter((row) => {
      const invoices = mockInvoices.filter(
        (i) => i.studentName === row.studentName,
      );
      return invoices.some((inv) => {
        const d = inv.createdAt;
        if (fromDate && d < fromDate) return false;
        if (toDate && d > toDate) return false;
        return true;
      });
    });
  }, [studentData, fromDate, toDate]);

  const columns: CommonTableColumn<RevenueRow>[] = [
    { key: "studentName", title: "Student" },
    { key: "invoiceCount", title: "Invoice Count" },
    {
      key: "totalInvoiced",
      title: "Total Invoiced ($)",
      render: (_, r) => r.totalInvoiced.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      key: "totalPaid",
      title: "Total Paid ($)",
      render: (_, r) => r.totalPaid.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      key: "balanceDue",
      title: "Balance Due ($)",
      render: (_, r) => (
        <span className={r.balanceDue > 0 ? "text-red-600 font-medium" : "text-emerald-600"}>
          {r.balanceDue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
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
          label="Total Revenue"
          value={`$${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="+12.5%"
          up
          icon={DollarSign}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Total Collected"
          value={`$${totalCollected.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="+8.3%"
          up
          icon={TrendingUp}
          color="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Outstanding"
          value={`$${outstanding.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="-5.2%"
          up={false}
          icon={AlertCircle}
          color="bg-amber-50 text-amber-600"
        />
      </StatCardGrid>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Monthly Revenue Trend
        </h3>
        <BarChart data={mockRevenueTrend} colors={["bg-blue-500", "bg-emerald-500"]} labels={["Revenue", "Collected"]} />
      </div>

      <CommonTable<RevenueRow>
        title="Revenue Breakdown by Student"
        description="Aggregated invoice totals per student"
        data={filteredStudentData}
        columns={columns}
        searchPlaceholder="Search students..."
        pageSize={10}
      />
    </div>
  );
}
