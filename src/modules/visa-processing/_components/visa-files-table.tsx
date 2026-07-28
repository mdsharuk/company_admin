"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { VisaFile } from "@/types/visa-processing.types";

type VisaFilesTableProps = {
  data: VisaFile[];
  statusFilter?: string;
};

const statusColor: Record<string, string> = {
  Draft: "bg-gray-100 text-gray-600 border border-gray-200",
  Pending: "bg-amber-100 text-amber-700 border border-amber-200",
  Submitted: "bg-blue-100 text-blue-700 border border-blue-200",
  Approved: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Refused: "bg-red-100 text-red-700 border border-red-200",
};

export function VisaFilesTable({ data, statusFilter }: VisaFilesTableProps) {
  const filteredData = statusFilter ? data.filter((v) => {
    if (statusFilter === "Pending") return v.status === "Draft" || v.status === "Pending";
    return v.status === statusFilter;
  }) : data;

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [
      { label: "Draft", value: "Draft" },
      { label: "Pending", value: "Pending" },
      { label: "Submitted", value: "Submitted" },
      { label: "Approved", value: "Approved" },
      { label: "Refused", value: "Refused" },
    ]},
    { key: "country", label: "Country", options: [
      { label: "Canada", value: "Canada" },
      { label: "Australia", value: "Australia" },
      { label: "UK", value: "UK" },
      { label: "New Zealand", value: "New Zealand" },
    ]},
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "id", title: "ID", render: (_v, r) => <span className="font-mono text-xs text-gray-500">{(r as unknown as VisaFile).id}</span> },
    { key: "studentName", title: "Student", render: (_v, r) => <span className="font-semibold text-gray-900 text-sm">{(r as unknown as VisaFile).studentName}</span> },
    { key: "country", title: "Country", render: (_v, r) => <span className="text-sm text-gray-900">{(r as unknown as VisaFile).country}</span> },
    { key: "visaType", title: "Visa Type", hideOnMobile: true, render: (_v, r) => <span className="text-sm text-gray-600">{(r as unknown as VisaFile).visaType}</span> },
    { key: "status", title: "Status", render: (_v, r) => {
      const status = (r as unknown as VisaFile).status;
      return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor[status]}`}>{status}</span>;
    }},
    { key: "submissionDate", title: "Submission Date", hideOnMobile: true, render: (_v, r) => {
      const d = (r as unknown as VisaFile).submissionDate;
      return <span className="text-sm text-gray-600">{d || "—"}</span>;
    }},
  ];

  return (
    <CommonTable
      title="Visa Files"
      description="Track and manage student visa applications"
      data={filteredData as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by student or country..."
      searchKey={(r, s) => {
        const v = r as unknown as VisaFile;
        return v.studentName.toLowerCase().includes(s) || v.country.toLowerCase().includes(s);
      }}
      pageSize={10}
    />
  );
}
