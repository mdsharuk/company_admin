"use client";

import React, { useState } from "react";
import {
  Save,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Users,
  GitBranch,
  DollarSign,
  CreditCard,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";

const featureModules = [
  { key: "lead_management", label: "Lead Management" },
  { key: "student_management", label: "Student Management" },
  { key: "application_tracking", label: "Application Tracking" },
  { key: "visa_processing", label: "Visa Processing" },
  { key: "document_management", label: "Document Management" },
  { key: "accounts_payments", label: "Accounts & Payments" },
  { key: "call_center", label: "Call Center" },
  { key: "counselling", label: "Counselling" },
  { key: "agent_management", label: "Agent Management" },
  { key: "marketing", label: "Marketing Module" },
  { key: "reports_analytics", label: "Reports & Analytics" },
  { key: "custom_branding", label: "Custom Branding" },
  { key: "api_access", label: "API Access" },
  { key: "priority_support", label: "Priority Support" },
];

const defaultPlan = {
  name: "",
  description: "",
  monthlyPrice: 0,
  yearlyPrice: 0,
  billingCycle: "monthly",
  trialDays: 0,
  maxUsers: 10,
  maxBranches: 2,
  maxLeads: 500,
  maxStudents: 100,
  maxStorage: 5,
  isWhiteLabel: false,
  apiAccess: false,
  status: "Active",
  features: {} as Record<string, boolean>,
};

export function PlanForm({ planId }: { planId?: string }) {
  const isEdit = Boolean(planId);
  const [form, setForm] = useState(defaultPlan);

  const updateField = (key: string, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleFeature = (key: string) => {
    setForm((prev) => ({
      ...prev,
      features: { ...prev.features, [key]: !prev.features[key] },
    }));
  };

  const toggleAllFeatures = (enabled: boolean) => {
    const features: Record<string, boolean> = {};
    featureModules.forEach((m) => {
      features[m.key] = enabled;
    });
    setForm((prev) => ({ ...prev, features }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving plan:", form);
    alert(isEdit ? "Plan updated successfully!" : "Plan created successfully!");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.history.back()}
            className="cursor-pointer p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
              {isEdit ? "Edit Plan" : "Add New Plan"}
            </h1>
          </div>
        </div>
        <button
          onClick={handleSubmit}
          className="btn-action"
        >
          <Save size={18} />
          {isEdit ? "Update Plan" : "Create Plan"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Plan Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plan Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="e.g. Enterprise"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Brief description of this plan..."
                rows={2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Price (USD) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <DollarSign
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="number"
                  value={form.monthlyPrice}
                  onChange={(e) =>
                    updateField("monthlyPrice", parseFloat(e.target.value) || 0)
                  }
                  min={0}
                  step={0.01}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Yearly Price (USD)
              </label>
              <div className="relative">
                <DollarSign
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="number"
                  value={form.yearlyPrice}
                  onChange={(e) =>
                    updateField("yearlyPrice", parseFloat(e.target.value) || 0)
                  }
                  min={0}
                  step={0.01}
                  placeholder="0 = no yearly option"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              {form.monthlyPrice > 0 && form.yearlyPrice > 0 && (
                <p className="text-xs text-green-600 mt-1">
                  {Math.round(
                    (1 - form.yearlyPrice / (form.monthlyPrice * 12)) * 100,
                  )}
                  % discount vs monthly
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Billing Cycle
              </label>
              <div className="relative">
                <CreditCard
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <select
                  value={form.billingCycle}
                  onChange={(e) => updateField("billingCycle", e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                >
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trial Days
              </label>
              <input
                type="number"
                value={form.trialDays}
                onChange={(e) =>
                  updateField("trialDays", parseInt(e.target.value) || 0)
                }
                min={0}
                placeholder="0 for no trial"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Limits */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Usage Limits
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <LimitInput
              icon={Users}
              label="Max Users"
              value={form.maxUsers}
              onChange={(v) => updateField("maxUsers", v)}
            />
            <LimitInput
              icon={GitBranch}
              label="Max Branches"
              value={form.maxBranches}
              onChange={(v) => updateField("maxBranches", v)}
            />
            <LimitInput
              icon={Users}
              label="Max Leads"
              value={form.maxLeads}
              onChange={(v) => updateField("maxLeads", v)}
            />
            <LimitInput
              icon={Users}
              label="Max Students"
              value={form.maxStudents}
              onChange={(v) => updateField("maxStudents", v)}
            />
            <LimitInput
              icon={GitBranch}
              label="Storage (GB)"
              value={form.maxStorage}
              onChange={(v) => updateField("maxStorage", v)}
            />
          </div>
        </div>

        {/* Platform Access Toggles */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Platform Access
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ToggleOption
              label="White Label"
              description="Remove platform branding and use company's own branding"
              enabled={form.isWhiteLabel}
              onToggle={() => updateField("isWhiteLabel", !form.isWhiteLabel)}
            />
            <ToggleOption
              label="API Access"
              description="Allow REST API access for integrations"
              enabled={form.apiAccess}
              onToggle={() => updateField("apiAccess", !form.apiAccess)}
            />
          </div>
        </div>

        {/* Features */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Features</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleAllFeatures(true)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Enable All
              </button>
              <span className="text-gray-300">|</span>
              <button
                type="button"
                onClick={() => toggleAllFeatures(false)}
                className="text-sm text-gray-500 hover:text-gray-700 font-medium"
              >
                Disable All
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {featureModules.map((module) => {
              const enabled = form.features[module.key] || false;
              return (
                <button
                  key={module.key}
                  type="button"
                  onClick={() => toggleFeature(module.key)}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 text-left transition-all ${
                    enabled
                      ? "border-green-200 bg-green-50"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  {enabled ? (
                    <CheckCircle
                      size={18}
                      className="text-green-500 shrink-0"
                    />
                  ) : (
                    <XCircle size={18} className="text-gray-300 shrink-0" />
                  )}
                  <span
                    className={`text-sm font-medium ${enabled ? "text-green-700" : "text-gray-500"}`}
                  >
                    {module.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Preview */}
        <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-8 text-white">
          <h3 className="text-xl font-semibold mb-4">Plan Preview</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-blue-100 text-sm">Plan Name</p>
              <p className="text-lg font-bold">
                {form.name || "Untitled Plan"}
              </p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Monthly / Yearly</p>
              <p className="text-lg font-bold">
                ${form.monthlyPrice} / ${form.yearlyPrice}
              </p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Users / Branches</p>
              <p className="text-lg font-bold">
                {form.maxUsers} / {form.maxBranches}
              </p>
            </div>
            <div>
              <p className="text-blue-100 text-sm">Features Enabled</p>
              <p className="text-lg font-bold">
                {Object.values(form.features).filter(Boolean).length} /{" "}
                {featureModules.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm">
            {form.isWhiteLabel && (
              <span className="px-2 py-1 bg-white/20 rounded">White Label</span>
            )}
            {form.apiAccess && (
              <span className="px-2 py-1 bg-white/20 rounded">API Access</span>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

function LimitInput({
  icon: Icon,
  label,
  value,
  onChange,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value) || 0)}
          min={0}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>
    </div>
  );
}

function ToggleOption({
  label,
  description,
  enabled,
  onToggle,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
        enabled
          ? "border-blue-200 bg-blue-50"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
      onClick={onToggle}
    >
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
      </div>
      <div
        className={`w-10 h-6 rounded-full transition-colors relative ${
          enabled ? "bg-primary" : "bg-gray-300"
        }`}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            enabled ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </div>
    </div>
  );
}
