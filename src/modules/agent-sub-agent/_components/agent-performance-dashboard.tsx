"use client";

import React from "react";
import { Users, CheckCircle, TrendingUp, DollarSign, Award } from "lucide-react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { mockAgents, mockAgentPerformanceStats } from "@/data/agent-sub-agent.data";
import type { Agent } from "@/types/agent-sub-agent.types";

const rankColors = ["bg-amber-100 text-amber-700", "bg-gray-100 text-gray-600", "bg-orange-100 text-orange-700"];

export default function AgentPerformanceDashboard() {
  const sorted = [...mockAgents].sort((a, b) => b.commissionEarned - a.commissionEarned);

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "rank", title: "Rank",
      render: (_v, r) => { const idx = sorted.findIndex((a) => a.id === (r as unknown as Agent).id); return <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${rankColors[idx] || "bg-gray-50 text-gray-500"}`}>{idx + 1}</span>; },
    },
    { key: "name", title: "Agent Name" },
    { key: "company", title: "Company" },
    { key: "totalLeads", title: "Leads" },
    { key: "totalStudents", title: "Students" },
    { key: "conversionRate", title: "Conversion (%)", render: (_v, r) => { const a = r as unknown as Agent; return `${a.totalLeads > 0 ? ((a.totalStudents / a.totalLeads) * 100).toFixed(1) : 0}%`; } },
    { key: "commissionEarned", title: "Commission ($)", render: (_v, r) => { const a = r as unknown as Agent; return <span className="font-semibold text-emerald-600">${a.commissionEarned.toLocaleString()}</span>; } },
  ];

  return (
    <div className="space-y-6">
      <StatCardGrid>
        <StatCard label="Total Agents" value={String(mockAgentPerformanceStats.totalAgents)} icon={Users} color="bg-blue-50 text-blue-600" />
        <StatCard label="Active Agents" value={String(mockAgentPerformanceStats.activeAgents)} icon={CheckCircle} color="bg-green-50 text-green-600" />
        <StatCard label="Total Leads" value={String(mockAgentPerformanceStats.totalLeads)} icon={TrendingUp} color="bg-amber-50 text-amber-600" />
        <StatCard label="Total Commission" value={`$${mockAgentPerformanceStats.totalCommission.toLocaleString()}`} icon={DollarSign} color="bg-emerald-50 text-emerald-600" />
      </StatCardGrid>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award size={18} className="text-amber-500" />
          <h3 className="text-sm font-semibold text-gray-900">Leaderboard</h3>
        </div>
        <CommonTable
          title=""
          data={sorted as unknown as Record<string, unknown>[]}
          columns={columns}
          searchPlaceholder=""
          pageSize={10}
        />
      </div>
    </div>
  );
}
