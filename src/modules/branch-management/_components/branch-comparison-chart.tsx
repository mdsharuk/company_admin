"use client";

import React, { useState } from "react";
import { Card, Select, Row, Col, Progress, Tooltip } from "antd";
import type { BranchPerformance, PerformanceMetric } from "@/types/branch.types";
import { BarChart3 } from "lucide-react";

type BranchComparisonChartProps = {
  data: BranchPerformance[];
};

const metricOptions: { value: PerformanceMetric; label: string }[] = [
  { value: "leads", label: "Leads" },
  { value: "students", label: "Students" },
  { value: "applications", label: "Applications" },
  { value: "revenue", label: "Revenue" },
];

const metricColors: Record<PerformanceMetric, string> = {
  leads: "#1677ff",
  students: "#52c41a",
  applications: "#722ed1",
  revenue: "#fa8c16",
};

export function BranchComparisonChart({ data }: BranchComparisonChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<PerformanceMetric>("leads");

  const maxValue = Math.max(...data.map((item) => item[selectedMetric]));
  const selectedLabel = metricOptions.find((m) => m.value === selectedMetric)?.label;

  return (
    <Card
      title={
        <div className="flex items-center gap-2">
          <BarChart3 size={18} className="text-blue-600" />
          <span>Performance Comparison</span>
        </div>
      }
      extra={
        <Select
          value={selectedMetric}
          onChange={setSelectedMetric}
          options={metricOptions}
          className="!min-w-[120px]"
        />
      }
      className="!rounded-xl !border-gray-200"
    >
      <div className="space-y-4">
        {data.map((item) => {
          const shortName = item.branchName.split(" - ").pop() || item.branchName;
          const percentage = maxValue > 0 ? (item[selectedMetric] / maxValue) * 100 : 0;
          const displayValue =
            selectedMetric === "revenue"
              ? `$${(item[selectedMetric] / 1000).toFixed(0)}K`
              : item[selectedMetric].toLocaleString();

          return (
            <div key={item.branchId} className="group">
              <div className="flex items-center justify-between mb-1.5">
                <Tooltip title={item.branchName}>
                  <span className="text-sm font-medium text-gray-700 cursor-help">
                    {shortName}
                  </span>
                </Tooltip>
                <span className="text-sm font-semibold text-gray-900">
                  {displayValue}
                </span>
              </div>
              <Progress
                percent={percentage}
                strokeColor={metricColors[selectedMetric]}
                showInfo={false}
                size="small"
                className="!mb-0"
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 mb-3">Summary</p>
        <Row gutter={[16, 8]}>
          {data.map((item) => {
            const shortName = item.branchName.split(" - ").pop() || item.branchName;
            return (
              <Col span={8} key={item.branchId}>
                <div className="text-center p-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">{shortName}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {selectedMetric === "revenue"
                      ? `$${(item[selectedMetric] / 1000).toFixed(0)}K`
                      : item[selectedMetric].toLocaleString()}
                  </p>
                </div>
              </Col>
            );
          })}
        </Row>
      </div>
    </Card>
  );
}
