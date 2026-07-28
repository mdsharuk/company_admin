"use client";

import React, { useState } from "react";
import { Button, Tag } from "antd";
import { Plus, Eye } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockCampaigns } from "@/data/marketing.data";
import type { Campaign } from "@/types/marketing.types";

const statusColors: Record<string, string> = { Active: "bg-green-100 text-green-700", Paused: "bg-orange-100 text-orange-700", Completed: "bg-blue-100 text-blue-700", Draft: "bg-gray-100 text-gray-600" };
const channelColors: Record<string, string> = { Email: "bg-blue-100 text-blue-700", SMS: "bg-green-100 text-green-700", WhatsApp: "bg-emerald-100 text-emerald-700", "Social Media": "bg-purple-100 text-purple-700", "Google Ads": "bg-red-100 text-red-700", "Facebook Ads": "bg-blue-100 text-blue-700" };

type Props = { onAdd?: () => void; onView?: (c: Campaign) => void };

export default function CampaignsTable({ onAdd, onView }: Props) {
  const [search] = useState("");

  const filtered = mockCampaigns.filter((c) => !search || c.name.toLowerCase().includes(search.toLowerCase()));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Campaign Name" },
    { key: "channel", title: "Channel", render: (_v, r) => { const c = r as unknown as Campaign; return <Tag className={`${channelColors[c.channel] || ""} border-0 rounded-full text-xs`}>{c.channel}</Tag>; } },
    { key: "status", title: "Status", render: (_v, r) => { const c = r as unknown as Campaign; return <Tag className={`${statusColors[c.status] || ""} border-0 rounded-full text-xs`}>{c.status}</Tag>; } },
    { key: "leadsGenerated", title: "Leads" },
    { key: "conversions", title: "Conversions" },
    { key: "budget", title: "Budget ($)", render: (_v, r) => { const c = r as unknown as Campaign; return `$${c.budget.toLocaleString()}`; } },
    { key: "spent", title: "Spent ($)", render: (_v, r) => { const c = r as unknown as Campaign; return `$${c.spent.toLocaleString()}`; } },
    { key: "convRate", title: "Conv. Rate", render: (_v, r) => { const c = r as unknown as Campaign; return `${c.leadsGenerated > 0 ? ((c.conversions / c.leadsGenerated) * 100).toFixed(1) : 0}%`; } },
    { key: "actions", title: "Actions", render: (_v, r) => { const c = r as unknown as Campaign; return <Button size="small" type="primary" icon={<Eye size={12} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={() => onView?.(c)}>View</Button>; } },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Active", value: "Active" }, { label: "Paused", value: "Paused" }, { label: "Completed", value: "Completed" }, { label: "Draft", value: "Draft" }] },
    { key: "channel", label: "Channel", options: [{ label: "Email", value: "Email" }, { label: "SMS", value: "SMS" }, { label: "WhatsApp", value: "WhatsApp" }, { label: "Social Media", value: "Social Media" }, { label: "Google Ads", value: "Google Ads" }, { label: "Facebook Ads", value: "Facebook Ads" }] },
  ];

  return (
    <CommonTable
      title="Campaigns"
      description="Manage marketing campaigns"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search campaigns..."
      onAdd={onAdd}
      addButtonLabel="Add Campaign"
      searchKey={(r: Record<string, unknown>, term: string) => { const c = r as unknown as Campaign; return c.name.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
