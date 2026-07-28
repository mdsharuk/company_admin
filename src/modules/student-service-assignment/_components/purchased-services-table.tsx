"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { StudentServiceAssignment } from "@/types/student-service-assignment.types";

type PurchasedServicesTableProps = { data: StudentServiceAssignment[] };

const paymentStatusColor: Record<string, string> = {
  Paid: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Pending: "bg-amber-100 text-amber-700 border border-amber-200",
  Overdue: "bg-red-100 text-red-700 border border-red-200",
  Partial: "bg-blue-100 text-blue-700 border border-blue-200",
};

export function PurchasedServicesTable({ data }: PurchasedServicesTableProps) {
  const studentNames = [...new Set(data.map((a) => a.studentName))];
  const filters: CommonTableFilter[] = [
    { key: "paymentStatus", label: "Payment Status", options: [{ label: "Paid", value: "Paid" }, { label: "Pending", value: "Pending" }, { label: "Overdue", value: "Overdue" }, { label: "Partial", value: "Partial" }] },
    { key: "studentName", label: "Student", options: studentNames.map((n) => ({ label: n, value: n })) },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as StudentServiceAssignment).id}</span> },
    { key: "serviceName", title: "Service Name", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as StudentServiceAssignment).serviceName}</span> },
    { key: "studentName", title: "Student", render: (_v, r) => <span className="font-medium text-gray-900 text-sm">{(r as unknown as StudentServiceAssignment).studentName}</span> },
    { key: "assignedDate", title: "Assigned Date", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as StudentServiceAssignment).assignedDate}</span> },
    { key: "price", title: "Price", render: (_v, r) => <span className="text-sm font-medium text-gray-900">{(r as unknown as StudentServiceAssignment).price}</span> },
    { key: "dueDate", title: "Due Date", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as StudentServiceAssignment).dueDate}</span> },
    { key: "paymentStatus", title: "Payment Status", render: (_v, r) => {
      const status = (r as unknown as StudentServiceAssignment).paymentStatus;
      return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${paymentStatusColor[status]}`}>{status}</span>;
    }},
  ];

  return (
    <CommonTable
      title="Student Purchased Services"
      description="History of services assigned to students"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by service or student..."
      searchKey={(r, s) => {
        const a = r as unknown as StudentServiceAssignment;
        return a.serviceName.toLowerCase().includes(s) || a.studentName.toLowerCase().includes(s);
      }}
      pageSize={10}
    />
  );
}
