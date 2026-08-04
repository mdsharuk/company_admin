"use client";

import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import { Save, Plus, Trash2, Edit3 } from "lucide-react";
import { mockStatusSettings } from "@/data/settings.data";
import type { StatusSettings, StatusLabel } from "@/types/settings.types";

const colorOptions = ["#3B82F6", "#8B5CF6", "#F59E0B", "#06B6D4", "#10B981", "#EF4444", "#6B7280", "#EC4899", "#14B8A6"];

export default function StatusSettingsComponent() {
  const [settings, setSettings] = useState<StatusSettings>(mockStatusSettings);
  const [activeTab, setActiveTab] = useState<"lead" | "application" | "visa" | "payment">("lead");
  const [showAdd, setShowAdd] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newColor, setNewColor] = useState("#3B82F6");

  const tabs = { lead: "leadStatuses", application: "applicationStatuses", visa: "visaStatuses", payment: "paymentStatuses" } as const;
  const statuses = settings[tabs[activeTab]];

  const addStatus = () => {
    if (!newLabel.trim()) return;
    const newItem: StatusLabel = { id: `NEW-${Date.now()}`, label: newLabel, color: newColor, category: activeTab };
    setSettings((prev) => ({ ...prev, [tabs[activeTab]]: [...statuses, newItem] }));
    setNewLabel("");
    setShowAdd(false);
  };

  const removeStatus = (id: string) => {
    setSettings((prev) => ({ ...prev, [tabs[activeTab]]: statuses.filter((s) => s.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Manage Status Labels</h3>

        <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5 mb-6 w-fit">
          {(["lead", "application", "visa", "payment"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {statuses.map((s) => (
            <div key={s.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-sm font-medium text-gray-900 flex-1">{s.label}</span>
              <button type="button" onClick={() => removeStatus(s.id)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setShowAdd(true)} className="mt-4 flex items-center gap-1.5 text-xs text-[#0B3A5D] font-medium hover:underline cursor-pointer">
          <Plus size={14} /> Add Status
        </button>
      </div>

      <Modal open={showAdd} onCancel={() => setShowAdd(false)} onOk={addStatus} title="Add Status Label">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Status Label</label>
            <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="e.g. Interview Scheduled" />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Color</label>
            <div className="flex gap-2">
              {colorOptions.map((c) => (
                <button key={c} type="button" onClick={() => setNewColor(c)} className={`w-6 h-6 rounded-full border-2 cursor-pointer ${newColor === c ? "border-gray-900" : "border-transparent"}`} style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>
        </div>
      </Modal>

      <div className="flex justify-end">
        <Button icon={<Save size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Changes</Button>
      </div>
    </div>
  );
}
