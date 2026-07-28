"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockVisaReport, reportChartColors } from "@/data/reports-analytics.data";
import { CheckCircle, XCircle, Clock, Send } from "lucide-react";

export default function VisaReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockVisaReport, []);

  const total = data.length;
  const approved = data.filter((r) => r.status === "Approved").length;
  const submitted = data.filter((r) => r.status === "Submitted").length;
  const refused = data.filter((r) => r.status === "Refused").length;
  const pending = data.filter((r) => r.status === "Pending").length;

  const chartData = [
    { label: "Approved", values: [approved, 0, 0, 0] },
    { label: "Submitted", values: [0, submitted, 0, 0] },
    { label: "Refused", values: [0, 0, refused, 0] },
    { label: "Pending", values: [0, 0, 0, pending] },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "student", title: "Student", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.student)}</span> },
    { key: "country", title: "Country", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.country)}</span> },
    { key: "visaType", title: "Visa Type", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.visaType)}</span> },
    { key: "status", title: "Status", render: (_: unknown, r: Record<string, unknown>) => {
      const s = String(r.status);
      const c = s === "Approved" ? "bg-green-100 text-green-700" : s === "Submitted" ? "bg-blue-100 text-blue-700" : s === "Refused" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-600";
      return <span className={`text-xs px-2 py-1 rounded-full ${c}`}>{s}</span>;
    }},
    { key: "submittedDate", title: "Submitted", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.submittedDate) || "-"}</span> },
    { key: "decisionDate", title: "Decision", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.decisionDate) || "-"}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard label="Total Visa Files" value={String(total)} icon={Send} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Approved" value={String(approved)} icon={CheckCircle} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Submitted" value={String(submitted)} icon={Clock} color="bg-yellow-50 text-yellow-600" />
        <ReportStatCard label="Refused" value={String(refused)} icon={XCircle} color="bg-red-50 text-red-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Visa Decision Breakdown</h3>
        <BarChart data={chartData} colors={reportChartColors.visa.colors} labels={reportChartColors.visa.labels} height={180} />
      </div>
      <CommonTable title="Visa Details" description="Approval, refusal, and pending breakdown" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.student).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
