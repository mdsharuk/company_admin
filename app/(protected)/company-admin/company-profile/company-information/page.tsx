"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Building2, Edit3, Save, X } from "lucide-react";

const companyData = {
  name: "Study Abroad International",
  registrationNo: "REG-2024-0847",
  businessNumber: "ABN 12 345 678 901",
  industry: "Education & Immigration Services",
  foundedDate: "2018-03-15",
  status: "Active",
};

export default function CompanyInformationPage() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(companyData);

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Company Information</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your company details</p>
        </div>
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-action">
            <Edit3 size={16} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => { setForm(companyData); setEditing(false); }} className="btn-action">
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

      <Card>
        <CardPadding>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold">SA</div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{form.name}</h2>
              <p className="text-sm text-gray-500">{form.industry}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">{form.status}</span>
                <span className="text-xs text-gray-400">Est. {new Date(form.foundedDate).toLocaleDateString("en-US", { year: "numeric", month: "long" })}</span>
              </div>
            </div>
          </div>
        </CardPadding>
      </Card>

      <Card>
        <CardPadding>
          <CardHeader title="Company Details" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { label: "Company Name", key: "name" },
              { label: "Registration Number", key: "registrationNo" },
              { label: "Business Number (ABN)", key: "businessNumber" },
            ].map(({ label, key }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
                {editing ? (
                  <input
                    value={(form as any)[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-sm text-gray-900 py-2">{(form as any)[key]}</p>
                )}
              </div>
            ))}
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Industry Type</label>
              {editing ? (
                <select value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
                  <option>Education & Immigration Services</option>
                  <option>Education Consultancy</option>
                  <option>Immigration Law</option>
                  <option>Recruitment Agency</option>
                </select>
              ) : (
                <p className="text-sm text-gray-900 py-2">{form.industry}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Founded Date</label>
              {editing ? (
                <input type="date" value={form.foundedDate} onChange={(e) => setForm({ ...form, foundedDate: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              ) : (
                <p className="text-sm text-gray-900 py-2">{new Date(form.foundedDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Status</label>
              <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">{form.status}</span>
            </div>
          </div>
        </CardPadding>
      </Card>
    </div>
  );
}
