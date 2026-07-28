"use client";

import React, { useState } from "react";
import {
  Save,
  Mail,
  Phone,
  Globe,
  MapPin,
  FileText,
  User,
  Lock,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import Breadcrumb from "@/modules/@common/breadcrumb";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import Uploader from "@/modules/@common/uploader";

const countries = [
  "Pakistan",
  "India",
  "Bangladesh",
  "Nepal",
  "Sri Lanka",
  "UAE",
  "Saudi Arabia",
  "UK",
  "USA",
  "Canada",
  "Australia",
];

const plans = ["Enterprise", "Professional", "Basic", "Trial"];

const NAVY = "#0f2c52";

const defaultCompany = {
  name: "",
  slug: "",
  email: "",
  phone: "",
  website: "",
  country: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
  logo: "",
  plan: "Basic",
  status: "Active",
  adminName: "",
  adminEmail: "",
  adminPassword: "",
  maxUsers: 10,
  maxBranches: 2,
  notes: "",
};

function SidebarPanel({
  title,
  required,
  badge,
  defaultOpen = true,
  children,
}: {
  title: string;
  required?: boolean;
  badge?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between px-5 py-4"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
          {title}
          {required && <span className="text-red-500">*</span>}
          {badge && (
            <span className="px-2 py-0.5 text-[10px] font-semibold bg-red-100 text-red-600 rounded-full">
              {badge}
            </span>
          )}
        </span>
        {open ? (
          <ChevronUp size={16} className="text-gray-400" />
        ) : (
          <ChevronDown size={16} className="text-gray-400" />
        )}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
}

function Field({
  label,
  required,
  icon: Icon,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  icon?: React.ElementType;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        )}
        {children}
      </div>
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

const inputClass =
  "w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0f2c52]/20 focus:border-[#0f2c52] transition-colors";
const plainInputClass =
  "w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0f2c52]/20 focus:border-[#0f2c52] transition-colors";

export function CompanyForm({ companyId }: { companyId?: string }) {
  const isEdit = Boolean(companyId);
  const [form, setForm] = useState(defaultCompany);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const updateField = (key: string, value: string | number) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !isEdit) {
        if (!value) {
          setSlugManuallyEdited(false);
          next.slug = "";
        } else if (!slugManuallyEdited) {
          next.slug = String(value)
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .slice(0, 50);
        }
      }
      return next;
    });
  };

  const saveCompany = (status: string) => {
    const payload = { ...form, status };
    console.log("Saving company:", payload);
    alert(
      isEdit
        ? "Company updated successfully!"
        : "Company created successfully!",
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveCompany(form.status);
  };

  const handleSaveDraft = (e: React.MouseEvent) => {
    e.preventDefault();
    saveCompany("Inactive");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />

      <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4 mb-0">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">
            {isEdit ? "Edit Company" : "Create Company"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEdit ? "Update company details" : "Add a new company to the platform"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="space-y-6 min-w-0">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Enter company name"
                  required
                  className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0f2c52]/20 focus:border-[#0f2c52] transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field
                  label="Company Slug"
                  required
                  icon={FileText}
                  hint="Auto-generated from company name. You can edit it manually."
                >
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugManuallyEdited(true);
                      updateField("slug", e.target.value);
                    }}
                    placeholder="company-slug"
                    required
                    className={inputClass}
                  />
                </Field>

                <Field label="Email Address" required icon={Mail}>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="company@example.com"
                    required
                    className={inputClass}
                  />
                </Field>

                <Field label="Phone Number" icon={Phone}>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+1 234 567 890"
                    className={inputClass}
                  />
                </Field>

                <Field label="Website" icon={Globe}>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                    placeholder="https://example.com"
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Address
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address
                  </label>
                  <div className="relative">
                    <MapPin
                      size={16}
                      className="absolute left-3 top-3 text-gray-400"
                    />
                    <textarea
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder="Enter full address"
                      rows={2}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#0f2c52]/20 focus:border-[#0f2c52] resize-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    placeholder="City"
                    className={plainInputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State / Province
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    placeholder="State"
                    className={plainInputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => updateField("country", e.target.value)}
                    required
                    className={plainInputClass}
                  >
                    <option value="">Select Country</option>
                    {countries.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={form.zipCode}
                    onChange={(e) => updateField("zipCode", e.target.value)}
                    placeholder="Zip code"
                    className={plainInputClass}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 pt-5 pb-3">
                <h2 className="text-lg font-semibold text-gray-900">
                  Internal Notes
                </h2>
              </div>
              <div className="px-5 pb-5">
                <EditorTiny
                  value={form.notes}
                  onChange={(val) => updateField("notes", val)}
                  placeholder="Internal notes about this company..."
                />
              </div>
              <div className="px-6 py-2 text-xs text-gray-400">
                <span>Visible to internal staff only</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <SidebarPanel title="Save">
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="cursor-pointer flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors"
                  style={{ backgroundColor: NAVY, color: "#ffffff" }}
                >
                  <Save size={16} />
                  {isEdit ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="cursor-pointer flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Save Draft
                </button>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value)}
                  className={plainInputClass}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </SidebarPanel>

            <SidebarPanel title="Plan & Limits" required>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plan
                  </label>
                  <select
                    value={form.plan}
                    onChange={(e) => updateField("plan", e.target.value)}
                    className={plainInputClass}
                  >
                    {plans.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Users
                    </label>
                    <input
                      type="number"
                      value={form.maxUsers}
                      onChange={(e) =>
                        updateField("maxUsers", parseInt(e.target.value) || 0)
                      }
                      min={1}
                      className={plainInputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Branches
                    </label>
                    <input
                      type="number"
                      value={form.maxBranches}
                      onChange={(e) =>
                        updateField(
                          "maxBranches",
                          parseInt(e.target.value) || 0,
                        )
                      }
                      min={1}
                      className={plainInputClass}
                    />
                  </div>
                </div>
              </div>
            </SidebarPanel>

            <SidebarPanel title="Company Logo">
              <Uploader
                value={form.logo}
                onChange={(url) => updateField("logo", url)}
                accept={["image/png", "image/jpeg", "image/jpg"]}
              />
            </SidebarPanel>

            <SidebarPanel title="Admin Account" badge="REQUIRED">
              <p className="text-xs text-gray-500 mb-4">
                Creates the first login for this company. Credentials are
                emailed to the address below.
              </p>
              <div className="space-y-4">
                <Field label="Admin Full Name" required icon={User}>
                  <input
                    type="text"
                    value={form.adminName}
                    onChange={(e) => updateField("adminName", e.target.value)}
                    placeholder="e.g. John Smith"
                    required
                    className={inputClass}
                  />
                </Field>
                <Field label="Admin Email" required icon={Mail}>
                  <input
                    type="email"
                    value={form.adminEmail}
                    onChange={(e) => updateField("adminEmail", e.target.value)}
                    placeholder="admin@company.com"
                    required
                    className={inputClass}
                  />
                </Field>
                <Field label="Admin Password" required icon={Lock}>
                  <input
                    type="password"
                    value={form.adminPassword}
                    onChange={(e) =>
                      updateField("adminPassword", e.target.value)
                    }
                    placeholder="Min 8 characters"
                    required
                    className={inputClass}
                  />
                </Field>
              </div>
            </SidebarPanel>
          </div>
        </div>
      </form>
    </div>
  );
}
