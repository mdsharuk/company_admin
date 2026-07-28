"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockPackagePayments } from "@/data/accounts-payments.data";
import type { PackagePayment } from "@/types/accounts-payments.types";

const statusColors: Record<string, string> = {
  Paid: "bg-green-100 text-green-700",
  Unpaid: "bg-orange-100 text-orange-700",
  Partial: "bg-blue-100 text-blue-700",
  Overdue: "bg-red-100 text-red-700",
};

export default function PackagePaymentsTable() {
  const [search] = useState("");

  const filtered = mockPackagePayments.filter((p) => {
    return !search || p.studentName.toLowerCase().includes(search.toLowerCase()) || p.packageName.toLowerCase().includes(search.toLowerCase());
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "studentName", title: "Student" },
    { key: "packageName", title: "Package" },
    { key: "amount", title: "Amount ($)", render: (_v, r) => { const p = r as unknown as PackagePayment; return `$${p.amount.toFixed(2)}`; } },
    { key: "paidAt", title: "Date" },
    { key: "status", title: "Status", render: (_v, r) => { const p = r as unknown as PackagePayment; return <Tag className={`${statusColors[p.status] || ""} border-0 rounded-full text-xs`}>{p.status}</Tag>; } },
  ];

  return (
    <CommonTable
      title="Package Payments"
      description="Payments broken down by package"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by student or package..."
      searchKey={(r: Record<string, unknown>, term: string) => { const p = r as unknown as PackagePayment; return p.studentName.toLowerCase().includes(term.toLowerCase()) || p.packageName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
