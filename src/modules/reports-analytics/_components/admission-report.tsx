"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockAdmissionReport, reportChartColors } from "@/data/reports-analytics.data";
import { FileText, CheckCircle, XCircle, Clock } from "lucide-react";

export default function AdmissionReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockAdmissionReport, []);

  const total = data.length;
  const offers = data.filter((r) => r.status === "Offer Received").length;
  const submitted = data.filter((r) => r.status === "Submitted").length;
  const rejected = data.filter((r) => r.status === "Rejected").length;

  const chartData = [
    { label: "Offer", values: [offers, 0, 0, 0] },
    { label: "Submit", values: [0, submitted, 0, 0] },
    { label: "Reject", values: [0, 0, rejected, 0] },
    { label: "Pending", values: [0, 0, 0, total - offers - submitted - rejected] },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "student", title: "Student", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.student)}</span> },
    { key: "university", title: "University", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.university)}</span> },
    { key: "program", title: "Program", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.program)}</span> },
    { key: "status", title: "Status", render: (_: unknown, r: Record<string, unknown>) => {
      const s = String(r.status);
      const c = s === "Offer Received" ? "bg-green-100 text-green-700" : s === "Submitted" ? "bg-blue-100 text-blue-700" : s === "Rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700";
      return <span className={`text-xs px-2 py-1 rounded-full ${c}`}>{s}</span>;
    }},
    { key: "offerLetterDate", title: "Offer Date", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.offerLetterDate) || "-"}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ReportStatCard label="Total Applications" value={String(total)} icon={FileText} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Offers Received" value={String(offers)} icon={CheckCircle} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Submitted" value={String(submitted)} icon={Clock} color="bg-yellow-50 text-yellow-600" />
        <ReportStatCard label="Rejected" value={String(rejected)} icon={XCircle} color="bg-red-50 text-red-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Application Outcomes</h3>
        <BarChart data={chartData} colors={reportChartColors.admission.colors} labels={reportChartColors.admission.labels} height={180} />
      </div>
      <CommonTable title="Admission Details" description="Application and offer-letter outcomes" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.student).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
