"use client";

import React from "react";
import { Target, TrendingUp, Users, DollarSign } from "lucide-react";
import { StatCard, StatCardGrid } from "@/modules/@common/stat-card";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart, type BarChartData } from "@/modules/@common/bar-chart";
import { mockCampaigns } from "@/data/marketing.data";
import type { Campaign } from "@/types/marketing.types";

export default function CampaignPerformanceDashboard() {
  const activeCampaigns = mockCampaigns.filter((c) => c.status === "Active").length;
  const totalLeads = mockCampaigns.reduce((s, c) => s + c.leadsGenerated, 0);
  const totalSpend = mockCampaigns.reduce((s, c) => s + c.spent, 0);

  const chartData: BarChartData[] = mockCampaigns
    .filter((c) => c.leadsGenerated > 0)
    .map((c) => ({
      label: c.name.length > 15 ? c.name.slice(0, 15) + "..." : c.name,
      values: [
        c.spent / c.leadsGenerated,
        c.leadsGenerated > 0 ? (c.conversions / c.leadsGenerated) * 100 : 0,
      ],
    }));

  const sorted = [...mockCampaigns].sort((a, b) => {
    const aRate = a.leadsGenerated > 0 ? (a.conversions / a.leadsGenerated) * 100 : 0;
    const bRate = b.leadsGenerated > 0 ? (b.conversions / b.leadsGenerated) * 100 : 0;
    return bRate - aRate;
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "name", title: "Campaign" },
    { key: "channel", title: "Channel", render: (_v, r) => { const c = r as unknown as Campaign; return <span className="text-xs">{c.channel}</span>; } },
    { key: "budget", title: "Budget ($)", render: (_v, r) => { const c = r as unknown as Campaign; return `$${c.budget.toLocaleString()}`; } },
    { key: "spent", title: "Spent ($)", render: (_v, r) => { const c = r as unknown as Campaign; return `$${c.spent.toLocaleString()}`; } },
    { key: "leadsGenerated", title: "Leads" },
    { key: "conversions", title: "Conversions" },
    { key: "costPerLead", title: "Cost/Lead ($)", render: (_v, r) => { const c = r as unknown as Campaign; return c.leadsGenerated > 0 ? `$${(c.spent / c.leadsGenerated).toFixed(2)}` : "$0"; } },
    { key: "convRate", title: "Conv. Rate (%)", render: (_v, r) => { const c = r as unknown as Campaign; return <span className="font-semibold">{c.leadsGenerated > 0 ? ((c.conversions / c.leadsGenerated) * 100).toFixed(1) : 0}%</span>; } },
  ];

  return (
    <div className="space-y-6">
      <StatCardGrid>
        <StatCard label="Total Campaigns" value={String(mockCampaigns.length)} icon={Target} color="bg-blue-50 text-blue-600" />
        <StatCard label="Active Campaigns" value={String(activeCampaigns)} icon={TrendingUp} color="bg-green-50 text-green-600" />
        <StatCard label="Total Leads Generated" value={String(totalLeads)} icon={Users} color="bg-amber-50 text-amber-600" />
        <StatCard label="Total Spend" value={`$${totalSpend.toLocaleString()}`} icon={DollarSign} color="bg-rose-50 text-rose-600" />
      </StatCardGrid>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Cost per Lead vs Conversion Rate</h3>
        <BarChart data={chartData} colors={["bg-blue-500", "bg-emerald-500"]} labels={["Cost per Lead ($)", "Conversion Rate (%)"]} />
      </div>

      <CommonTable
        title="Campaign Comparison"
        description="Ranked by conversion rate"
        data={sorted as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder=""
        pageSize={10}
      />
    </div>
  );
}
