"use client";

import React from "react";
import { Card, Row, Col } from "antd";
import {
  Users,
  GraduationCap,
  FileText,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

type BranchPerformanceStatsProps = {
  leads: number;
  students: number;
  applications: number;
  revenue: number;
  leadsChange?: string;
  studentsChange?: string;
  applicationsChange?: string;
  revenueChange?: string;
};

const statCards = [
  { key: "leads", label: "Total Leads", icon: Users, color: "#1677ff", bg: "#e6f4ff" },
  { key: "students", label: "Total Students", icon: GraduationCap, color: "#52c41a", bg: "#f6ffed" },
  { key: "applications", label: "Total Applications", icon: FileText, color: "#722ed1", bg: "#f9f0ff" },
  { key: "revenue", label: "Revenue", icon: DollarSign, color: "#fa8c16", bg: "#fff7e6" },
];

export function BranchPerformanceStats({
  leads,
  students,
  applications,
  revenue,
  leadsChange,
  studentsChange,
  applicationsChange,
  revenueChange,
}: BranchPerformanceStatsProps) {
  const values: Record<string, number> = { leads, students, applications, revenue };
  const changes: Record<string, string | undefined> = {
    leads: leadsChange,
    students: studentsChange,
    applications: applicationsChange,
    revenue: revenueChange,
  };

  return (
    <Row gutter={[16, 16]}>
      {statCards.map((stat) => {
        const Icon = stat.icon;
        const value = values[stat.key];
        const change = changes[stat.key];
        const isPositive = change && !change.startsWith("-");

        return (
          <Col xs={24} sm={12} lg={6} key={stat.key}>
            <Card className="!rounded-xl !border-gray-200 hover:!shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: stat.bg }}
                >
                  <Icon size={20} style={{ color: stat.color }} />
                </div>
                {change && (
                  <span
                    className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                      isPositive ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {change}
                  </span>
                )}
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-900">
                  {stat.key === "revenue"
                    ? `$${(value / 1000).toFixed(0)}K`
                    : value.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}
