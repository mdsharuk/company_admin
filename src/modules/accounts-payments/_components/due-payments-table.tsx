"use client";

import React, { useState } from "react";
import { Button, Tag, message } from "antd";
import { Send, CreditCard } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockInvoices } from "@/data/accounts-payments.data";
import type { Invoice } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Unpaid: "bg-orange-100 text-orange-700",
  Partial: "bg-blue-100 text-blue-700",
  Overdue: "bg-red-100 text-red-700",
};

type Props = { onRecordPayment?: (invoice: Invoice) => void; onSendReminder?: (invoice: Invoice) => void };

export default function DuePaymentsTable({ onRecordPayment, onSendReminder }: Props) {
  const [search] = useState("");
  const [statusFilter] = useState<string>("");

  const dueInvoices = mockInvoices.filter((inv) => {
    const isDue = inv.status === "Unpaid" || inv.status === "Partial" || inv.status === "Overdue";
    const matchSearch = !search || inv.studentName.toLowerCase().includes(search.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || inv.status === statusFilter;
    return isDue && matchSearch && matchStatus;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "studentName", title: "Student" },
    { key: "serviceOrPackage", title: "Service / Package", render: (_v, r) => { const inv = r as unknown as Invoice; return inv.serviceName || inv.packageName || "—"; } },
    { key: "totalAmount", title: "Total ($)", render: (_v, r) => { const inv = r as unknown as Invoice; return `$${inv.totalAmount.toFixed(2)}`; } },
    { key: "paidAmount", title: "Paid ($)", render: (_v, r) => { const inv = r as unknown as Invoice; return `$${inv.paidAmount.toFixed(2)}`; } },
    { key: "due", title: "Due ($)", render: (_v, r) => { const inv = r as unknown as Invoice; return `$${(inv.totalAmount - inv.paidAmount).toFixed(2)}`; } },
    { key: "dueDate", title: "Due Date" },
    { key: "status", title: "Status", render: (_v, r) => { const inv = r as unknown as Invoice; return <Tag className={`${statusColors[inv.status] || ""} border-0 rounded-full text-xs`}>{inv.status}</Tag>; } },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const inv = r as unknown as Invoice;
        return (
          <div className="flex items-center gap-1">
            <Button size="small" style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<Send size={12} />} onClick={() => { onSendReminder?.(inv); message.success("Reminder sent to " + inv.studentName); }}>Reminder</Button>
            <Button size="small" icon={<CreditCard size={12} />} className="border-gray-300" onClick={() => onRecordPayment?.(inv)}>Pay</Button>
          </div>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Due Payments"
      description="Unpaid and partially paid invoices"
      data={dueInvoices as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by student or invoice #..."
      filters={[{ key: "status", label: "Status", options: [{ label: "Unpaid", value: "Unpaid" }, { label: "Partial", value: "Partial" }, { label: "Overdue", value: "Overdue" }] }]}
      searchKey={(r: Record<string, unknown>, term: string) => { const inv = r as unknown as Invoice; return inv.studentName.toLowerCase().includes(term.toLowerCase()) || inv.invoiceNumber.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
