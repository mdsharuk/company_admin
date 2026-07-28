"use client";

import React from "react";
import { Clock, AlertTriangle, Calendar, Users } from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { trialCompanies } from "./dashboard.mock";
import type { CompanyRecord } from "./dashboard.mock";

function daysRemaining(dateStr: string): number {
  const now = new Date("2026-07-19");
  const end = new Date(dateStr);
  const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

const sortedCompanies = [...trialCompanies].sort((a, b) => {
  if (!a.trialEndsAt || !b.trialEndsAt) return 0;
  return new Date(a.trialEndsAt).getTime() - new Date(b.trialEndsAt).getTime();
});

const columns: CommonTableColumn<CompanyRecord>[] = [
  {
    key: "name",
    title: "Company",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {String(record.name).charAt(0)}
        </div>
        <span className="text-sm font-medium text-gray-900">{String(record.name)}</span>
      </div>
    ),
  },
  {
    key: "plan",
    title: "Trial Plan",
    render: (_value, record) => (
      <span className="text-sm text-gray-700">
        {String(record.plan)}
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
    key: "trialEndsAt",
    title: "Trial Ends",
    hideOnMobile: true,
    render: (value) => (
      <span className="text-sm text-gray-600">{String(value)}</span>
    ),
  },
  {
    key: "id",
    title: "Days Left",
    render: (_value, record) => {
      const days = record.trialEndsAt ? daysRemaining(record.trialEndsAt) : 0;
      const urgency =
        days <= 3
          ? "bg-red-500 text-white"
          : days <= 7
          ? "bg-yellow-500 text-white"
          : "bg-green-500 text-white";
      return (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${urgency}`}>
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

export function TrialCompanies() {
  const endingSoon = sortedCompanies.filter((c) => {
    const days = c.trialEndsAt ? daysRemaining(c.trialEndsAt) : 0;
    return days <= 7;
  });

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-yellow-100">
              <Clock size={16} className="text-yellow-600" />
            </div>
            <span className="text-sm text-gray-500">Total Trials</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{trialCompanies.length}</p>
          <p className="text-xs text-gray-500 mt-1">Currently on trial</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-red-100">
              <AlertTriangle size={16} className="text-red-600" />
            </div>
            <span className="text-sm text-gray-500">Ending Soon</span>
          </div>
          <p className="text-2xl font-bold text-red-600">{endingSoon.length}</p>
          <p className="text-xs text-red-600 mt-1">Within 7 days</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <Users size={16} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Trial Users</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {trialCompanies.reduce((sum, c) => sum + c.users, 0)}
          </p>
          <p className="text-xs text-gray-500 mt-1">Total users in trial</p>
        </div>
      </div>

      {/* Urgency Banner */}
      {endingSoon.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-red-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-red-800">
                {endingSoon.length} trial(s) ending within 7 days
              </p>
              <p className="text-xs text-red-600 mt-0.5">
                {endingSoon.map((c) => `${c.name} (${daysRemaining(c.trialEndsAt!)}d)`).join(", ")}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Trial Companies Table */}
      <CommonTable
        title="Trial Companies"
        description="Companies currently on trial - sorted by soonest expiry"
        data={sortedCompanies as unknown as Record<string, unknown>[]}
        columns={columns as unknown as CommonTableColumn<Record<string, unknown>>[]}
        filters={filters}
        searchPlaceholder="Search trial companies..."
        editable={false}
      />
    </div>
  );
}
