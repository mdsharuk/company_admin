"use client";

import React, { useMemo, useState } from "react";
import { Select } from "antd";
import { Download, AlertTriangle, Clock, Percent } from "lucide-react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { mockInvoices } from "@/data/accounts-payments.data";
import type { Invoice } from "@/types/accounts-payments.types";

type DueRow = Invoice & { daysOverdue: number };

const statusColor: Record<string, string> = {
  Unpaid: "orange",
  Partial: "blue",
  Overdue: "red",
};

function daysBetween(dateStr: string): number {
  const now = new Date();
  const due = new Date(dateStr);
  const diff = Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function DueReport() {
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const dueInvoices = useMemo(() => {
    return mockInvoices
      .filter((inv) => ["Unpaid", "Partial", "Overdue"].includes(inv.status))
      .map((inv) => ({ ...inv, daysOverdue: daysBetween(inv.dueDate) }));
  }, []);

  const filtered = useMemo(() => {
    if (statusFilter === "All") return dueInvoices;
    return dueInvoices.filter((inv) => inv.status === statusFilter);
  }, [dueInvoices, statusFilter]);

  const totalDue = dueInvoices.reduce((s, i) => s + (i.totalAmount - i.paidAmount), 0);
  const overdueCount = dueInvoices.filter((i) => i.status === "Overdue").length;
  const partialCount = dueInvoices.filter((i) => i.status === "Partial").length;

  const columns: CommonTableColumn<DueRow>[] = [
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "studentName", title: "Student" },
    {
      key: "serviceName",
      title: "Service/Package",
      render: (_, r) => r.serviceName || r.packageName || "—",
    },
    {
      key: "totalAmount",
      title: "Total ($)",
      render: (_, r) => r.totalAmount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      key: "paidAmount",
      title: "Paid ($)",
      render: (_, r) => r.paidAmount.toLocaleString("en-US", { minimumFractionDigits: 2 }),
    },
    {
      key: "dueAmount",
      title: "Due ($)",
      render: (_, r) => {
        const due = r.totalAmount - r.paidAmount;
        return (
          <span className="text-red-600 font-medium">
            {due.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </span>
        );
      },
    },
    {
      key: "daysOverdue",
      title: "Days Overdue",
      render: (_, r) => (
        <span className={r.daysOverdue > 0 ? "text-red-600 font-medium" : "text-gray-500"}>
          {r.daysOverdue}
        </span>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (_, r) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            r.status === "Overdue"
              ? "bg-red-100 text-red-700"
              : r.status === "Partial"
                ? "bg-blue-100 text-blue-700"
                : "bg-orange-100 text-orange-700"
          }`}
        >
          {r.status}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Filter by status</span>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { label: "All", value: "All" },
              { label: "Unpaid", value: "Unpaid" },
              { label: "Partial", value: "Partial" },
              { label: "Overdue", value: "Overdue" },
            ]}
            className="!min-w-[140px]"
          />
        </div>
        <button className="border border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 hover:text-gray-800 px-4 py-2 text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer">
          <Download size={16} />
          Export
        </button>
      </div>

      <StatCardGrid>
        <StatCard
          label="Total Due"
          value={`$${totalDue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
          change="-5.2%"
          up={false}
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          label="Overdue Invoices"
          value={String(overdueCount)}
          icon={Clock}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          label="Partial Payments"
          value={String(partialCount)}
          icon={Percent}
          color="bg-blue-50 text-blue-600"
        />
      </StatCardGrid>

      <CommonTable<DueRow>
        title="Due Invoices"
        description="Invoices with outstanding balances"
        data={filtered}
        columns={columns}
        searchPlaceholder="Search invoices..."
        pageSize={10}
      />
    </div>
  );
}
