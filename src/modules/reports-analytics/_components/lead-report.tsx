"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockLeadReport, reportChartColors } from "@/data/reports-analytics.data";
import { Users, UserCheck, Clock, XCircle } from "lucide-react";

export default function LeadReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockLeadReport, []);

  const totalLeads = data.reduce((s, r) => s + r.count, 0);
  const totalConverted = data.reduce((s, r) => s + r.converted, 0);
  const pending = data.filter((r) => r.status === "Pending").reduce((s, r) => s + r.count, 0);
  const lost = data.filter((r) => r.status === "Lost").reduce((s, r) => s + r.count, 0);

  const chartData = ["Website", "Referral", "Social Media", "Agent", "Walk-in"].map((src) => {
    const rows = data.filter((r) => r.source === src);
    return {
      label: src.slice(0, 6),
      values: [
        rows.filter((r) => r.status === "Converted").reduce((s, r) => s + r.count, 0),
        rows.filter((r) => r.status === "Pending").reduce((s, r) => s + r.count, 0),
        rows.filter((r) => r.status === "Lost").reduce((s, r) => s + r.count, 0),
      ],
    };
  });

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "source", title: "Source", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.source)}</span> },
    { key: "status", title: "Status", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.status)}</span> },
    { key: "count", title: "Count", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.count)}</span> },
    { key: "converted", title: "Converted", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.converted)}</span> },
    { key: "conversionRate", title: "Conv. Rate", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">{String(r.conversionRate)}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard label="Total Leads" value={String(totalLeads)} icon={Users} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Converted" value={String(totalConverted)} icon={UserCheck} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Pending" value={String(pending)} icon={Clock} color="bg-yellow-50 text-yellow-600" />
        <ReportStatCard label="Lost" value={String(lost)} icon={XCircle} color="bg-red-50 text-red-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Lead Source Breakdown</h3>
        <BarChart data={chartData} colors={reportChartColors.lead.colors} labels={reportChartColors.lead.labels} height={180} />
      </div>
      <CommonTable title="Lead Details" description="Source, status, and conversion breakdown" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.source).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
