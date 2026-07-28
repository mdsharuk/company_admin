"use client";

import React from "react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import type { Lead } from "@/types/lead.types";
import Link from "next/link";

type AllLeadsTableProps = {
  data: Lead[];
  onAdd?: () => void;
};

const statusColorMap: Record<string, string> = {
  New: "bg-blue-100 text-blue-700 border border-blue-200",
  Contacted: "bg-yellow-100 text-yellow-700 border border-yellow-200",
  Qualified: "bg-purple-100 text-purple-700 border border-purple-200",
  Proposal: "bg-indigo-100 text-indigo-700 border border-indigo-200",
  Negotiation: "bg-orange-100 text-orange-700 border border-orange-200",
  Converted: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Lost: "bg-red-100 text-red-700 border border-red-200",
};

const priorityColorMap: Record<string, string> = {
  Hot: "bg-red-50 text-red-600 border border-red-200",
  Warm: "bg-orange-50 text-orange-600 border border-orange-200",
  Cold: "bg-blue-50 text-blue-600 border border-blue-200",
};

const sourceColorMap: Record<string, string> = {
  Website: "bg-blue-50 text-blue-600",
  Facebook: "bg-blue-50 text-blue-500",
  Instagram: "bg-pink-50 text-pink-600",
  "Google Ads": "bg-green-50 text-green-600",
  Referral: "bg-violet-50 text-violet-600",
  "Walk-in": "bg-amber-50 text-amber-600",
  Agent: "bg-cyan-50 text-cyan-600",
  Other: "bg-gray-50 text-gray-600",
};

export function AllLeadsTable({ data, onAdd }: AllLeadsTableProps) {
  const sources = [...new Set(data.map((l) => l.source))];
  const assignedUsers = [...new Set(data.map((l) => l.assignedTo).filter(Boolean))];

  const filters: CommonTableFilter[] = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "New", value: "New" },
        { label: "Contacted", value: "Contacted" },
        { label: "Qualified", value: "Qualified" },
        { label: "Proposal", value: "Proposal" },
        { label: "Negotiation", value: "Negotiation" },
        { label: "Converted", value: "Converted" },
        { label: "Lost", value: "Lost" },
      ],
    },
    {
      key: "source",
      label: "Source",
      options: sources.map((s) => ({ label: s, value: s })),
    },
    {
      key: "assignedTo",
      label: "Assigned To",
      options: assignedUsers.map((u) => ({ label: u, value: u })),
    },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "id",
      title: "Lead ID",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <Link
            href={`/company-admin/lead-management/all-leads?view=${lead.id}`}
            className="font-mono text-xs text-blue-600 hover:text-blue-700"
          >
            {lead.id}
          </Link>
        );
      },
    },
    {
      key: "name",
      title: "Name",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="font-semibold text-gray-900 text-sm">{lead.name}</span>;
      },
    },
    {
      key: "email",
      title: "Email",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-500">{lead.email}</span>;
      },
    },
    {
      key: "phone",
      title: "Phone",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-sm text-gray-600">{lead.phone}</span>;
      },
    },
    {
      key: "source",
      title: "Source",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${sourceColorMap[lead.source] || "bg-gray-100 text-gray-600"}`}>
            {lead.source}
          </span>
        );
      },
    },
    {
      key: "status",
      title: "Status",
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColorMap[lead.status] || "bg-gray-100 text-gray-500"}`}>
            {lead.status}
          </span>
        );
      },
    },
    {
      key: "priority",
      title: "Priority",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColorMap[lead.priority] || "bg-gray-100 text-gray-600"}`}>
            {lead.priority}
          </span>
        );
      },
    },
    {
      key: "assignedTo",
      title: "Assigned To",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return lead.assignedTo ? (
          <span className="text-sm text-gray-700">{lead.assignedTo}</span>
        ) : (
          <span className="text-xs text-gray-400 italic">Unassigned</span>
        );
      },
    },
    {
      key: "createdAt",
      title: "Created",
      hideOnMobile: true,
      render: (_value, record) => {
        const lead = record as unknown as Lead;
        return <span className="text-xs text-gray-500">{new Date(lead.createdAt).toLocaleDateString()}</span>;
      },
    },
  ];

  return (
    <CommonTable
      title=""
      description=""
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search leads by name, email, phone..."
      addButtonLabel="Add New Lead"
      onAdd={onAdd}
      searchKey={(record, searchTerm) => {
        const lead = record as unknown as Lead;
        return (
          lead.name.toLowerCase().includes(searchTerm) ||
          lead.email.toLowerCase().includes(searchTerm) ||
          lead.phone.includes(searchTerm) ||
          lead.id.toLowerCase().includes(searchTerm) ||
          lead.assignedTo.toLowerCase().includes(searchTerm)
        );
      }}
      pageSize={10}
    />
  );
}
