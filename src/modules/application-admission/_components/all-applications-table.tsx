"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Application } from "@/types/application-admission.types";

type AllApplicationsTableProps = {
  data: Application[];
  onAdd?: () => void;
  statusFilter?: string;
};

const statusColor: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-600 border border-gray-200",
  Submitted: "bg-blue-100 text-blue-700 border border-blue-200",
  "Under Review": "bg-amber-100 text-amber-700 border border-amber-200",
  "Offer Received": "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Accepted: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Rejected: "bg-red-100 text-red-700 border border-red-200",
};

export function AllApplicationsTable({ data, onAdd, statusFilter }: AllApplicationsTableProps) {
  const filteredData = statusFilter ? data.filter((a) => {
    if (statusFilter === "Pending") return a.status === "Draft" || a.status === "Under Review";
    if (statusFilter === "Submitted") return a.status === "Submitted";
    return a.status === statusFilter;
  }) : data;

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [
      { label: "Draft", value: "Draft" },
      { label: "Submitted", value: "Submitted" },
      { label: "Under Review", value: "Under Review" },
      { label: "Offer Received", value: "Offer Received" },
      { label: "Accepted", value: "Accepted" },
      { label: "Rejected", value: "Rejected" },
    ]},
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as Application).id}</span> },
    { key: "studentName", title: "Student", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as Application).studentName}</span> },
    { key: "university", title: "University", render: (_v, r) => <span className="text-sm text-gray-900">{(r as unknown as Application).university}</span> },
    { key: "course", title: "Course", render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as Application).course}</span> },
    { key: "intake", title: "Intake", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as Application).intake}</span> },
    { key: "status", title: "Status", render: (_v, r) => {
      const status = (r as unknown as Application).status;
      return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[status]}`}>{status}</span>;
    }},
    { key: "submittedDate", title: "Submitted Date", hideOnMobile: true, render: (_v, r) => {
      const d = (r as unknown as Application).submittedDate;
      return <span className="text-sm text-gray-600">{d || "—"}</span>;
    }},
  ];

  return (
    <CommonTable
      title="All Applications"
      description="Complete list of student applications"
      data={filteredData as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by student, university, course..."
      addButtonLabel="New Application"
      onAdd={onAdd}
      searchKey={(r, s) => {
        const a = r as unknown as Application;
        return a.studentName.toLowerCase().includes(s) || a.university.toLowerCase().includes(s) || a.course.toLowerCase().includes(s);
      }}
      pageSize={10}
    />
  );
}
