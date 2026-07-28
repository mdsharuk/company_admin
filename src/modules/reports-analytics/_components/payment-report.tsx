"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockPaymentReport, reportChartColors } from "@/data/reports-analytics.data";
import { DollarSign, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export default function PaymentReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockPaymentReport, []);

  const totalRevenue = data.reduce((s, r) => s + r.amount, 0);
  const totalPaid = data.reduce((s, r) => s + r.paid, 0);
  const totalDue = data.reduce((s, r) => s + r.due, 0);

  const chartData = [
    { label: "Revenue", values: [0, 0, 0] },
    { label: "Paid", values: [0, Math.round(totalPaid / 100), 0] },
    { label: "Due", values: [0, 0, Math.round(totalDue / 100)] },
  ];

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "student", title: "Student", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.student)}</span> },
    { key: "invoiceNo", title: "Invoice No", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.invoiceNo)}</span> },
    { key: "amount", title: "Amount", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">${Number(r.amount).toLocaleString()}</span> },
    { key: "paid", title: "Paid", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-green-600">${Number(r.paid).toLocaleString()}</span> },
    { key: "due", title: "Due", render: (_: unknown, r: Record<string, unknown>) => <span className={`text-sm ${Number(r.due) > 0 ? "text-red-600" : "text-gray-400"}`}>${Number(r.due).toLocaleString()}</span> },
    { key: "status", title: "Status", render: (_: unknown, r: Record<string, unknown>) => {
      const s = String(r.status);
      const c = s === "Paid" ? "bg-green-100 text-green-700" : s === "Partial" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700";
      return <span className={`text-xs px-2 py-1 rounded-full ${c}`}>{s}</span>;
    }},
    { key: "date", title: "Date", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.date)}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ReportStatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Total Paid" value={`$${totalPaid.toLocaleString()}`} icon={CheckCircle} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Total Due" value={`$${totalDue.toLocaleString()}`} icon={AlertTriangle} color="bg-red-50 text-red-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Revenue vs Due</h3>
        <BarChart data={[{ label: "Revenue", values: [Math.round(totalRevenue / 100)] }, { label: "Paid", values: [Math.round(totalPaid / 100)] }, { label: "Due", values: [Math.round(totalDue / 100)] }]} colors={reportChartColors.payment.colors} labels={reportChartColors.payment.labels} height={180} />
      </div>
      <CommonTable title="Payment Details" description="Revenue, due, and paid summary" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.student).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
