"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockEventLeads } from "@/data/marketing.data";
import type { MarketingLead } from "@/types/marketing.types";

const statusColors: Record<string, string> = { New: "bg-blue-100 text-blue-700", Contacted: "bg-orange-100 text-orange-700", Converted: "bg-green-100 text-green-700", Lost: "bg-gray-100 text-gray-600" };

export default function EventLeadsTable() {
  const [search] = useState("");

  const filtered = mockEventLeads.filter((l) => !search || l.leadName.toLowerCase().includes(search.toLowerCase()));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "leadName", title: "Lead Name" },
    { key: "email", title: "Email" },
    { key: "phone", title: "Phone" },
    { key: "source", title: "Source" },
    { key: "campaignName", title: "Campaign", render: (_v, r) => (r as unknown as MarketingLead).campaignName || "—" },
    { key: "status", title: "Status", render: (_v, r) => { const l = r as unknown as MarketingLead; return <Tag className={`${statusColors[l.status] || ""} border-0 rounded-full text-xs`}>{l.status}</Tag>; } },
    { key: "capturedAt", title: "Captured" },
  ];

  const sources = [...new Set(mockEventLeads.map((l) => l.source))];
  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "New", value: "New" }, { label: "Contacted", value: "Contacted" }, { label: "Converted", value: "Converted" }, { label: "Lost", value: "Lost" }] },
    { key: "source", label: "Source", options: sources.map((s) => ({ label: s, value: s })) },
  ];

  return (
    <CommonTable
      title="Event Leads"
      description="Leads from events, webinars, and workshops"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name..."
      searchKey={(r: Record<string, unknown>, term: string) => { const l = r as unknown as MarketingLead; return l.leadName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
