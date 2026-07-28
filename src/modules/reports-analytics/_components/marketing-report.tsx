"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockMarketingReport, reportChartColors } from "@/data/reports-analytics.data";
import { Megaphone, DollarSign, Users, Target } from "lucide-react";

export default function MarketingReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockMarketingReport, []);

  const totalCost = data.reduce((s, r) => s + r.cost, 0);
  const totalLeads = data.reduce((s, r) => s + r.leads, 0);
  const totalConversions = data.reduce((s, r) => s + r.conversions, 0);
  const avgCostPerLead = Math.round(totalCost / totalLeads);

  const chartData = data.map((r) => ({
    label: r.campaign.split(" ")[0],
    values: [Math.round(r.cost / 100), r.leads, r.conversions],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "campaign", title: "Campaign", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.campaign)}</span> },
    { key: "channel", title: "Channel", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.channel)}</span> },
    { key: "cost", title: "Cost", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-red-600">${Number(r.cost).toLocaleString()}</span> },
    { key: "leads", title: "Leads", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.leads)}</span> },
    { key: "conversions", title: "Conversions", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">{String(r.conversions)}</span> },
    { key: "costPerLead", title: "Cost/Lead", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">${String(r.costPerLead)}</span> },
    { key: "roi", title: "ROI", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-blue-600">{String(r.roi)}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard label="Total Cost" value={`$${totalCost.toLocaleString()}`} icon={DollarSign} color="bg-red-50 text-red-600" />
        <ReportStatCard label="Total Leads" value={String(totalLeads)} icon={Users} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Total Conversions" value={String(totalConversions)} icon={Target} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Avg Cost/Lead" value={`$${avgCostPerLead}`} icon={Megaphone} color="bg-purple-50 text-purple-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Campaign Cost vs Leads vs Conversions</h3>
        <BarChart data={chartData} colors={reportChartColors.marketing.colors} labels={reportChartColors.marketing.labels} height={180} />
      </div>
      <CommonTable title="Marketing Details" description="Campaign cost vs leads vs conversions" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.campaign).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
