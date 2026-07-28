"use client";

import React, { useState } from "react";
import { Button } from "antd";
import { Printer } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockReceipts } from "@/data/accounts-payments.data";
import type { Receipt } from "@/types/accounts-payments.types";

export default function ReceiptsTable() {
  const [search] = useState("");

  const filtered = mockReceipts.filter((r) => {
    return !search || r.studentName.toLowerCase().includes(search.toLowerCase()) || r.receiptNumber.toLowerCase().includes(search.toLowerCase());
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "receiptNumber", title: "Receipt #" },
    { key: "invoiceNumber", title: "Invoice #" },
    { key: "studentName", title: "Student" },
    { key: "amount", title: "Amount ($)", render: (_v, r) => { const rc = r as unknown as Receipt; return `$${rc.amount.toFixed(2)}`; } },
    { key: "paymentMethod", title: "Payment Method" },
    { key: "paidAt", title: "Date" },
    { key: "actions", title: "Actions", render: () => <Button size="small" icon={<Printer size={12} />} className="border-gray-300" onClick={() => window.print()}>Print</Button> },
  ];

  return (
    <CommonTable
      title="Receipts"
      description="View and print payment receipts"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by student or receipt #..."
      searchKey={(r: Record<string, unknown>, term: string) => { const rc = r as unknown as Receipt; return rc.studentName.toLowerCase().includes(term.toLowerCase()) || rc.receiptNumber.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
