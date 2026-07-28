"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Settings, Package, PlusSquare, Clock, Eye, Edit, Trash2 } from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";

type Feature = {
  id: number;
  name: string;
  enabled: boolean;
  plans: string[];
  [key: string]: unknown;
};

const initialFeatures: Feature[] = [
  { id: 1, name: "Lead Management", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 2, name: "Student Management", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 3, name: "Application Tracking", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 4, name: "Visa Processing", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 5, name: "Document Management", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 6, name: "Accounts & Payments", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 7, name: "Agent Management", enabled: false, plans: ["Enterprise"] },
  { id: 8, name: "Marketing Module", enabled: false, plans: ["Enterprise"] },
  { id: 9, name: "Custom Branding", enabled: false, plans: ["Enterprise"] },
  { id: 10, name: "API Access", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 11, name: "Priority Support", enabled: false, plans: ["Enterprise"] },
  { id: 12, name: "Advanced Analytics", enabled: false, plans: ["Enterprise"] },
  { id: 13, name: "Email Notifications", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 14, name: "SMS Notifications", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 15, name: "WhatsApp Integration", enabled: false, plans: ["Enterprise"] },
  { id: 16, name: "Reporting Dashboard", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 17, name: "Multi-Language Support", enabled: false, plans: ["Enterprise"] },
  { id: 18, name: "Audit Logs", enabled: true, plans: ["Professional", "Enterprise"] },
  { id: 19, name: "Two-Factor Authentication", enabled: false, plans: ["Enterprise"] },
  { id: 20, name: "Data Export", enabled: true, plans: ["Basic", "Professional", "Enterprise"] },
  { id: 21, name: "Calendar Integration", enabled: false, plans: ["Professional", "Enterprise"] },
  { id: 22, name: "Video Conferencing", enabled: false, plans: ["Enterprise"] },
];

export default function FeatureControlSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];
  const currentSlug = slug?.[0] || "module-access";

  const [features, setFeatures] = useState<Feature[]>(initialFeatures);

  const columns: CommonTableColumn<Feature>[] = [
    {
      key: "name",
      title: "Module",
      render: (value) => (
        <div className="flex items-center gap-2">
          <Package size={16} className="text-gray-400" />
          <span className="font-medium text-gray-900">{String(value)}</span>
        </div>
      ),
    },
    {
      key: "basic",
      title: "Basic",
      render: (_value, record) => (
        <div className="text-center">
          <input
            type="checkbox"
            checked={record.plans.includes("Basic")}
            className="w-4 h-4 text-blue-600 rounded"
            readOnly
          />
        </div>
      ),
    },
    {
      key: "professional",
      title: "Professional",
      render: (_value, record) => (
        <div className="text-center">
          <input
            type="checkbox"
            checked={record.plans.includes("Professional")}
            className="w-4 h-4 text-blue-600 rounded"
            readOnly
          />
        </div>
      ),
    },
    {
      key: "enterprise",
      title: "Enterprise",
      render: (_value, record) => (
        <div className="text-center">
          <input
            type="checkbox"
            checked={record.plans.includes("Enterprise")}
            className="w-4 h-4 text-blue-600 rounded"
            readOnly
          />
        </div>
      ),
    },
    {
      key: "enabled",
      title: "Status",
      render: (value) => {
        const enabled = Boolean(value);
        return (
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              enabled
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {enabled ? "Enabled" : "Disabled"}
          </span>
        );
      },
    },
    {
      key: "_actions",
      title: "Actions",
      render: (_value, record) => (
        <div className="flex items-center gap-1">
          <button
            title="View"
            onClick={() => window.alert(`Module: ${record.name}\nEnabled: ${record.enabled ? "Yes" : "No"}\nPlans: ${record.plans.join(", ")}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Eye size={16} />
          </button>
          <button
            title="Edit"
            onClick={() => window.alert(`Edit Feature: ${record.name}`)}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            title="Delete"
            onClick={() => {
              if (window.confirm(`Delete "${record.name}"?`)) {
                setFeatures((prev) => prev.filter((f) => f.id !== record.id));
              }
            }}
            className="cursor-pointer p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const getRowId = (item: Record<string, unknown>) => item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Feature Control</h1>
          <p className="text-sm text-gray-500 mt-1">Manage feature access per plan</p>
        </div>
        <button className="btn-action">
          <Settings size={18} />
          Configure Features
        </button>
      </div>

      {/* Feature Matrix */}
      <CommonTable
        title="Module Access Control"
        description="Configure which features are available for each plan tier"
        data={features}
        columns={columns}
        searchPlaceholder="Search features..."
        searchKey={(record, term) => String(record.name).toLowerCase().includes(term)}
      />
    </div>
  );
}
