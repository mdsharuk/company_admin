"use client";

import React from "react";
import {
  CommonTable,
  type CommonTableColumn,
} from "@/modules/@common/table/CommonTable";
import { BarChart } from "@/modules/@common/bar-chart";
import type { AgentPerformance } from "@/types/call-center.types";

type AgentPerformanceTableProps = {
  data: AgentPerformance[];
};

export function AgentPerformanceTable({ data }: AgentPerformanceTableProps) {
  const chartData = data.map((a) => ({
    label: a.agentName.split(" ")[0],
    values: [a.connected, a.missed],
  }));

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "agentName",
      title: "Agent Name",
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        return (
          <span className="font-semibold text-gray-900 text-sm">
            {agent.agentName}
          </span>
        );
      },
    },
    {
      key: "totalCalls",
      title: "Total Calls",
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        return (
          <span className="text-sm font-medium text-gray-900">
            {agent.totalCalls}
          </span>
        );
      },
    },
    {
      key: "connected",
      title: "Connected",
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        return (
          <span className="text-sm text-emerald-600 font-medium">
            {agent.connected}
          </span>
        );
      },
    },
    {
      key: "missed",
      title: "Missed",
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        return (
          <span className="text-sm text-red-500 font-medium">
            {agent.missed}
          </span>
        );
      },
    },
    {
      key: "avgDuration",
      title: "Avg Duration",
      hideOnMobile: true,
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        return (
          <span className="text-sm text-gray-600">{agent.avgDuration}</span>
        );
      },
    },
    {
      key: "conversionRate",
      title: "Conversion Rate",
      hideOnMobile: true,
      render: (_value, record) => {
        const agent = record as unknown as AgentPerformance;
        const rate = agent.conversionRate;
        const color =
          rate >= 30
            ? "text-emerald-600"
            : rate >= 20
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
  ];

  return (
    <div className="space-y-6">
      <CommonTable
        title="Agent Performance"
        description="Performance metrics for all call center agents"
        data={data as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder="Search by agent name..."
        searchKey={(record, searchTerm) => {
          const agent = record as unknown as AgentPerformance;
          return agent.agentName.toLowerCase().includes(searchTerm);
        }}
        pageSize={10}
      />

      <div className="bg-white rounded-[5px] border border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.04)] p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          Agent Comparison
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Connected vs Missed calls by agent
        </p>
        <BarChart
          data={chartData}
          colors={["bg-emerald-500", "bg-red-400"]}
          labels={["Connected", "Missed"]}
          height={200}
        />
      </div>
    </div>
  );
}
