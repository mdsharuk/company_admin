"use client";

import React, { useState } from "react";
import { Button, Input, Modal } from "antd";
import { Save, Plus, GripVertical, Trash2, Edit3 } from "lucide-react";
import { mockWorkflowSettings } from "@/data/settings.data";
import type { WorkflowSettings, WorkflowStage } from "@/types/settings.types";

const colorOptions = ["#3B82F6", "#8B5CF6", "#F59E0B", "#06B6D4", "#10B981", "#EF4444", "#6B7280", "#EC4899"];

export default function WorkflowSettingsComponent() {
  const [settings, setSettings] = useState<WorkflowSettings>(mockWorkflowSettings);
  const [activeTab, setActiveTab] = useState<"lead" | "application" | "visa">("lead");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#3B82F6");

  const pipeline = activeTab === "lead" ? settings.leadPipeline : activeTab === "application" ? settings.applicationPipeline : settings.visaPipeline;
  const pipelineKey = activeTab === "lead" ? "leadPipeline" : activeTab === "application" ? "applicationPipeline" : "visaPipeline";

  const addStage = () => {
    if (!newName.trim()) return;
    const newStage: WorkflowStage = { id: `NEW-${Date.now()}`, name: newName, order: pipeline.length + 1, color: newColor };
    setSettings((prev) => ({ ...prev, [pipelineKey]: [...pipeline, newStage] }));
    setNewName("");
    setShowAdd(false);
  };

  const removeStage = (id: string) => {
    setSettings((prev) => ({ ...prev, [pipelineKey]: pipeline.filter((s) => s.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">Pipeline Configuration</h3>

        <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5 mb-6 w-fit">
          {(["lead", "application", "visa"] as const).map((tab) => (
            <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {tab === "lead" ? "Lead Pipeline" : tab === "application" ? "Application Pipeline" : "Visa Pipeline"}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {pipeline.map((stage, i) => (
            <div key={stage.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <GripVertical size={14} className="text-gray-400 cursor-grab" />
              <span className="text-xs text-gray-400 w-6">{i + 1}</span>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }} />
              <span className="text-sm font-medium text-gray-900 flex-1">{stage.name}</span>
              <button type="button" onClick={() => removeStage(stage.id)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setShowAdd(true)} className="mt-4 flex items-center gap-1.5 text-xs text-[#0B3A5D] font-medium hover:underline cursor-pointer">
          <Plus size={14} /> Add Stage
        </button>
      </div>

      <Modal open={showAdd} onCancel={() => setShowAdd(false)} onOk={addStage} title="Add Pipeline Stage">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Stage Name</label>
            <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Interview Scheduled" />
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
