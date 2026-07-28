"use client";

import React, { useState } from "react";
import { Button, Tag } from "antd";
import { Eye } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockInvoices } from "@/data/accounts-payments.data";
import type { Invoice } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Unpaid: "bg-orange-100 text-orange-700",
  Partial: "bg-blue-100 text-blue-700",
  Overdue: "bg-red-100 text-red-700",
  Refunded: "bg-purple-100 text-purple-700",
};

type Props = { onAdd?: () => void; onView?: (invoice: Invoice) => void };

export default function AllInvoicesTable({ onAdd, onView }: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filtered = mockInvoices.filter((inv) => {
    const matchSearch = !search || inv.studentName.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || inv.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "studentName", title: "Student" },
    { key: "serviceOrPackage", title: "Service / Package", render: (_v, r) => { const inv = r as unknown as Invoice; return inv.serviceName || inv.packageName || "—"; } },
    { key: "totalAmount", title: "Amount ($)", render: (_v, r) => { const inv = r as unknown as Invoice; return `$${inv.totalAmount.toFixed(2)}`; } },
    { key: "dueDate", title: "Due Date" },
    { key: "status", title: "Status", render: (_v, r) => { const inv = r as unknown as Invoice; return <Tag className={`${statusColors[inv.status] || ""} border-0 rounded-full text-xs`}>{inv.status}</Tag>; } },
    { key: "paidAmount", title: "Paid ($)", render: (_v, r) => { const inv = r as unknown as Invoice; return `$${inv.paidAmount.toFixed(2)}`; } },
    { key: "actions", title: "Actions", render: (_v, r) => { const inv = r as unknown as Invoice; return <Button size="small" type="primary" icon={<Eye size={12} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={() => onView?.(inv)}>View</Button>; } },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: ["Paid", "Unpaid", "Partial", "Overdue", "Refunded"].map((s) => ({ label: s, value: s })) },
  ];

  return (
    <CommonTable
      title="Invoices"
      description="Manage all student invoices"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by student or invoice #..."
      onAdd={onAdd}
      addButtonLabel="Create Invoice"
      searchKey={(r: Record<string, unknown>, term: string) => { const inv = r as unknown as Invoice; return inv.studentName.toLowerCase().includes(term.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
