"use client";

import React, { useState } from "react";
import { Tag } from "antd";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockAgentLeads, mockAgents } from "@/data/agent-sub-agent.data";
import type { AgentLead } from "@/types/agent-sub-agent.types";

const statusColors: Record<string, string> = {
  New: "bg-blue-100 text-blue-700",
  Contacted: "bg-orange-100 text-orange-700",
  Converted: "bg-green-100 text-green-700",
  Lost: "bg-gray-100 text-gray-600",
};

type Props = { agentId?: string };

export default function AgentLeadsTable({ agentId }: Props) {
  const [search] = useState("");
  const [statusFilter] = useState<string>("");
  const [agentFilter] = useState<string>("");

  const filtered = mockAgentLeads.filter((l) => {
    const matchAgent = !agentId || l.agentId === agentId;
    const matchSearch = !search || l.leadName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || l.status === statusFilter;
    const matchAgentFilter = !agentFilter || l.agentId === agentFilter;
    return matchAgent && matchSearch && matchStatus && matchAgentFilter;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "leadName", title: "Lead Name" },
    { key: "email", title: "Email" },
    { key: "phone", title: "Phone" },
    { key: "country", title: "Country" },
    { key: "course", title: "Course" },
    { key: "status", title: "Status", render: (_v, r) => { const l = r as unknown as AgentLead; return <Tag className={`${statusColors[l.status] || ""} border-0 rounded-full text-xs`}>{l.status}</Tag>; } },
    { key: "submittedAt", title: "Submitted" },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "New", value: "New" }, { label: "Contacted", value: "Contacted" }, { label: "Converted", value: "Converted" }, { label: "Lost", value: "Lost" }] },
  ];

  if (!agentId) {
    filters.push({ key: "agentId", label: "Agent", options: mockAgents.map((a) => ({ label: a.name, value: a.id })) });
  }

  return (
    <CommonTable
      title="Agent Leads"
      description="Leads submitted by agents"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by lead name..."
      searchKey={(r: Record<string, unknown>, term: string) => { const l = r as unknown as AgentLead; return l.leadName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
