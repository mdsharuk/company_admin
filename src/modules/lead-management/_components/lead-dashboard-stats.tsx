"use client";

import React from "react";
import { Card, Row, Col } from "antd";
import { Users, UserPlus, Flame, CheckCircle, XCircle } from "lucide-react";

type StatCard = {
  label: string;
  value: number;
  change: string;
  up: boolean;
  icon: React.ElementType;
  color: string;
  bg: string;
};

const statCards: StatCard[] = [
  { label: "Total Leads", value: 1284, change: "+12.5%", up: true, icon: Users, color: "#3B82F6", bg: "#EFF6FF" },
  { label: "New Leads", value: 186, change: "+24.1%", up: true, icon: UserPlus, color: "#10B981", bg: "#ECFDF5" },
  { label: "Hot Leads", value: 94, change: "+8.7%", up: true, icon: Flame, color: "#F97316", bg: "#FFF7ED" },
  { label: "Converted", value: 412, change: "+18.3%", up: true, icon: CheckCircle, color: "#8B5CF6", bg: "#F5F3FF" },
  { label: "Lost Leads", value: 67, change: "-3.2%", up: false, icon: XCircle, color: "#EF4444", bg: "#FEF2F2" },
];

export function LeadDashboardStats() {
  return (
    <Row gutter={[16, 16]}>
      {statCards.map((stat) => {
        const Icon = stat.icon;
        const isPositive = stat.up;

        return (
          <Col xs={24} sm={12} lg={6} key={stat.label} className={stat.label === "Lost Leads" ? "col-span-full lg:col-span-1" : ""}>
            <Card className="!rounded-xl !border-gray-200 hover:!shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl" style={{ backgroundColor: stat.bg }}>
                  <Icon size={20} style={{ color: stat.color }} />
                </div>
                <span
                  className={`inline-flex items-center gap-0.5 text-xs font-medium ${
                    isPositive ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
                <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
              </div>
            </Card>
          </Col>
        );
      })}
    </Row>
  );
}
