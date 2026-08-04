"use client";

import { useState } from "react";
import { Card, CardHeader, CardPadding } from "@/modules/@common";
import Breadcrumb from "@/modules/@common/breadcrumb";
import { Save, Plus, X } from "lucide-react";

type CustomField = { name: string; type: string; target: string };

const initialSettings = {
  timezone: "Australia/Sydney",
  language: "English",
  workingDays: "Monday - Friday",
  workingHours: "9:00 AM - 6:00 PM",
  emailNotifications: true,
  smsNotifications: false,
  whatsappNotifications: true,
  leadPrefix: "LEAD",
  studentPrefix: "STU",
  invoicePrefix: "INV",
  currency: "AUD",
  taxRate: "10",
};

export default function BusinessSettingsPage() {
  const [settings, setSettings] = useState(initialSettings);
  const [customFields, setCustomFields] = useState<CustomField[]>([
    { name: "Passport Number", type: "text", target: "Student" },
    { name: "Intake Term", type: "dropdown", target: "Application" },
  ]);
  const [newField, setNewField] = useState<CustomField>({ name: "", type: "text", target: "Lead" });

  const addField = () => {
    if (!newField.name.trim()) return;
    setCustomFields([...customFields, newField]);
    setNewField({ name: "", type: "text", target: "Lead" });
  };

  const removeField = (index: number) => {
    setCustomFields(customFields.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <Breadcrumb />
      <div>
        <h1 className="text-2xl md:text-[20px] font-medium text-gray-900 pb-1">Business Settings</h1>
        <p className="text-sm text-gray-500 mt-1">Configure your business preferences and defaults</p>
      </div>

      {/* General Settings */}
      <Card>
        <CardPadding>
          <CardHeader title="General Settings" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Timezone</label>
              <select value={settings.timezone} onChange={(e) => setSettings({ ...settings, timezone: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Australia/Sydney</option><option>Australia/Melbourne</option><option>Asia/Dubai</option><option>Asia/Karachi</option><option>Europe/London</option><option>America/New_York</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Default Language</label>
              <select value={settings.language} onChange={(e) => setSettings({ ...settings, language: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>English</option><option>Arabic</option><option>Urdu</option><option>Hindi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Working Days</label>
              <input value={settings.workingDays} onChange={(e) => setSettings({ ...settings, workingDays: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Working Hours</label>
              <input value={settings.workingHours} onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardPadding>
          <CardHeader title="Notification Settings" description="Choose which events trigger notifications" />
          <div className="space-y-4">
            {[
              { key: "emailNotifications", label: "Email Notifications", desc: "Send notifications via email" },
              { key: "smsNotifications", label: "SMS Notifications", desc: "Send notifications via SMS" },
              { key: "whatsappNotifications", label: "WhatsApp Notifications", desc: "Send notifications via WhatsApp" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-medium text-gray-900">{label}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
                <button
                  onClick={() => setSettings({ ...settings, [key]: !(settings as any)[key] })}
                  className={`relative w-11 h-6 rounded-full transition-colors ${(settings as any)[key] ? "bg-[#0B3A5D]" : "bg-gray-200"}`}
                >
                  <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${(settings as any)[key] ? "translate-x-5" : ""}`} />
                </button>
              </div>
            ))}
          </div>
        </CardPadding>
      </Card>

      {/* Number Prefix Settings */}
      <Card>
        <CardPadding>
          <CardHeader title="Number Prefix Settings" description="Set prefixes for auto-generated IDs" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Lead ID Prefix</label>
              <input value={settings.leadPrefix} onChange={(e) => setSettings({ ...settings, leadPrefix: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <p className="text-[10px] text-gray-400 mt-1">e.g. {settings.leadPrefix}-0001</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Student ID Prefix</label>
              <input value={settings.studentPrefix} onChange={(e) => setSettings({ ...settings, studentPrefix: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <p className="text-[10px] text-gray-400 mt-1">e.g. {settings.studentPrefix}-0001</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Invoice Number Prefix</label>
              <input value={settings.invoicePrefix} onChange={(e) => setSettings({ ...settings, invoicePrefix: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <p className="text-[10px] text-gray-400 mt-1">e.g. {settings.invoicePrefix}-2026-001</p>
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Currency & Tax */}
      <Card>
        <CardPadding>
          <CardHeader title="Currency & Tax Settings" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Default Currency</label>
              <select value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="AUD">AUD — Australian Dollar</option><option value="USD">USD — US Dollar</option><option value="GBP">GBP — British Pound</option><option value="EUR">EUR — Euro</option><option value="PKR">PKR — Pakistani Rupee</option><option value="INR">INR — Indian Rupee</option><option value="AED">AED — UAE Dirham</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Tax / VAT Rate (%)</label>
              <input type="number" value={settings.taxRate} onChange={(e) => setSettings({ ...settings, taxRate: e.target.value })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
          </div>
        </CardPadding>
      </Card>

      {/* Custom Fields */}
      <Card className="overflow-hidden">
        <CardPadding className="p-3 sm:p-5">
          <CardHeader title="Custom Field Settings" description="Add extra fields to Lead, Student, or Application forms" />
          <div className="space-y-3 mb-5">
            {customFields.map((field, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-2 p-3 bg-gray-50 rounded-lg">
                <span className="flex-1 min-w-0 text-sm font-medium text-gray-900">{field.name}</span>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200">{field.type}</span>
                  <span className="text-xs text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200">{field.target}</span>
                  <button onClick={() => removeField(i)} className="p-1 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded cursor-pointer transition-colors">
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 p-3 border-2 border-dashed border-gray-200 rounded-lg">
            <input value={newField.name} onChange={(e) => setNewField({ ...newField, name: e.target.value })} placeholder="Field name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="flex flex-wrap items-center gap-2">
              <select value={newField.type} onChange={(e) => setNewField({ ...newField, type: e.target.value })} className="flex-1 min-w-0 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
                <option value="text">Text</option><option value="dropdown">Dropdown</option><option value="date">Date</option>
              </select>
              <select value={newField.target} onChange={(e) => setNewField({ ...newField, target: e.target.value })} className="flex-1 min-w-0 px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white">
                <option>Lead</option><option>Student</option><option>Application</option>
              </select>
              <button onClick={addField} className="inline-flex items-center justify-center gap-1 px-4 py-2 text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-colors whitespace-nowrap" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
                <Plus size={14} />
                Add
              </button>
            </div>
          </div>
        </CardPadding>
      </Card>

      <div className="flex justify-end">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg hover:opacity-90 cursor-pointer transition-colors" style={{ color: "#fff", backgroundColor: "#0B3A5D" }}>
          <Save size={16} />
          Save Settings
        </button>
      </div>
    </div>
  );
}
