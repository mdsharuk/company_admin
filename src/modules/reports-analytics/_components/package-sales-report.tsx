"use client";

import React, { useState, useMemo } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import { FilterBar, ExportButtons, ReportStatCard } from "./report-layout";
import { mockPackageSales, reportChartColors } from "@/data/reports-analytics.data";
import { Package, TrendingUp, DollarSign } from "lucide-react";

export default function PackageSalesReportComponent() {
  const [dateFrom, setDateFrom] = useState("2026-07-01");
  const [dateTo, setDateTo] = useState("2026-07-31");
  const [branch, setBranch] = useState("all");
  const [user, setUser] = useState("all");

  const data = useMemo(() => mockPackageSales, []);

  const totalUnits = data.reduce((s, r) => s + r.unitsSold, 0);
  const totalRevenue = data.reduce((s, r) => s + r.revenue, 0);
  const avgPrice = Math.round(totalRevenue / totalUnits);

  const chartData = data.map((r) => ({
    label: r.packageName.split(" ")[0],
    values: [r.unitsSold, Math.round(r.revenue / 100)],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    { key: "packageName", title: "Package Name", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.packageName)}</span> },
    { key: "category", title: "Category", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">{String(r.category)}</span> },
    { key: "unitsSold", title: "Units Sold", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-gray-900">{String(r.unitsSold)}</span> },
    { key: "revenue", title: "Revenue", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm font-medium text-green-600">${Number(r.revenue).toLocaleString()}</span> },
    { key: "avgPrice", title: "Avg Price", render: (_: unknown, r: Record<string, unknown>) => <span className="text-sm text-gray-700">${Number(r.avgPrice).toLocaleString()}</span> },
  ];

  return (
    <div className="space-y-6">
      <FilterBar dateFrom={dateFrom} dateTo={dateTo} branch={branch} user={user} onDateFromChange={setDateFrom} onDateToChange={setDateTo} onBranchChange={setBranch} onUserChange={setUser} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <ReportStatCard label="Total Packages Sold" value={String(totalUnits)} icon={Package} color="bg-blue-50 text-blue-600" />
        <ReportStatCard label="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} color="bg-green-50 text-green-600" />
        <ReportStatCard label="Avg Price" value={`$${avgPrice.toLocaleString()}`} icon={TrendingUp} color="bg-purple-50 text-purple-600" />
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Package Sales by Revenue</h3>
        <BarChart data={chartData} colors={reportChartColors.packageSales.colors} labels={reportChartColors.packageSales.labels} height={180} />
      </div>
      <CommonTable title="Package Sales Details" description="Which packages sold best, by revenue and volume" columns={columns} data={data as Record<string, unknown>[]} searchKey={(r: Record<string, unknown>, term: string) => String(r.packageName).toLowerCase().includes(term)} />
      <div className="flex justify-end"><ExportButtons onPdf={() => {}} onExcel={() => {}} /></div>
    </div>
  );
}
