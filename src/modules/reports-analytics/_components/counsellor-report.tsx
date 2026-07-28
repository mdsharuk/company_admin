"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockCounsellorReport, reportChartColors } from "@/data/reports-analytics.data";
import { Users, UserCheck, Clock } from "lucide-react";

export default function CounsellorReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockCounsellorReport, []);

  const totalLeads = data.reduce((s, r) => s + r.leadsAssigned, 0);
  const totalConverted = data.reduce((s, r) => s + r.converted, 0);
  const totalPending = data.reduce((s, r) => s + r.pending, 0);

  const chartData = data.map((r) => ({
    label: r.counsellor.split(" ")[0],
    values: [r.leadsAssigned, r.converted, r.pending],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "counsellor", title: "Counsellor", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.counsellor)}</span> },
    { key: "leadsAssigned", title: "Leads Assigned", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.leadsAssigned)}</span> },
    { key: "converted", title: "Converted", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">{String(r.converted)}</span> },
    { key: "conversionRate", title: "Conv. Rate", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-blue-600">{String(r.conversionRate)}</span> },
    { key: "pending", title: "Pending", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.pending)}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ReportStatCard label="Total Leads Assigned" value={String(totalLeads)} icon={Users} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Total Converted" value={String(totalConverted)} icon={UserCheck} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Total Pending" value={String(totalPending)} icon={Clock} color="bg-yellow-50 text-yellow-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Counsellor Performance</h3>
        <BarChart data={chartData} colors={reportChartColors.counsellor.colors} labels={reportChartColors.counsellor.labels} height={180} />
      </div>
      <CommonTable title="Counsellor Details" description="Lead and conversion performance per counsellor" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.counsellor).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
