"use client";

import React, { useState } from "react";
import { Button, Tag } from "antd";
import { RefreshCw } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockRefunds } from "@/data/accounts-payments.data";
import type { Refund } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Pending: "bg-orange-100 text-orange-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
  Processed: "bg-blue-100 text-blue-700",
};

type Props = { onProcessRefund?: (refund: Refund) => void };

export default function RefundsTable({ onProcessRefund }: Props) {
  const [search] = useState("");
  const [statusFilter] = useState<string>("");

  const filtered = mockRefunds.filter((r) => {
    const matchSearch = !search || r.studentName.toLowerCase().includes(search.toLowerCase()) || r.invoiceNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || r.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "studentName", title: "Student" },
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "originalAmount", title: "Original ($)", render: (_v, r) => { const ref = r as unknown as Refund; return `$${ref.originalAmount.toFixed(2)}`; } },
    { key: "refundAmount", title: "Refund ($)", render: (_v, r) => { const ref = r as unknown as Refund; return `$${ref.refundAmount.toFixed(2)}`; } },
    { key: "reason", title: "Reason" },
    { key: "status", title: "Status", render: (_v, r) => { const ref = r as unknown as Refund; return <Tag className={`${statusColors[ref.status] || ""} border-0 rounded-full text-xs`}>{ref.status}</Tag>; } },
    { key: "requestedAt", title: "Requested" },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const ref = r as unknown as Refund;
        if (ref.status !== "Pending") return <span className="text-xs text-gray-400">—</span>;
        return <Button size="small" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<RefreshCw size={12} />} onClick={() => onProcessRefund?.(ref)}>Process</Button>;
      },
    },
  ];

  return (
    <CommonTable
      title="Refunds"
      description="Manage refund requests"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by student or invoice #..."
      filters={[{ key: "status", label: "Status", options: [{ label: "Pending", value: "Pending" }, { label: "Approved", value: "Approved" }, { label: "Rejected", value: "Rejected" }, { label: "Processed", value: "Processed" }] }]}
      searchKey={(r: Record<string, unknown>, term: string) => { const ref = r as unknown as Refund; return ref.studentName.toLowerCase().includes(term.toLowerCase()) || ref.invoiceNumber.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
