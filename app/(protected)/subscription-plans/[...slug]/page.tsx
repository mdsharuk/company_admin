"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import {
  CheckCircle,
  XCircle,
  Plus,
  Settings,
  BarChart,
  DollarSign,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { CommonTable } from "@/modules/@common/table/CommonTable";
import type { CommonTableColumn } from "@/modules/@common/table/CommonTable";
import { PlanList, PlanForm } from "@/modules/saas-admin";

type PlanFeatureRow = { feature: string; basic: boolean; pro: boolean; enterprise: boolean; [key: string]: unknown };

const initialPlanFeatures: PlanFeatureRow[] = [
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
  { feature: "Call Center", basic: false, pro: true, enterprise: true },
  { feature: "Counselling", basic: false, pro: true, enterprise: true },
  { feature: "Reports & Analytics", basic: true, pro: true, enterprise: true },
  { feature: "White Label", basic: false, pro: false, enterprise: true },
];

const planFeatureColumns: CommonTableColumn<PlanFeatureRow>[] = [
  {
    key: "feature",
    title: "Feature",
    render: (value: unknown) => <span className="text-gray-700 font-medium">{String(value)}</span>,
  },
  {
    key: "basic",
    title: "Starter ($199)",
    render: (value: unknown) =>
      value ? (
        <CheckCircle size={18} className="text-green-500 mx-auto" />
      ) : (
        <XCircle size={18} className="text-gray-300 mx-auto" />
      ),
  },
  {
    key: "pro",
    title: "Professional ($499)",
    render: (value: unknown) =>
      value ? (
        <CheckCircle size={18} className="text-green-500 mx-auto" />
      ) : (
        <XCircle size={18} className="text-gray-300 mx-auto" />
      ),
  },
  {
    key: "enterprise",
    title: "Enterprise ($999)",
    render: (value: unknown) =>
      value ? (
        <CheckCircle size={18} className="text-green-500 mx-auto" />
      ) : (
        <XCircle size={18} className="text-gray-300 mx-auto" />
      ),
  },
];

// Plan Features Page
function PlanFeatures() {
  const [features, setFeatures] = useState<PlanFeatureRow[]>(initialPlanFeatures);

  const getRowId = (item: Record<string, unknown>) => item.id ?? item._id ?? item.key;

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Plan Features</h1>
        <p className="text-sm text-gray-500 mt-1">Feature matrix — toggle modules on/off per plan</p>
      </div>
      <CommonTable
        title="Feature Comparison Matrix"
        description="Rows = features, Columns = plans. Toggle which features are available on each plan."
        data={features}
        columns={planFeatureColumns}
        searchPlaceholder="Search features..."
        addButtonLabel="Add Feature"
        editable
        onRowSave={(record) => {
          setFeatures((prev) => prev.map((r) => (getRowId(r) === getRowId(record) ? record : r)));
        }}
        onAddRow={(record) => {
          setFeatures((prev) => [...prev, record]);
        }}
        onDeleteRow={(record) => {
          setFeatures((prev) => prev.filter((r) => getRowId(r) !== getRowId(record)));
        }}
        onTitleChange={() => {}}
        onDescriptionChange={() => {}}
      />
    </div>
  );
}

