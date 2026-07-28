"use client";

import React, { useState } from "react";
import { Button, Tag } from "antd";
import { Eye, Edit2 } from "lucide-react";
import { CommonTable, type CommonTableColumn, type CommonTableFilter } from "@/modules/@common/table/CommonTable";
import { mockAgents } from "@/data/agent-sub-agent.data";
import type { Agent } from "@/types/agent-sub-agent.types";

const statusColors: Record<string, string> = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-orange-100 text-orange-700",
  Suspended: "bg-red-100 text-red-700",
};

type Props = { onAdd?: () => void; onView?: (agent: Agent) => void; onEdit?: (agent: Agent) => void };

export default function AllAgentsTable({ onAdd, onView, onEdit }: Props) {
  const [search] = useState("");
  const [statusFilter] = useState<string>("");

  const filtered = mockAgents.filter((a) => {
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.company.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Agent Name" },
    { key: "company", title: "Company" },
    { key: "totalLeads", title: "Total Leads" },
    { key: "totalStudents", title: "Total Students" },
    { key: "commissionEarned", title: "Commission ($)", render: (_v, r) => { const a = r as unknown as Agent; return `$${a.commissionEarned.toLocaleString()}`; } },
    { key: "status", title: "Status", render: (_v, r) => { const a = r as unknown as Agent; return <Tag className={`${statusColors[a.status] || ""} border-0 rounded-full text-xs`}>{a.status}</Tag>; } },
    {
      key: "actions", title: "Actions",
      render: (_v, r) => {
        const a = r as unknown as Agent;
        return (
          <div className="flex items-center gap-1">
            <Button size="small" type="primary" icon={<Eye size={12} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" onClick={() => onView?.(a)}>View</Button>
            <Button size="small" icon={<Edit2 size={12} />} className="border-gray-300" onClick={() => onEdit?.(a)}>Edit</Button>
          </div>
        );
      },
    },
  ];

  const filters: CommonTableFilter[] = [
    { key: "status", label: "Status", options: [{ label: "Active", value: "Active" }, { label: "Inactive", value: "Inactive" }, { label: "Suspended", value: "Suspended" }] },
  ];

  return (
    <CommonTable
      title="All Agents"
      description="Manage all agents and sub-agents"
      data={filtered as unknown as Record<string, unknown>[]}
      columns={columns}
      filters={filters}
      searchPlaceholder="Search by agent name or company..."
      onAdd={onAdd}
      addButtonLabel="Add Agent"
      searchKey={(r: Record<string, unknown>, term: string) => { const a = r as unknown as Agent; return a.name.toLowerCase().includes(term.toLowerCase()) || a.company.toLowerCase().includes(term.toLowerCase()); }}
    />
  );
}
