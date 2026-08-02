"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Building2, Edit3, Save, X, Lock } from "lucide-react";

const branchData = {
  branchName: "Main Office - Dubai",
  branchCode: "BR-001",
  branchManager: "Bilal Ahmed",
  branchManagerId: "USR-070",
  status: "Active",
  createdAt: "2024-01-15",
};

const managerOptions = [
  { value: "USR-070", label: "Bilal Ahmed" },
  { value: "USR-071", label: "Hina Patel" },
  { value: "USR-072", label: "Saif Al-Mansoori" },
  { value: "USR-073", label: "Noura Al-Qahtani" },
  { value: "USR-074", label: "Yusuf Khan" },
  { value: "USR-075", label: "Maryam Al-Thani" },
];

export default function BranchInformationPage() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(branchData);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Branch Information</h1>
          <p className="text-sm text-gray-500 mt-1">View and manage branch details</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-action">
            <Edit3 size={16} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => { setForm(branchData); setEditing(false); }} className="btn-action">
              <X size={14} />
              Cancel
            </button>
            <button onClick={() => setEditing(false)} className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 transition-colors" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
              <Save size={14} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Branch Summary Card */}
      <Card>
        <CardPadding>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold">BR</div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{form.branchName}</h2>
              <p className="text-sm text-gray-500">Code: {form.branchCode}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${form.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>{form.status}</span>
                <span className="text-xs text-gray-400">Created {new Date(form.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Branch Details */}
      <Card>
        <CardPadding>
          <CardHeader title="Branch Details" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Branch Name</label>
              {editing ? (
                <input
                  value={form.branchName}
                  onChange={(e) => setForm({ ...form, branchName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.branchName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Branch Code</label>
              {editing ? (
                <input
                  value={form.branchCode}
                  onChange={(e) => setForm({ ...form, branchCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              ) : (
                <p className="text-sm text-gray-900 py-2 font-mono">{form.branchCode}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Assigned Branch Manager</label>
              {editing ? (
                <select
                  value={form.branchManagerId}
                  onChange={(e) => {
                    const selected = managerOptions.find((m) => m.value === e.target.value);
                    setForm({ ...form, branchManagerId: e.target.value, branchManager: selected?.label || "" });
                  }}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {managerOptions.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.branchManager}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Status</label>
              {editing ? (
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              ) : (
                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${form.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>{form.status}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Created Date</label>
              <p className="text-sm text-gray-900 py-2">{new Date(form.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Permission Note */}
      <Card>
        <CardPadding>
          <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
            <Lock size={16} className="text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">Restricted Fields</p>
              <p className="text-xs text-amber-600 mt-1">Some fields like Branch Code and Status may be restricted to Company Admin only. Contact your Company Admin to make changes to restricted fields.</p>
            </div>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
