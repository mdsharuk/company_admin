"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
  type CommonTableFilter,
} from "@/modules/@common/table/CommonTable";
import type { CounsellingLead } from "@/types/counselling.types";

type CounsellingLeadsTableProps = {
  data: CounsellingLead[];
};

const stageColorMap: Record<string, string> = {
  New: "bg-blue-100 text-blue-700 border border-blue-200",
  Contacted: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  Assessment: "bg-purple-100 text-purple-700 border border-purple-200",
  Shortlisting: "bg-indigo-100 text-indigo-700 border border-indigo-200",
  Application: "bg-orange-100 text-orange-700 border border-orange-200",
  Converted: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Lost: "bg-red-100 text-red-700 border border-red-200",
};

const priorityColorMap: Record<string, string> = {
  High: "bg-red-50 text-red-600 border border-red-200",
  Medium: "bg-orange-50 text-orange-600 border border-orange-200",
  Low: "bg-blue-50 text-blue-600 border border-blue-200",
};

export function CounsellingLeadsTable({ data }: CounsellingLeadsTableProps) {
  const counsellors = [...new Set(data.map((l) => l.assignedCounsellor))];

  const filters: CommonTableFilter[] = [
    {
      key: "stage",
      label: "Stage",
      options: [
        { label: "New", value: "New" },
        { label: "Contacted", value: "Contacted" },
        { label: "Assessment", value: "Assessment" },
        { label: "Shortlisting", value: "Shortlisting" },
        { label: "Application", value: "Application" },
        { label: "Converted", value: "Converted" },
        { label: "Lost", value: "Lost" },
      ],
    },
    {
      key: "assignedCounsellor",
      label: "Counsellor",
      options: counsellors.map((c) => ({ label: c, value: c })),
    },
    {
      key: "priority",
      label: "Priority",
      options: [
        { label: "High", value: "High" },
        { label: "Medium", value: "Medium" },
        { label: "Low", value: "Low" },
      ],
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "ID",
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span className="font-mono text-xs text-gray-500">{lead.id}</span>
        );
      },
    },
    {
      key: "name",
      title: "Lead Name",
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {lead.name}
          </span>
        );
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return <span className="text-sm text-gray-600">{lead.email}</span>;
      },
    },
    {
      key: "stage",
      title: "Stage",
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${stageColorMap[lead.stage]}`}
          >
            {lead.stage}
          </span>
        );
      },
    },
    {
      key: "priority",
      title: "Priority",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColorMap[lead.priority]}`}
          >
            {lead.priority}
          </span>
        );
      },
    },
    {
      key: "lastContact",
      title: "Last Contact",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span className="text-sm text-gray-600">{lead.lastContact}</span>
        );
      },
    },
    {
      key: "nextFollowUp",
      title: "Next Follow-up",
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        const isOverdue =
          lead.nextFollowUp !== "-" && lead.nextFollowUp < "2026-07-27";
        return (
          <span
            className={`text-sm ${isOverdue ? "text-red-500 font-medium" : "text-gray-600"}`}
          >
            {lead.nextFollowUp}
          </span>
        );
      },
    },
    {
      key: "assignedCounsellor",
      title: "Counsellor",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as CounsellingLead;
        return (
          <span className="text-sm text-gray-700">
            {lead.assignedCounsellor}
          </span>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Counselling Leads / My Leads"
      description="Leads assigned for counselling and their pipeline stage"
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by name, email..."
      searchKey={(record, searchTerm) => {
        const lead = record as unknown as CounsellingLead;
        return (
          lead.name.toLowerCase().includes(searchTerm) ||
          lead.email.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
