"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Save, ArrowLeft, Lock, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";

const branchStaff = [
  "Mariam Saeed", "Hassan Ibrahim", "Aisha Malik", "Youssef Al-Mansoori", "Layla Ahmed",
];

const sourceOptions = ["Website", "Facebook", "Instagram", "Google Ads", "Referral", "Walk-in", "Agent", "Other"];
const countryOptions = ["Canada", "Australia", "UK", "USA", "New Zealand", "Germany", "Ireland", "Singapore", "Malaysia"];
const courseLevelOptions = ["Bachelors", "Masters", "PhD", "Diploma", "Certificate"];

export default function AddLeadPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "", secondaryPhone: "",
    source: "", country: "", courseLevel: "", program: "", assignedTo: "",
    notes: "", priority: "Warm",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.source) e.source = "Source is required";
    if (!form.country) e.country = "Country is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log("Creating lead:", { ...form, branchId: "BR-001", branchName: "Main Office - Dubai" });
      router.push("/branch-admin/lead-management/branch-leads");
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center gap-3">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"><ArrowLeft size={18} className="text-gray-500" /></button>
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Add New Lead</h1>
          <p className="text-sm text-gray-500 mt-1">Add a new lead to this branch</p>
        </div>
      </div>

      <Card>
        <CardPadding>
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            <Lock size={16} className="text-blue-600 shrink-0" />
            <div>
              <p className="text-sm font-medium text-blue-800">Branch Locked</p>
              <p className="text-xs text-blue-600">This lead will be automatically assigned to <strong>Main Office - Dubai</strong>.</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardPadding>
            <CardHeader title="Contact Information" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">First Name *</label>
                <input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.firstName ? "border-red-300" : "border-gray-200"}`} placeholder="Enter first name" />
                {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Last Name *</label>
                <input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.lastName ? "border-red-300" : "border-gray-200"}`} placeholder="Enter last name" />
                {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Email *</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? "border-red-300" : "border-gray-200"}`} placeholder="lead@email.com" />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Phone *</label>
                <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.phone ? "border-red-300" : "border-gray-200"}`} placeholder="+971-50-XXX-XXXX" />
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Secondary Phone</label>
                <input type="tel" value={form.secondaryPhone} onChange={(e) => setForm({ ...form, secondaryPhone: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Optional" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Priority</label>
                <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="Hot">Hot</option>
                  <option value="Warm">Warm</option>
                  <option value="Cold">Cold</option>
                </select>
              </div>
            </div>
          </CardPadding>
        </Card>

        <Card>
          <CardPadding>
            <CardHeader title="Lead Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Lead Source *</label>
                <select value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.source ? "border-red-300" : "border-gray-200"}`}>
                  <option value="">Select source</option>
                  {sourceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.source && <p className="text-xs text-red-500 mt-1">{errors.source}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Interested Country *</label>
                <select value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white ${errors.country ? "border-red-300" : "border-gray-200"}`}>
                  <option value="">Select country</option>
                  {countryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.country && <p className="text-xs text-red-500 mt-1">{errors.country}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Course Level</label>
                <select value={form.courseLevel} onChange={(e) => setForm({ ...form, courseLevel: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">Select level</option>
                  {courseLevelOptions.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Program</label>
                <input value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. MBA, MSc CS" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Assigned Counsellor</label>
                <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">Select counsellor</option>
                  {branchStaff.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Notes</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Additional notes about this lead..." />
              </div>
            </div>
          </CardPadding>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <button type="button" onClick={() => router.back()} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>
          <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors cursor-pointer" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
            <Save size={14} /> Create Lead
          </button>
        </div>
      </form>
    </div>
  );
}
