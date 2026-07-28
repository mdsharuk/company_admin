"use client";

import React from "react";
import { Button, Tag } from "antd";
import { Download, Receipt } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockBillingHistory } from "@/data/subscription.data";

export default function BillingHistoryComponent() {
  const data = mockBillingHistory;

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "invoiceNo", title: "Invoice #", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.invoiceNo)}</span> },
    { key: "date", title: "Date", render: (_: unknown, r: Record<string, unknown>) => {
      const d = new Date(String(r.date));
      return <span className="text-sm text-gray-700">{d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>;
    }},
    { key: "amount", title: "Amount", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">${Number(r.amount).toFixed(2)}</span> },
    { key: "status", title: "Status", render: (_: unknown, r: Record<string, unknown>) => {
      const s = String(r.status);
      return <Tag className={`text-xs border-0 rounded-full ${s === "Paid" ? "bg-green-100 text-green-700" : s === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>{s}</Tag>;
    }},
    { key: "actions", title: "Download", render: (_: unknown, r: Record<string, unknown>) => (
      <Button size="small" icon={<Download size={12} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">PDF</Button>
    )},
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-green-50 text-green-600"><Receipt size={18} /></div>
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Billing History</h2>
          <p className="text-sm text-gray-500">{data.length} invoices</p>
        </div>
      </div>
      <CommonTable title="Billing History" description="Your subscription invoices and payment records" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.invoiceNo).toLowerCase().includes(term)} />
    </div>
  );
}
