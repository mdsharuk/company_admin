"use client";

import React from "react";
import { Users, TrendingUp, DollarSign } from "lucide-react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockSubAgents } from "@/data/agent-sub-agent.data";
import type { SubAgent } from "@/types/agent-sub-agent.types";

type Props = { agentId?: string };

export default function SubAgentPerformance({ agentId }: Props) {
  const filtered = agentId ? mockSubAgents.filter((s) => s.agentId === agentId) : mockSubAgents;
  const sorted = [...filtered].sort((a, b) => b.commissionEarned - a.commissionEarned);

  const totalLeads = sorted.reduce((sum, s) => sum + s.totalLeads, 0);
  const totalStudents = sorted.reduce((sum, s) => sum + s.totalStudents, 0);
  const totalCommission = sorted.reduce((sum, s) => sum + s.commissionEarned, 0);

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Name" },
    { key: "agentName", title: "Parent Agent" },
    { key: "totalLeads", title: "Leads" },
    { key: "totalStudents", title: "Students" },
    { key: "conversionRate", title: "Conversion (%)", render: (_v, r) => { const s = r as unknown as SubAgent; return `${s.totalLeads > 0 ? ((s.totalStudents / s.totalLeads) * 100).toFixed(1) : 0}%`; } },
    { key: "commissionEarned", title: "Commission ($)", render: (_v, r) => { const s = r as unknown as SubAgent; return <span className="font-semibold text-emerald-600">$${s.commissionEarned.toLocaleString()}</span>; } },
  ];

  return (
    <div className="space-y-6">
      <StatCardGrid>
        <StatCard label="Total Sub-Agents" value={String(sorted.length)} icon={Users} color="bg-blue-50 text-blue-600" />
        <StatCard label="Total Leads" value={String(totalLeads)} icon={TrendingUp} color="bg-amber-50 text-amber-600" />
        <StatCard label="Total Commission" value={`$${totalCommission.toLocaleString()}`} icon={DollarSign} color="bg-emerald-50 text-emerald-600" />
      </StatCardGrid>

      <CommonTable
        title="Sub-Agent Performance"
        description="Performance ranking of sub-agents"
        data={sorted as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder=""
        pageSize={10}
      />
    </div>
  );
}
