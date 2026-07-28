"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Button, message } from "antd";
import { Receipt, Edit3, Save } from "lucide-react";
import type { TaxSetting } from "@/types/services-products-packages.types";

type TaxVatSettingsProps = { data: TaxSetting[] };

export function TaxVatSettings({ data }: TaxVatSettingsProps) {
  const [settings, setSettings] = useState(data);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState({ name: "", rate: "", type: "Percentage" as "Percentage" | "Fixed", appliesTo: "" });

  const handleEdit = (s: TaxSetting) => { setEditingId(s.id); setEditDraft({ name: s.name, rate: s.rate, type: s.type, appliesTo: s.appliesTo }); };
  const handleSave = () => {
    if (!editingId) return;
    setSettings((p) => p.map((s) => s.id === editingId ? { ...s, ...editDraft } : s));
    setEditingId(null); message.success("Tax setting updated");
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6"><div className="p-2 rounded-lg bg-amber-50"><Receipt size={20} className="text-amber-600" /></div><div><h2 className="text-lg font-semibold text-gray-900">Tax & VAT Settings</h2><p className="text-sm text-gray-500">Configure tax rules and VAT rates for services and products</p></div></div>

        <div className="space-y-3">
          {settings.map((s) => (
            <div key={s.id} className="p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all">
              {editingId === s.id ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div><label className="block text-xs text-gray-500 mb-1">Name</label><input value={editDraft.name} onChange={(e) => setEditDraft((p) => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                    <div><label className="block text-xs text-gray-500 mb-1">Rate</label><input value={editDraft.rate} onChange={(e) => setEditDraft((p) => ({ ...p, rate: e.target.value }))} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                    <div><label className="block text-xs text-gray-500 mb-1">Type</label><select value={editDraft.type} onChange={(e) => setEditDraft((p) => ({ ...p, type: e.target.value as "Percentage" | "Fixed" }))} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"><option value="Percentage">Percentage</option><option value="Fixed">Fixed</option></select></div>
                    <div><label className="block text-xs text-gray-500 mb-1">Applies To</label><input value={editDraft.appliesTo} onChange={(e) => setEditDraft((p) => ({ ...p, appliesTo: e.target.value }))} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="primary" size="small" onClick={handleSave} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]" icon={<Save size={12} />}>Save</Button>
                    <Button size="small" onClick={() => setEditingId(null)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-amber-50"><Receipt size={16} className="text-amber-600" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{s.name}</p>
                    <p className="text-xs text-gray-500">Applies to: {s.appliesTo}</p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">{s.rate} ({s.type})</span>
                  <button onClick={() => handleEdit(s)} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer"><Edit3 size={14} /></button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
