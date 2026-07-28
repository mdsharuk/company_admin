"use client";

import React from "react";
import { AlertTriangle, Calendar, Users, XCircle } from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { expiredCompanies } from "./dashboard.mock";
import type { CompanyRecord } from "./dashboard.mock";

function daysOverdue(dateStr: string): number {
  const now = new Date("2026-07-19");
  const end = new Date(dateStr);
  const diff = Math.ceil((now.getTime() - end.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

const sortedCompanies = [...expiredCompanies].sort((a, b) => {
  if (!a.subscriptionEndsAt || !b.subscriptionEndsAt) return 0;
  return daysOverdue(b.subscriptionEndsAt) - daysOverdue(a.subscriptionEndsAt);
});

const columns: CommonTableColumn<CompanyRecord>[] = [
  {
    key: "name",
    title: "Company",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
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
    title: "Days Overdue",
    render: (_value, record) => {
      const days = record.subscriptionEndsAt ? daysOverdue(record.subscriptionEndsAt) : 0;
      const severity =
        days > 30
          ? "bg-red-500 text-white"
          : days > 14
          ? "bg-orange-500 text-white"
          : "bg-yellow-500 text-white";
      return (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${severity}`}>
          {days} days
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

export function ExpiredCompanies() {
  const severelyOverdue = sortedCompanies.filter((c) => {
    const days = c.subscriptionEndsAt ? daysOverdue(c.subscriptionEndsAt) : 0;
    return days > 30;
  });

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-red-100">
              <XCircle size={16} className="text-red-600" />
            </div>
            <span className="text-sm text-gray-500">Expired Companies</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{expiredCompanies.length}</p>
          <p className="text-xs text-gray-500 mt-1">Subscriptions expired</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-orange-100">
              <AlertTriangle size={16} className="text-orange-600" />
            </div>
            <span className="text-sm text-gray-500">Severely Overdue</span>
          </div>
          <p className="text-2xl font-bold text-orange-600">{severelyOverdue.length}</p>
          <p className="text-xs text-orange-600 mt-1">Over 30 days overdue</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <Users size={16} className="text-gray-600" />
            </div>
            <span className="text-sm text-gray-500">Affected Users</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {expiredCompanies.reduce((sum, c) => sum + c.users, 0)}
          </p>
          <p className="text-xs text-gray-500 mt-1">Users in expired companies</p>
        </div>
      </div>

      {/* Action Banner */}
      {severelyOverdue.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-red-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-800">
                {severelyOverdue.length} company(ies) severely overdue (30+ days)
              </p>
              <p className="text-xs text-red-600 mt-0.5">
                Consider suspending access or reaching out for payment recovery.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Expired Companies Table */}
      <CommonTable
        title="Expired Companies"
        description="Companies with expired subscriptions - sorted by most overdue first"
        data={sortedCompanies as unknown as Record<string, unknown>[]}
        columns={columns as unknown as CommonTableColumn<Record<string, unknown>>[]}
        filters={filters}
        searchPlaceholder="Search expired companies..."
        editable={false}
      />
    </div>
  );
}
