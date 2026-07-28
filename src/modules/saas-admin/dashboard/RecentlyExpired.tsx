"use client";

import React from "react";
import { AlertTriangle, Calendar, Users, XCircle } from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { expiredCompanies } from "./dashboard.mock";
import type { CompanyRecord } from "./dashboard.mock";

function daysSinceExpiry(dateStr: string): number {
  const now = new Date("2026-07-19");
  const end = new Date(dateStr);
  const diff = Math.ceil(
    (now.getTime() - end.getTime()) / (1000 * 60 * 60 * 24),
  );
  return Math.max(0, diff);
}

function isRecentlyExpired(dateStr: string): boolean {
  return daysSinceExpiry(dateStr) <= 15;
}

const recentlyExpired = [...expiredCompanies]
  .filter(
    (c) => c.subscriptionEndsAt && isRecentlyExpired(c.subscriptionEndsAt),
  )
  .sort((a, b) => {
    if (!a.subscriptionEndsAt || !b.subscriptionEndsAt) return 0;
    return (
      daysSinceExpiry(a.subscriptionEndsAt) -
      daysSinceExpiry(b.subscriptionEndsAt)
    );
  });

const columns: CommonTableColumn<CompanyRecord>[] = [
  {
    key: "name",
    title: "Company",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {String(record.name).charAt(0)}
        </div>
        <span className="text-sm font-medium text-gray-900">{String(record.name)}</span>
      </div>
    ),
  },
  {
    key: "plan",
    title: "Plan",
    render: (_value, record) => (
      <span className="text-sm text-gray-700">
        {String(record.plan)} (Monthly)
      </span>
    ),
  },
  {
    key: "users",
    title: "Users",
    hideOnMobile: true,
    render: (value) => <span className="text-sm text-gray-700">{String(value)}</span>,
  },
  {
    key: "subscriptionEndsAt",
    title: "Expired On",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-600">{String(value)}</span>
    ),
  },
  {
    key: "id",
    title: "Days Since Expired",
    render: (_value, record) => {
      const days = record.subscriptionEndsAt
        ? daysSinceExpiry(record.subscriptionEndsAt)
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

const filters = [
  {
    key: "plan",
    label: "Plan",
    options: [
      { label: "Enterprise", value: "Enterprise" },
      { label: "Business", value: "Business" },
      { label: "Professional", value: "Professional" },
      { label: "Starter", value: "Starter" },
    ],
  },
];

export function RecentlyExpired() {
  const urgentCount = recentlyExpired.filter((c) => {
    const days = c.subscriptionEndsAt
      ? daysSinceExpiry(c.subscriptionEndsAt)
      : 0;
    return days <= 3;
  }).length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-amber-100">
              <XCircle size={16} className="text-amber-600" />
            </div>
            <span className="text-sm text-gray-500">Recently Expired</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {recentlyExpired.length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Expired in last 15 days</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-red-100">
              <AlertTriangle size={16} className="text-red-600" />
            </div>
            <span className="text-sm text-gray-500">
              Urgent (Within 3 Days)
            </span>
          </div>
          <p className="text-2xl font-bold text-red-600">{urgentCount}</p>
          <p className="text-xs text-red-600 mt-1">Need immediate attention</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <Users size={16} className="text-gray-600" />
            </div>
            <span className="text-sm text-gray-500">Affected Users</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {recentlyExpired.reduce((sum, c) => sum + c.users, 0)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Users in recently expired companies
          </p>
        </div>
      </div>

      {/* Warning Banner */}
      {urgentCount > 0 && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-amber-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-800">
                {urgentCount} company(ies) expired within the last 3 days
              </p>
              <p className="text-xs text-amber-600 mt-0.5">
                Consider reaching out for reactivation or payment recovery.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recently Expired Table */}
      <CommonTable
        title="Recently Expired"
        description="Companies that expired within the last 15 days - sorted by most recent first"
        data={recentlyExpired as unknown as Record<string, unknown>[]}
        columns={
          columns as unknown as CommonTableColumn<Record<string, unknown>>[]
        }
        filters={filters}
        searchPlaceholder="Search recently expired companies..."
        editable={false}
      />
    </div>
  );
}
