"use client";

import React from "react";
import { Building2, Users, GitBranch, DollarSign } from "lucide-react";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { activeCompanies } from "./dashboard.mock";
import type { CompanyRecord } from "./dashboard.mock";

const columns: CommonTableColumn<CompanyRecord>[] = [
  {
    key: "name",
    title: "Company",
    render: (_value, record) => (
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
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
    render: (value) => (
      <span className="text-sm text-gray-700">{String(value)}</span>
    ),
  },
  {
    key: "branches",
    title: "Branches",
    hideOnTablet: true,
    render: (value) => (
      <span className="text-sm text-gray-700">{String(value)}</span>
    ),
  },
  {
    key: "mrr",
    title: "MRR",
    render: (value) => (
      <span className="font-semibold text-green-600">
        ${Number(value).toLocaleString()}
      </span>
    ),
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

export function ActiveCompanies() {
  const totalMRR = activeCompanies.reduce((sum, c) => sum + c.mrr, 0);
  const totalUsers = activeCompanies.reduce((sum, c) => sum + c.users, 0);
  const totalBranches = activeCompanies.reduce((sum, c) => sum + c.branches, 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-100">
              <Building2 size={16} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-500">Active Companies</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {activeCompanies.length}
          </p>
          <p className="text-xs text-green-600 mt-1">Currently subscribed</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-blue-100">
              <Users size={16} className="text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">Total Users</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totalUsers.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Across all active companies
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-purple-100">
              <GitBranch size={16} className="text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">Total Branches</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalBranches}</p>
          <p className="text-xs text-gray-500 mt-1">Active branches</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-green-100">
              <DollarSign size={16} className="text-green-600" />
            </div>
            <span className="text-sm text-gray-500">Combined MRR</span>
          </div>
          <p className="text-2xl font-bold text-green-600">
            ${totalMRR.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Monthly recurring revenue
          </p>
        </div>
      </div>

      {/* Companies Table */}
      <CommonTable
        title="Active Companies"
        description="Companies with active subscriptions"
        data={activeCompanies as unknown as Record<string, unknown>[]}
        columns={
          columns as unknown as CommonTableColumn<Record<string, unknown>>[]
        }
        filters={filters}
        searchPlaceholder="Search companies..."
        editable={false}
      />
    </div>
  );
}
