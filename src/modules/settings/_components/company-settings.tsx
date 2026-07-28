"use client";

import React, { useState } from "react";
import { Button, Input, Select, Switch } from "antd";
import { Save } from "lucide-react";
import { mockCompanySettings } from "@/data/settings.data";
import type { CompanySettings } from "@/types/settings.types";

export default function CompanySettingsComponent() {
  const [settings, setSettings] = useState<CompanySettings>(mockCompanySettings);

  const update = (field: keyof CompanySettings, value: unknown) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const updateHours = (index: number, field: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      workingHours: prev.workingHours.map((h, i) => (i === index ? { ...h, [field]: value } : h)),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">General Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Company Name</label>
            <Input value={settings.companyName} onChange={(e) => update("companyName", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Legal Name</label>
            <Input value={settings.legalName} onChange={(e) => update("legalName", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Email</label>
            <Input value={settings.email} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Phone</label>
            <Input value={settings.phone} onChange={(e) => update("phone", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Website</label>
            <Input value={settings.website} onChange={(e) => update("website", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Currency</label>
            <Select value={settings.currency} onChange={(v) => update("currency", v)} className="w-full" options={[{ label: "USD", value: "USD" }, { label: "CAD", value: "CAD" }, { label: "AUD", value: "AUD" }, { label: "GBP", value: "GBP" }]} />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-gray-500 block mb-1">Address</label>
            <Input value={settings.address} onChange={(e) => update("address", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">City</label>
            <Input value={settings.city} onChange={(e) => update("city", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Country</label>
            <Input value={settings.country} onChange={(e) => update("country", e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Timezone</label>
            <Select value={settings.timezone} onChange={(v) => update("timezone", v)} className="w-full" options={[{ label: "America/Toronto (EST)", value: "America/Toronto" }, { label: "America/New_York (EST)", value: "America/New_York" }, { label: "Europe/London (GMT)", value: "Europe/London" }, { label: "Asia/Dubai (GST)", value: "Asia/Dubai" }, { label: "Asia/Kolkata (IST)", value: "Asia/Kolkata" }]} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Working Hours</h3>
        <div className="space-y-3">
          {settings.workingHours.map((wh, i) => (
            <div key={wh.day} className="flex items-center gap-4">
              <span className="text-sm text-gray-700 w-28">{wh.day}</span>
              <Switch checked={!wh.closed} onChange={(v) => updateHours(i, "closed", !v)} size="small" />
              {!wh.closed ? (
                <div className="flex items-center gap-2">
                  <input type="time" value={wh.open} onChange={(e) => updateHours(i, "open", e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
                  <span className="text-xs text-gray-400">to</span>
                  <input type="time" value={wh.close} onChange={(e) => updateHours(i, "close", e.target.value)} className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm" />
                </div>
              ) : (
                <span className="text-xs text-gray-400">Closed</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button icon={<Save size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Changes</Button>
      </div>
    </div>
  );
}
