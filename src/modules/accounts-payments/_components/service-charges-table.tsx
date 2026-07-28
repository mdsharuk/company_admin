"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockServiceChargePayments } from "@/data/accounts-payments.data";
import type { ServiceChargePayment } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Unpaid: "bg-orange-100 text-orange-700",
  Partial: "bg-blue-100 text-blue-700",
  Overdue: "bg-red-100 text-red-700",
};

export default function ServiceChargesTable() {
  const [search] = useState("");

  const filtered = mockServiceChargePayments.filter((s) => {
    return !search || s.studentName.toLowerCase().includes(search.toLowerCase()) || s.serviceName.toLowerCase().includes(search.toLowerCase());
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "studentName", title: "Student" },
    { key: "serviceName", title: "Service" },
    { key: "amount", title: "Amount ($)", render: (_v, r) => { const s = r as unknown as ServiceChargePayment; return `$${s.amount.toFixed(2)}`; } },
    { key: "paidAt", title: "Date" },
    { key: "status", title: "Status", render: (_v, r) => { const s = r as unknown as ServiceChargePayment; return <Tag className={`${statusColors[s.status] || ""} border-0 rounded-full text-xs`}>{s.status}</Tag>; } },
  ];

  return (
    <CommonTable
      title="Service Charges"
      description="Payments broken down by service"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by student or service..."
      searchKey={(r: Record<string, unknown>, term: string) => { const s = r as unknown as ServiceChargePayment; return s.studentName.toLowerCase().includes(term.toLowerCase()) || s.serviceName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
