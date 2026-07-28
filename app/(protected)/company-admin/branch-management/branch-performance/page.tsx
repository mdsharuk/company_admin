"use client";

import React, { useState, useMemo } from "react";
import {
  BranchPerformanceStats,
  BranchComparisonChart,
  BranchPerformanceTable,
} from "@/modules/branch-management/_components";
import { mockBranchPerformance, mockBranches } from "@/data/branch.data";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Select, Tabs } from "antd";
import { BarChart3, Trophy, TrendingUp } from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function BranchManagementBranchPerformancePage() {
  const searchParams = useSearchParams();
  const branchIdParam = searchParams.get("branch");

  const [selectedBranch, setSelectedBranch] = useState<string>(branchIdParam || "all");

  const selectedBranchData = useMemo(() => {
    if (selectedBranch === "all") {
      return mockBranchPerformance.reduce(
        (acc, item) => ({
          leads: acc.leads + item.leads,
          students: acc.students + item.students,
          applications: acc.applications + item.applications,
          revenue: acc.revenue + item.revenue,
        }),
        { leads: 0, students: 0, applications: 0, revenue: 0 }
      );
    }
    return mockBranchPerformance.find((b) => b.branchId === selectedBranch) || {
      leads: 0,
      students: 0,
      applications: 0,
      revenue: 0,
    };
  }, [selectedBranch]);

  const selectedBranchInfo = mockBranches.find((b) => b.id === selectedBranch);

  const tabItems = [
    {
      key: "overview",
      label: (
        <span className="flex items-center gap-1.5">
          <BarChart3 size={14} />
          Overview
        </span>
      ),
      children: (
        <div className="space-y-6">
          <BranchPerformanceStats
            leads={selectedBranchData.leads}
            students={selectedBranchData.students}
            applications={selectedBranchData.applications}
            revenue={selectedBranchData.revenue}
            leadsChange="+12.5%"
            studentsChange="+8.3%"
            applicationsChange="+15.2%"
            revenueChange="+22.1%"
          />
          <BranchComparisonChart data={mockBranchPerformance} />
        </div>
      ),
    },
    {
      key: "ranking",
      label: (
        <span className="flex items-center gap-1.5">
          <Trophy size={14} />
          Ranking
        </span>
      ),
      children: <BranchPerformanceTable data={mockBranchPerformance} />,
    },
    {
      key: "growth",
      label: (
        <span className="flex items-center gap-1.5">
          <TrendingUp size={14} />
          Growth Analysis
        </span>
      ),
      children: (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <TrendingUp size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 font-medium">Growth Analysis</p>
          <p className="text-sm text-gray-400 mt-1">
            Detailed growth analytics will be available soon
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Performance</h1>
        <p className="text-sm text-gray-500 mt-1">
          {selectedBranchInfo
            ? `Performance metrics for ${selectedBranchInfo.name}`
            : "Performance metrics across all branches"}
        </p>
      </div>

      {/* Branch Selector */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200">
        <span className="text-sm font-medium text-gray-700">View Performance for:</span>
        <Select
          value={selectedBranch}
          onChange={setSelectedBranch}
          className="!min-w-[250px]"
          placeholder="Select a branch"
          options={[
            { label: "All Branches (Combined)", value: "all" },
            ...mockBranches.map((b) => ({ label: b.name, value: b.id })),
          ]}
        />
      </div>

      {/* Tabs */}
      <Tabs items={tabItems} />
    </div>
  );
}
