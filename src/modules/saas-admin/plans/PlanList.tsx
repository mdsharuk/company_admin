"use client";

import React, { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  GitBranch,
  CheckCircle,
  XCircle,
  Star,
  MoreVertical,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type PlanFeatureRow = { feature: string; basic: boolean; pro: boolean; enterprise: boolean; [key: string]: unknown };

const initialPlans = [
  {
    id: 1,
    name: "Enterprise",
    price: 999,
    period: "month",
    users: 50,
    branches: 10,
    status: "Active",
    features: ["All Modules", "Priority Support", "Custom Branding", "API Access", "Advanced Analytics"],
    companies: 45,
  },
  {
    id: 2,
    name: "Professional",
    price: 499,
    period: "month",
    users: 25,
    branches: 5,
    status: "Active",
    features: ["All Modules", "Email Support", "Basic Analytics", "API Access"],
    companies: 38,
  },
  {
    id: 3,
    name: "Basic",
    price: 199,
    period: "month",
    users: 10,
    branches: 2,
    status: "Active",
    features: ["Core Modules", "Email Support", "Basic Reports"],
    companies: 25,
  },
  {
    id: 4,
    name: "Trial",
    price: 0,
    period: "14 days",
    users: 5,
    branches: 1,
    status: "Active",
    features: ["Core Modules", "Limited Features"],
    companies: 19,
  },
];

const initialFeatureRows: PlanFeatureRow[] = [
  { feature: "Lead Management", basic: true, pro: true, enterprise: true },
  { feature: "Student Management", basic: true, pro: true, enterprise: true },
  { feature: "Application Tracking", basic: true, pro: true, enterprise: true },
  { feature: "Visa Processing", basic: false, pro: true, enterprise: true },
  { feature: "Document Management", basic: false, pro: true, enterprise: true },
  { feature: "Accounts & Payments", basic: false, pro: true, enterprise: true },
  { feature: "Agent Management", basic: false, pro: false, enterprise: true },
  { feature: "Marketing Module", basic: false, pro: false, enterprise: true },
  { feature: "Custom Branding", basic: false, pro: false, enterprise: true },
  { feature: "API Access", basic: false, pro: true, enterprise: true },
  { feature: "Priority Support", basic: false, pro: false, enterprise: true },
];

export function PlanList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [plans] = useState(initialPlans);
  const [featureRows, setFeatureRows] = useState<PlanFeatureRow[]>(initialFeatureRows);

  const getRowId = (item: Record<string, unknown>) => item.id ?? item._id ?? item.key;

  const featureColumns: CommonTableColumn<PlanFeatureRow>[] = [
    {
      key: "feature",
      title: "Feature",
      render: (value: unknown) => <span className="text-sm text-gray-700">{String(value)}</span>,
    },
    {
      key: "basic",
      title: "Basic",
      render: (value: unknown) =>
        value ? (
          <CheckCircle size={18} className="text-green-500 mx-auto" />
        ) : (
          <XCircle size={18} className="text-gray-300 mx-auto" />
        ),
    },
    {
      key: "pro",
      title: "Professional",
      hideOnMobile: true,
      render: (value: unknown) =>
        value ? (
          <CheckCircle size={18} className="text-green-500 mx-auto" />
        ) : (
          <XCircle size={18} className="text-gray-300 mx-auto" />
        ),
    },
    {
      key: "enterprise",
      title: "Enterprise",
      hideOnMobile: true,
      render: (value: unknown) =>
        value ? (
          <CheckCircle size={18} className="text-green-500 mx-auto" />
        ) : (
          <XCircle size={18} className="text-gray-300 mx-auto" />
        ),
    },
  ];

  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Subscription Plans</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your subscription plans</p>
        </div>
        <a
          href="/saas-admin/plans/new"
          className="btn-action"
        >
          <Plus size={18} />
          Add Plan
        </a>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search plans..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPlans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white rounded-xl border-2 p-6 shadow-sm hover:shadow-md transition-all cursor-pointer ${
              plan.name === "Enterprise"
                ? "border-purple-500"
                : plan.name === "Professional"
                ? "border-blue-500"
                : plan.name === "Basic"
                ? "border-green-500"
                : "border-gray-200"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <p className="text-sm text-gray-500">{plan.companies} companies</p>
              </div>
              {plan.name === "Enterprise" && (
                <Star size={20} className="text-yellow-500 fill-yellow-500" />
              )}
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gray-900">
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                </span>
                {plan.price > 0 && (
                  <span className="text-gray-500">/{plan.period}</span>
                )}
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Users size={16} className="text-gray-400" />
                <span>{plan.users} Users</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <GitBranch size={16} className="text-gray-400" />
                <span>{plan.branches} Branches</span>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              {plan.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle size={14} className="text-green-500" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button className="cursor-pointer flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                <Edit size={14} />
                Edit
              </button>
              <button className="cursor-pointer flex-1 btn-action text-sm">
                <Eye size={14} />
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Plan Features Comparison */}
      <CommonTable
        title="Feature Comparison"
        data={featureRows}
        columns={featureColumns}
        searchPlaceholder="Search features..."
        addButtonLabel="Add Feature"
        editable
        onRowSave={(record) => {
          setFeatureRows((prev) => prev.map((r) => (getRowId(r) === getRowId(record) ? record : r)));
        }}
        onAddRow={(record) => {
          setFeatureRows((prev) => [...prev, record]);
        }}
        onDeleteRow={(record) => {
          setFeatureRows((prev) => prev.filter((r) => getRowId(r) !== getRowId(record)));
        }}
        onTitleChange={() => {}}
        onDescriptionChange={() => {}}
      />
    </div>
  );
}
