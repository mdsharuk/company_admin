"use client";

import React, { useState } from "react";
import { Button, Tag } from "antd";
import { Plus } from "lucide-react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockSubAgents } from "@/data/agent-sub-agent.data";
import type { SubAgent } from "@/types/agent-sub-agent.types";

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-orange-100 text-orange-700",
  Suspended: "bg-red-100 text-red-700",
};

type Props = { onAdd?: () => void; onEdit?: (sub: SubAgent) => void };

export default function SubAgentsTable({ onAdd, onEdit }: Props) {
  const [search] = useState("");

  const filtered = mockSubAgents.filter((s) => {
    return !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.agentName.toLowerCase().includes(search.toLowerCase());
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Name" },
    { key: "agentName", title: "Parent Agent" },
    { key: "email", title: "Email" },
    { key: "phone", title: "Phone" },
    { key: "commissionRate", title: "Rate (%)", render: (_v, r) => { const s = r as unknown as SubAgent; return `${s.commissionRate}%`; } },
    { key: "totalLeads", title: "Leads" },
    { key: "totalStudents", title: "Students" },
    { key: "commissionEarned", title: "Commission ($)", render: (_v, r) => { const s = r as unknown as SubAgent; return `$${s.commissionEarned.toLocaleString()}`; } },
    { key: "status", title: "Status", render: (_v, r) => { const s = r as unknown as SubAgent; return <Tag className={`${statusColors[s.status] || ""} border-0 rounded-full text-xs`}>{s.status}</Tag>; } },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const s = r as unknown as SubAgent;
        return <Button size="small" icon={<Plus size={12} />} className="border-gray-300" onClick={() => onEdit?.(s)}>Edit</Button>;
      },
    },
  ];

  return (
    <CommonTable
      title="Sub-Agents"
      description="Manage sub-agents under parent agents"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search by name or parent agent..."
      onAdd={onAdd}
      addButtonLabel="Add Sub-Agent"
      searchKey={(r: Record<string, unknown>, term: string) => { const s = r as unknown as SubAgent; return s.name.toLowerCase().includes(term.toLowerCase()) || s.agentName.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
