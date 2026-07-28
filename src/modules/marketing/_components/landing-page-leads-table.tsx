"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockLandingPageLeads } from "@/data/marketing.data";
import type { MarketingLead } from "@/types/marketing.types";

const statusColors: Record<string, string> = { New: "bg-blue-100 text-blue-700", Contacted: "bg-orange-100 text-orange-700", Converted: "bg-green-100 text-green-700", Lost: "bg-gray-100 text-gray-600" };

export default function LandingPageLeadsTable() {
  const [search] = useState("");

  const filtered = mockLandingPageLeads.filter((l) => !search || l.leadName.toLowerCase().includes(search.toLowerCase()));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "leadName", title: "Lead Name" },
    { key: "email", title: "Email" },
    { key: "phone", title: "Phone" },
    { key: "source", title: "Source" },
    { key: "campaignName", title: "Campaign", render: (_v, r) => (r as unknown as MarketingLead).campaignName || "—" },
    { key: "status", title: "Status", render: (_v, r) => { const l = r as unknown as MarketingLead; return <Tag className={`${statusColors[l.status] || ""} border-0 rounded-full text-xs`}>{l.status}</Tag>; } },
    { key: "capturedAt", title: "Captured" },
  ];

  const campaigns = [...new Set(mockLandingPageLeads.map((l) => l.campaignName).filter(Boolean))];
  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "New", value: "New" }, { label: "Contacted", value: "Contacted" }, { label: "Converted", value: "Converted" }, { label: "Lost", value: "Lost" }] },
    { key: "campaignName", label: "Campaign", options: campaigns.map((c) => ({ label: c!, value: c! })) },
  ];

  return (
    <CommonTable
      title="Landing Page Leads"
      description="Leads captured from landing pages"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name..."
      searchKey={(r: Record<string, unknown>, term: string) => { const l = r as unknown as MarketingLead; return l.leadName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
