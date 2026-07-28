"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockAgentReport, reportChartColors } from "@/data/reports-analytics.data";
import { Users, UserCheck, DollarSign, TrendingUp } from "lucide-react";

export default function AgentReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockAgentReport, []);

  const totalLeads = data.reduce((s, r) => s + r.leadsGenerated, 0);
  const totalConverted = data.reduce((s, r) => s + r.converted, 0);
  const totalCommission = data.reduce((s, r) => s + r.commission, 0);
  const totalRevenue = data.reduce((s, r) => s + r.revenue, 0);

  const chartData = data.map((r) => ({
    label: r.agent.split(" ")[0],
    values: [r.leadsGenerated, r.converted, Math.round(r.commission / 100)],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "agent", title: "Agent", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.agent)}</span> },
    { key: "leadsGenerated", title: "Leads", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.leadsGenerated)}</span> },
    { key: "converted", title: "Converted", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">{String(r.converted)}</span> },
    { key: "conversionRate", title: "Conv. Rate", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-blue-600">{String(r.conversionRate)}</span> },
    { key: "commission", title: "Commission", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">${Number(r.commission).toLocaleString()}</span> },
    { key: "revenue", title: "Revenue", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">${Number(r.revenue).toLocaleString()}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard label="Total Leads" value={String(totalLeads)} icon={Users} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Total Converted" value={String(totalConverted)} icon={UserCheck} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Total Commission" value={`$${totalCommission.toLocaleString()}`} icon={DollarSign} color="bg-yellow-50 text-yellow-600" />
        <ReportStatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={TrendingUp} color="bg-purple-50 text-purple-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Agent-wise Performance</h3>
        <BarChart data={chartData} colors={reportChartColors.agent.colors} labels={reportChartColors.agent.labels} height={180} />
      </div>
      <CommonTable title="Agent Details" description="Agent-wise leads, conversions, and commission" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.agent).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
