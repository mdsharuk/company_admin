"use client";

import React from "react";
import {
  Users,
  GraduationCap,
  FileText,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
} from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import {
  COMPANY_DASHBOARD_STATS,
  RECENT_LEADS,
  LEAD_STATUS_BREAKDOWN,
  APPLICATION_SUMMARY,
} from "./dashboard.constants";

function StatCard({
  title,
  value,
  change,
  changeType,
  icon: Icon,
  iconBg,
}: {
  title: string;
  value: string;
  change: string;
  changeType: "up" | "down" | "neutral";
  icon: React.ElementType;
  iconBg: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}
          >
            <Icon size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-0.5">{value}</p>
          </div>
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            changeType === "up"
              ? "bg-green-50 text-green-600"
              : changeType === "down"
                ? "bg-red-50 text-red-600"
                : "bg-gray-50 text-gray-600"
          }`}
        >
          {changeType === "up" && <ArrowUpRight size={12} />}
          {changeType === "down" && <ArrowDownRight size={12} />}
          {change}
        </div>
      </div>
    </div>
  );
}

function DonutSegment({
  label,
  count,
  color,
  total,
}: {
  label: string;
  count: number;
  color: string;
  total: number;
}) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2.5">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm text-gray-700">{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold text-gray-900">{count}</span>
        <span className="text-xs text-gray-400 w-10 text-right">{pct}%</span>
      </div>
    </div>
  );
}

const leadsColumns: CommonTableColumn<Record<string, unknown>>[] = [
  {
    key: "name",
    title: "Name",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {String(record.name).charAt(0)}
        </div>
        <span className="text-sm font-medium text-gray-900">
          {String(record.name)}
        </span>
      </div>
    ),
  },
  {
    key: "email",
    title: "Email",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-600">{String(value)}</span>
    ),
  },
  {
    key: "source",
    title: "Source",
    render: (value) => (
      <span className="text-sm text-gray-700">{String(value)}</span>
    ),
  },
  {
    key: "assignedTo",
    title: "Assigned To",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-600">{String(value)}</span>
    ),
  },
  {
    key: "status",
    title: "Status",
    render: (value) => {
      const status = String(value);
      const colorMap: Record<string, string> = {
        New: "bg-blue-500 text-white",
        Contacted: "bg-yellow-500 text-white",
        Counselling: "bg-purple-500 text-white",
        "Follow-up": "bg-orange-500 text-white",
        Converted: "bg-green-500 text-white",
        Closed: "bg-gray-500 text-white",
      };
      return (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${colorMap[status] || "bg-gray-500 text-white"}`}
        >
          {status}
        </span>
      );
    },
  },
];

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-1 md:p-2 lg:p-2 space-y-4">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
          <div>
            <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
              Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Welcome back! Here&apos;s what&apos;s happening with your company.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={16} />
            <span>
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPANY_DASHBOARD_STATS.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Quick Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Visas Approved</p>
              <p className="text-lg font-bold text-gray-900">47</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Clock size={20} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Pending Applications</p>
              <p className="text-lg font-bold text-gray-900">32</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Overdue Payments</p>
              <p className="text-lg font-bold text-gray-900">8</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Active Agents</p>
              <p className="text-lg font-bold text-gray-900">15</p>
            </div>
          </div>
        </div>

        {/* Middle Row: Application Trend + Lead Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Application Trend */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Application Trend
                </h3>
                <p className="text-sm text-gray-500">
                  Monthly submitted vs approved applications
                </p>
              </div>
              <button className="cursor-pointer p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal size={18} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-3">
              {APPLICATION_SUMMARY.map((item) => (
                <div key={item.month} className="flex items-center gap-4">
                  <span className="text-sm text-gray-500 w-12">
                    {item.month}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-500"
                      style={{ width: `${(item.submitted / 45) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-20 text-right">
                    {item.submitted}/{item.approved}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Status Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Lead Status
                </h3>
                <p className="text-sm text-gray-500">Current breakdown</p>
              </div>
              <button className="cursor-pointer p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal size={18} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-0">
              {LEAD_STATUS_BREAKDOWN.map((item) => (
                <DonutSegment
                  key={item.label}
                  {...item}
                  total={LEAD_STATUS_BREAKDOWN.reduce(
                    (s, x) => s + x.count,
                    0,
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Recent Leads Table */}
        <CommonTable
          title="Recent Leads"
          description="Latest leads added to the system"
          data={RECENT_LEADS as Record<string, unknown>[]}
          columns={leadsColumns}
          searchPlaceholder="Search leads..."
          searchKey={(record, term) =>
            String(record.name).toLowerCase().includes(term)
          }
          editable={false}
        />
      </div>
    </div>
  );
}
