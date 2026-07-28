"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockLeadSources } from "@/data/marketing.data";
import type { LeadSource } from "@/types/marketing.types";

const statusColors: Record<string, string> = { Active: "bg-green-100 text-green-700", Inactive: "bg-gray-100 text-gray-600" };

type Props = { onAdd?: () => void };

export default function LeadSourcesTable({ onAdd }: Props) {
  const [search] = useState("");

  const filtered = mockLeadSources.filter((s) => !search || s.name.toLowerCase().includes(search.toLowerCase()));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Source Name" },
    { key: "type", title: "Type" },
    { key: "totalLeads", title: "Total Leads" },
    { key: "conversionRate", title: "Conversion Rate (%)", render: (_v, r) => { const s = r as unknown as LeadSource; return `${s.conversionRate}%`; } },
    { key: "status", title: "Status", render: (_v, r) => { const s = r as unknown as LeadSource; return <Tag className={`${statusColors[s.status] || ""} border-0 rounded-full text-xs`}>{s.status}</Tag>; } },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }] },
  ];

  return (
    <CommonTable
      title="Lead Sources"
      description="Track performance of each lead source"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search lead sources..."
      onAdd={onAdd}
      addButtonLabel="Add Source"
      searchKey={(r: Record<string, unknown>, term: string) => { const s = r as unknown as LeadSource; return s.name.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