// Pricing Rules Page
function PricingRules() {
  const [yearlyDiscount, setYearlyDiscount] = useState(20);
  const [proration, setProration] = useState("full");
  const [taxRate, setTaxRate] = useState(0);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Pricing Rules</h1>
        <p className="text-sm text-gray-500 mt-1">Configure how prices are applied: discounts, proration, and taxes</p>
      </div>

      {/* Yearly Discount */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign size={18} className="text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-900">Yearly Billing Discount</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Discount Percentage
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={50}
                value={yearlyDiscount}
                onChange={(e) => setYearlyDiscount(parseInt(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg font-bold text-gray-900 w-16 text-right">{yearlyDiscount}%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Companies paying yearly save {yearlyDiscount}% vs monthly billing
            </p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-2">Example</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Monthly price: <span className="font-medium">$499/mo</span></p>
              <p>Annual total (monthly): <span className="font-medium">$5,988/yr</span></p>
              <p>Annual price (with {yearlyDiscount}% discount): <span className="font-medium text-green-600">${(499 * 12 * (1 - yearlyDiscount / 100)).toFixed(0)}/yr</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Proration */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Settings size={18} className="text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-900">Proration on Plan Changes</h2>
        </div>
        <p className="text-sm text-gray-500 mb-4">How to handle billing when a company upgrades or downgrades mid-cycle</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { id: "full", label: "Full Proration", description: "Charge/credit the exact difference for remaining days" },
            { id: "next", label: "Next Billing Cycle", description: "Apply changes at the next billing date, no immediate adjustment" },
            { id: "none", label: "No Proration", description: "Immediate change, no billing adjustment" },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setProration(option.id)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                proration === option.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <p className={`text-sm font-medium ${proration === option.id ? "text-blue-700" : "text-gray-900"}`}>
                {option.label}
              </p>
              <p className="text-xs text-gray-500 mt-1">{option.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Tax/VAT */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BarChart size={18} className="text-gray-500" />
          <h2 className="text-lg font-semibold text-gray-900">Tax / VAT Settings</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tax/VAT Rate (%)
            </label>
            <input
              type="number"
              value={taxRate}
              onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
              min={0}
              max={100}
              step={0.5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">Applied to all invoices. Set to 0 for no tax.</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-gray-700 mb-2">Invoice Example</p>
            <div className="text-sm text-gray-600 space-y-1">
              <p>Subtotal: <span className="font-medium">$499.00</span></p>
              <p>Tax ({taxRate}%): <span className="font-medium">${(499 * taxRate / 100).toFixed(2)}</span></p>
              <p className="font-semibold text-gray-900">Total: ${(499 * (1 + taxRate / 100)).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex justify-end">
        <button className="btn-action">
          Save Pricing Rules
        </button>
      </div>
    </div>
  );
}

// Usage Limits Page
function UsageLimits() {
  const planLimits = [
    { plan: "Starter", price: "$199/mo", users: [10, 10], branches: [2, 2], leads: [500, 500], students: [100, 100], storage: [5, 5] },
    { plan: "Professional", price: "$499/mo", users: [18, 25], branches: [3, 5], leads: [2000, 5000], students: [500, 1000], storage: [20, 50] },
    { plan: "Enterprise", price: "$999/mo", users: [25, 50], branches: [5, 10], leads: [5000, 10000], students: [1000, 5000], storage: [45, 100] },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Usage Limits</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage resource limits per plan</p>
      </div>

      {planLimits.map((item) => (
        <div key={item.plan} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{item.plan}</h3>
            <span className="text-sm text-gray-500">{item.price}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Users", used: item.users[0], limit: item.users[1] },
              { label: "Branches", used: item.branches[0], limit: item.branches[1] },
              { label: "Leads", used: item.leads[0], limit: item.leads[1] },
              { label: "Students", used: item.students[0], limit: item.students[1] },
              { label: "Storage", used: item.storage[0], limit: item.storage[1], unit: "GB" },
            ].map((res) => {
              const pct = (res.used / res.limit) * 100;
              return (
                <div key={res.label} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">{res.label}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {res.used.toLocaleString()} / {res.limit.toLocaleString()}{res.unit ? ` ${res.unit}` : ""}
                  </p>
                  <div className="w-full h-1.5 bg-gray-200 rounded-full mt-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${pct > 80 ? "bg-red-500" : pct > 60 ? "bg-yellow-500" : "bg-blue-500"}`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// Add-on Pricing Page
function AddOnPricing() {
  const addons = [
    { id: 1, name: "Extra Users", unit: "per user/month", price: 5, description: "Add more users beyond plan limit" },
    { id: 2, name: "Extra Branches", unit: "per branch/month", price: 25, description: "Add more branches beyond plan limit" },
    { id: 3, name: "Extra Storage", unit: "per 10GB/month", price: 10, description: "Additional storage space" },
    { id: 4, name: "Priority Support", unit: "per month", price: 99, description: "24/7 priority support with dedicated account manager" },
    { id: 5, name: "White Label", unit: "per month", price: 199, description: "Remove platform branding, use company's own branding" },
    { id: 6, name: "API Access", unit: "per month", price: 49, description: "REST API access for integrations" },
    { id: 7, name: "Advanced Analytics", unit: "per month", price: 79, description: "Detailed analytics dashboard with custom reports" },
    { id: 8, name: "Extra Leads", unit: "per 1000/month", price: 15, description: "Additional lead capacity beyond plan limit" },
  ];

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add-on Pricing</h1>
          <p className="text-sm text-gray-500 mt-1">Optional add-ons companies can purchase on top of their base plan</p>
        </div>
        <button className="btn-action">
          <Plus size={18} /> Add Add-on
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addons.map((addon) => (
          <div
            key={addon.id}
            className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                <p className="text-xs text-gray-500">{addon.unit}</p>
              </div>
              <span className="text-lg font-bold text-blue-600">${addon.price}</span>
            </div>
            <p className="text-sm text-gray-600 mb-3">{addon.description}</p>
            <div className="flex items-center gap-2">
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Edit</button>
              <span className="text-gray-300">|</span>
              <button className="text-sm text-red-500 hover:text-red-600 font-medium">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main Page Component
export default function SubscriptionPlansSlugPage() {
  const params = useParams();
  const slug = params.slug as string[];
  const currentPage = slug?.[0] || "all-plans";

  // Use shared components for main pages
  if (currentPage === "all-plans") {
    return <PlanList />;
  }

  if (currentPage === "add-new-plan") {
    return <PlanForm />;
  }

  // Keep inline implementations for specialized sub-pages
  const pages: Record<string, React.ReactNode> = {
    "plan-features": <PlanFeatures />,
    "pricing-rules": <PricingRules />,
    "usage-limits": <UsageLimits />,
    "add-on-pricing": <AddOnPricing />,
  };

  return pages[currentPage] || <PlanList />;
}
