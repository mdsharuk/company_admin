"use client";

import React, { useState } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import type { BranchPerformance, PerformanceMetric } from "@/types/branch.types";
import { Trophy, ArrowUp, ArrowDown, Minus } from "lucide-react";

type BranchPerformanceTableProps = {
  data: BranchPerformance[];
};

type SortConfig = {
  key: PerformanceMetric;
  direction: "asc" | "desc";
};

export function BranchPerformanceTable({ data }: BranchPerformanceTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: "revenue", direction: "desc" });

  const sortedData = [...data].sort((a, b) => {
    const multiplier = sortConfig.direction === "asc" ? 1 : -1;
    return (a[sortConfig.key] - b[sortConfig.key]) * multiplier;
  });

  const handleSort = (key: PerformanceMetric) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "desc" ? "asc" : "desc",
    }));
  };

  const SortButton = ({ metricKey, label }: { metricKey: PerformanceMetric; label: string }) => (
    <button
      onClick={() => handleSort(metricKey)}
      className="flex items-center gap-1 hover:text-blue-600 transition-colors font-semibold"
    >
      {label}
      {sortConfig.key === metricKey ? (
        sortConfig.direction === "desc" ? (
          <ArrowDown size={12} className="text-blue-600" />
        ) : (
          <ArrowUp size={12} className="text-blue-600" />
        )
      ) : (
        <Minus size={12} className="text-gray-300" />
      )}
    </button>
  );

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "rank",
      title: "#",
      widthClassName: "w-16",
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        const rank = sortedData.findIndex((d) => d.branchId === perf.branchId) + 1;
        return (
          <div className="flex items-center gap-2">
            {rank === 1 ? (
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-amber-50 border border-amber-200">
                <Trophy size={14} className="text-amber-500" />
              </div>
            ) : rank === 2 ? (
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 border border-gray-200">
                <Trophy size={14} className="text-gray-400" />
              </div>
            ) : rank === 3 ? (
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-orange-50 border border-orange-200">
                <Trophy size={14} className="text-orange-400" />
              </div>
            ) : (
              <span className="flex items-center justify-center w-7 h-7 text-sm font-medium text-gray-500">
                {rank}
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: "branchName",
      title: "Branch",
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        return (
          <div>
            <p className="font-semibold text-gray-900 text-sm">{perf.branchName}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-600 border border-blue-100">
                {perf.conversionRate}% conversion
              </span>
            </div>
          </div>
        );
      },
    },
    {
      key: "leads",
      title: <SortButton metricKey="leads" label="Leads" /> as unknown as string,
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        return (
          <span className="inline-flex items-center justify-center min-w-[32px] h-7 px-2 text-sm font-semibold text-blue-700 bg-blue-50 rounded-full border border-blue-100">
            {perf.leads.toLocaleString()}
          </span>
        );
      },
    },
    {
      key: "students",
      title: <SortButton metricKey="students" label="Students" /> as unknown as string,
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        return (
          <span className="inline-flex items-center justify-center min-w-[32px] h-7 px-2 text-sm font-semibold text-green-700 bg-green-50 rounded-full border border-green-100">
            {perf.students.toLocaleString()}
          </span>
        );
      },
    },
    {
      key: "applications",
      title: <SortButton metricKey="applications" label="Applications" /> as unknown as string,
      hideOnMobile: true,
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        return (
          <span className="inline-flex items-center justify-center min-w-[32px] h-7 px-2 text-sm font-semibold text-purple-700 bg-purple-50 rounded-full border border-purple-100">
            {perf.applications.toLocaleString()}
          </span>
        );
      },
    },
    {
      key: "revenue",
      title: <SortButton metricKey="revenue" label="Revenue" /> as unknown as string,
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        return (
          <span className="text-sm font-bold text-gray-900">
            ${perf.revenue.toLocaleString()}
          </span>
        );
      },
    },
    {
      key: "growthRate",
      title: "Growth",
      hideOnMobile: true,
      render: (_value, record) => {
        const perf = record as unknown as BranchPerformance;
        const isPositive = perf.growthRate > 0;
        const isNeutral = perf.growthRate === 0;

        return (
          <span
            className={`inline-flex items-center gap-0.5 text-sm font-semibold ${
              isPositive
                ? "text-emerald-600"
                : isNeutral
                  ? "text-gray-500"
                  : "text-red-500"
            }`}
          >
            {isPositive ? (
              <ArrowUp size={14} />
            ) : isNeutral ? (
              <Minus size={14} />
            ) : (
              <ArrowDown size={14} />
            )}
            {Math.abs(perf.growthRate)}%
          </span>
        );
      },
    },
  ];

  return (
    <CommonTable
      title="Branch Performance Ranking"
      description="Rankings based on selected metric (click column headers to sort)"
      data={sortedData as unknown as Record<string, unknown>[]}
      columns={columns}
      searchPlaceholder="Search branches..."
      pageSize={10}
      searchKey={(record, searchTerm) => {
        const perf = record as unknown as BranchPerformance;
        return perf.branchName.toLowerCase().includes(searchTerm);
      }}
    />
  );
}
