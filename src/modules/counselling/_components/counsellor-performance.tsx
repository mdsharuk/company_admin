"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import type { CounsellorPerformanceStat } from "@/types/counselling.types";
import { Star } from "lucide-react";

type CounsellorPerformanceProps = {
  data: CounsellorPerformanceStat[];
};

export function CounsellorPerformance({ data }: CounsellorPerformanceProps) {
  const chartData = data.map((c) => ({
    label: c.counsellorName.split(" ")[0],
    values: [c.converted, c.totalLeads - c.converted],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "counsellorName",
      title: "Counsellor",
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {stat.counsellorName}
          </span>
        );
      },
    },
    {
      key: "totalLeads",
      title: "Total Leads",
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <span className="text-sm font-medium text-gray-900">
            {stat.totalLeads}
          </span>
        );
      },
    },
    {
      key: "converted",
      title: "Converted",
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <span className="text-sm text-emerald-600 font-medium">
            {stat.converted}
          </span>
        );
      },
    },
    {
      key: "conversionRate",
      title: "Conversion Rate",
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        const rate = stat.conversionRate;
        const color =
          rate >= 40
            ? "text-emerald-600"
            : rate >= 30
              ? "text-amber-600"
              : "text-red-500";
        return (
          <div className="flex items-center gap-2">
            <div className="w-16 bg-gray-100 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-blue-500"
                style={{ width: `${rate}%` }}
              />
            </div>
            <span className={`text-sm font-medium ${color}`}>{rate}%</span>
          </div>
        );
      },
    },
    {
      key: "followUpsCompleted",
      title: "Follow-ups Done",
      hideOnMobile: true,
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <span className="text-sm text-gray-600">
            {stat.followUpsCompleted}/{stat.followUpsCompleted + stat.followUpsPending}
          </span>
        );
      },
    },
    {
      key: "avgResponseTime",
      title: "Avg Response",
      hideOnMobile: true,
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <span className="text-sm text-gray-600">{stat.avgResponseTime}</span>
        );
      },
    },
    {
      key: "rating",
      title: "Rating",
      hideOnMobile: true,
      render: (_value, record) => {
        const stat = record as unknown as CounsellorPerformanceStat;
        return (
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-medium text-gray-700">
              {stat.rating}
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <CommonTable
        title="Counsellor Performance"
        description="Conversion rate and follow-up completion metrics"
        data={data as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder="Search by counsellor name..."
        searchKey={(record, searchTerm) => {
          const stat = record as unknown as CounsellorPerformanceStat;
          return stat.counsellorName.toLowerCase().includes(searchTerm);
        }}
        pageSize={10}
      />

      <div className="bg-white rounded-[5px] border border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          Conversion Comparison
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Converted vs remaining leads by counsellor
        </p>
        <BarChart
          data={chartData}
          colors={["bg-emerald-500", "bg-gray-300"]}
          labels={["Converted", "Remaining"]}
          height={200}
        />
      </div>
    </div>
  );
}
