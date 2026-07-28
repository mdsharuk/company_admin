"use client";

import React, { useState } from "react";
import { Button, Input, InputNumber, Select } from "antd";
import { Save } from "lucide-react";
import { mockInvoiceSettings } from "@/data/settings.data";
import type { InvoiceSettings } from "@/types/settings.types";

export default function InvoiceSettingsComponent() {
  const [settings, setSettings] = useState<InvoiceSettings>(mockInvoiceSettings);

  const update = (field: keyof InvoiceSettings, value: unknown) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Invoice Format</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Invoice Prefix</label>
            <Input value={settings.prefix} onChange={(e) => update("prefix", e.target.value)} addonBefore="Format" placeholder="INV" />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Next Invoice Number</label>
            <InputNumber value={settings.nextNumber} onChange={(v) => update("nextNumber", v)} className="w-full" min={1} />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Default Tax Rate (%)</label>
            <InputNumber value={settings.defaultTax} onChange={(v) => update("defaultTax", v)} className="w-full" min={0} max={100} addonAfter="%" />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Currency</label>
            <Select value={settings.currency} onChange={(v) => update("currency", v)} className="w-full" options={[{ label: "USD", value: "USD" }, { label: "CAD", value: "CAD" }, { label: "AUD", value: "AUD" }, { label: "GBP", value: "GBP" }]} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Preview</h3>
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-lg font-bold text-gray-900">{settings.prefix}-{String(settings.nextNumber).padStart(4, "0")}</p>
              <p className="text-xs text-gray-500">Invoice Number</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Tax: {settings.defaultTax}%</p>
              <p className="text-xs text-gray-500">{settings.currency}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-3">
            <p className="text-xs text-gray-500 mb-1">Payment Terms</p>
            <p className="text-sm text-gray-700">{settings.paymentTerms || "Not set"}</p>
          </div>
          <div className="border-t border-gray-200 mt-3 pt-3">
            <p className="text-xs text-gray-500 mb-1">Footer Notes</p>
            <p className="text-sm text-gray-700">{settings.footerNotes || "Not set"}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Payment Terms & Notes</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Payment Terms</label>
            <Input.TextArea value={settings.paymentTerms} onChange={(e) => update("paymentTerms", e.target.value)} rows={3} placeholder="Payment is due within 30 days..." />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Footer Notes</label>
            <Input.TextArea value={settings.footerNotes} onChange={(e) => update("footerNotes", e.target.value)} rows={2} placeholder="Thank you for your business..." />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button icon={<Save size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Changes</Button>
      </div>
    </div>
  );
}
