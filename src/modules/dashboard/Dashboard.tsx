"use client";

import React from "react";
import {
  Building2,
  Users,
  TrendingUp,
  CreditCard,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  MoreHorizontal,
} from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import {
  SAAS_DASHBOARD_STATS,
  RECENT_SIGNUPS,
  REVENUE_DATA,
  COMPANY_STATUS_BREAKDOWN,
} from "./dashboard.constants";
import { expiredCompanies } from "@/modules/saas-admin/dashboard/dashboard.mock";

// Helper to calculate days since expiry
function daysSinceExpiry(dateStr: string): number {
  const now = new Date("2026-07-22");
  const end = new Date(dateStr);
  const diff = Math.ceil(
    (now.getTime() - end.getTime()) / (1000 * 60 * 60 * 24),
  );
  return Math.max(0, diff);
}

// Filter recently expired (within 15 days)
const recentlyExpired = expiredCompanies
  .filter((c) => {
    if (!c.subscriptionEndsAt) return false;
    const days = daysSinceExpiry(c.subscriptionEndsAt);
    return days >= 0 && days <= 15;
  })
  .sort((a, b) => {
    if (!a.subscriptionEndsAt || !b.subscriptionEndsAt) return 0;
    return (
      daysSinceExpiry(a.subscriptionEndsAt) -
      daysSinceExpiry(b.subscriptionEndsAt)
    );
  });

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

function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((val, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-300"
          style={{
            height: `${(val / max) * 100}%`,
            backgroundColor: color,
            opacity: 0.7 + (i / data.length) * 0.3,
          }}
        />
      ))}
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

const signupsColumns: CommonTableColumn<Record<string, unknown>>[] = [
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
    key: "plan",
    title: "Plan",
    render: (_value, record) => (
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-700">
          {String(record.plan)} (Monthly)
        </span>
      </div>
    ),
  },
  {
    key: "signupDate",
    title: "Created Dated",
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
      return (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            status === "Active"
              ? "bg-green-500 text-white"
              : status === "Trial"
                ? "bg-yellow-500 text-white"
                : status === "Expired"
                  ? "bg-red-500 text-white"
                  : "bg-gray-500 text-white"
          }`}
        >
          {status}
        </span>
      );
    },
  },
];

const recentlyExpiredColumns: CommonTableColumn<Record<string, unknown>>[] = [
  {
    key: "name",
    title: "Name",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {String(record.name).charAt(0)}
        </div>
        <span className="text-sm font-medium text-gray-900">
          {String(record.name)}
        </span>
      </div>
    ),
  },
  {
    key: "plan",
    title: "Plan",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-700">{String(value)} (Monthly)</span>
    ),
  },
  {
    key: "users",
    title: "Users",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-700">{String(value)}</span>
    ),
  },
  {
    key: "subscriptionEndsAt",
    title: "Expired On",
    hideOnTablet: true,
    render: (value) => (
      <span className="text-sm text-gray-600">{String(value)}</span>
    ),
  },
  {
    key: "id",
    title: "Days Ago",
    render: (_value, record) => {
      const days = record.subscriptionEndsAt
        ? daysSinceExpiry(String(record.subscriptionEndsAt))
        : 0;
      const severity =
        days <= 3
          ? "bg-red-500 text-white"
          : days <= 7
            ? "bg-orange-500 text-white"
            : "bg-yellow-500 text-white";
      return (
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${severity}`}
        >
          {days} {days === 1 ? "day" : "days"}
        </span>
      );
    },
  },
];

export function Dashboard() {
  const totalCompanies = SAAS_DASHBOARD_STATS.reduce((sum, s) => {
    if (s.title === "Total Companies")
      return parseInt(s.value.replace(/,/g, ""));
    return sum;
  }, 0);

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
              Welcome back! Here&apos;s what&apos;s happening with your SaaS
              platform.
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
          {SAAS_DASHBOARD_STATS.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle2 size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Paid This Month</p>
              <p className="text-lg font-bold text-gray-900">$38,400</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Clock size={20} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Pending Payments</p>
              <p className="text-lg font-bold text-gray-900">$12,200</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Overdue Accounts</p>
              <p className="text-lg font-bold text-gray-900">3</p>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <XCircle size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Cancelled This Month</p>
              <p className="text-lg font-bold text-gray-900">1</p>
            </div>
          </div>
        </div>

        {/* Middle Row: Revenue Chart + Company Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Revenue Overview
                </h3>
                <p className="text-sm text-gray-500">
                  Monthly subscription revenue
                </p>
              </div>
              <button className="cursor-pointer p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal size={18} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-3">
              {REVENUE_DATA.map((item) => (
                <div key={item.month} className="flex items-center gap-4">
                  <span className="text-sm text-gray-500 w-12">
                    {item.month}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                      style={{ width: `${(item.amount / 50000) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900 w-20 text-right">
                    ${(item.amount / 1000).toFixed(0)}k
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Company Status Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-semibold text-gray-900">
                  Company Status
                </h3>
                <p className="text-sm text-gray-500">Current breakdown</p>
              </div>
              <button className="cursor-pointer p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreHorizontal size={18} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-0">
              {COMPANY_STATUS_BREAKDOWN.map((item) => (
                <DonutSegment
                  key={item.label}
                  {...item}
                  total={COMPANY_STATUS_BREAKDOWN.reduce(
                    (s, x) => s + x.count,
                    0,
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Recent Signups */}
        <CommonTable
          title="Recent Company Signups"
          description="Latest companies that joined the platform"
          data={RECENT_SIGNUPS as Record<string, unknown>[]}
          columns={signupsColumns}
          searchPlaceholder="Search companies..."
          searchKey={(record, term) =>
            String(record.name).toLowerCase().includes(term)
          }
          editable={false}
        />

        {/* Recently Expired Companies */}
        {recentlyExpired.length > 0 && (
          <div>
            <CommonTable
              title="Recently Expired"
              description="Companies that expired within the last 15 days"
              data={recentlyExpired as unknown as Record<string, unknown>[]}
              columns={recentlyExpiredColumns}
              searchPlaceholder="Search expired companies..."
              searchKey={(record, term) =>
                String(record.name).toLowerCase().includes(term)
              }
              editable={false}
            />
          </div>
        )}
      </div>
    </div>
  );
}
