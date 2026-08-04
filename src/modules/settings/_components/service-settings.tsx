"use client";

import React, { useState } from "react";
import { Button, Input, InputNumber, Modal, Switch, Tag } from "antd";
import { Save, Plus, Trash2, Edit3 } from "lucide-react";
import { mockServiceSettings } from "@/data/settings.data";
import type { ServiceSettings, ServiceCategory, PricingRule } from "@/types/settings.types";

export default function ServiceSettingsComponent() {
  const [settings, setSettings] = useState<ServiceSettings>(mockServiceSettings);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showAddRule, setShowAddRule] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");
  const [newRule, setNewRule] = useState({ name: "", type: "Discount", value: 0, appliesTo: "All Services" });

  const addCategory = () => {
    if (!newCatName.trim()) return;
    const cat: ServiceCategory = { id: `SC-${Date.now()}`, name: newCatName, description: newCatDesc, serviceCount: 0 };
    setSettings((prev) => ({ ...prev, categories: [...prev.categories, cat] }));
    setNewCatName("");
    setNewCatDesc("");
    setShowAddCategory(false);
  };

  const removeCategory = (id: string) => {
    setSettings((prev) => ({ ...prev, categories: prev.categories.filter((c) => c.id !== id) }));
  };

  const addRule = () => {
    if (!newRule.name.trim()) return;
    const rule: PricingRule = { id: `PR-${Date.now()}`, ...newRule, active: true };
    setSettings((prev) => ({ ...prev, pricingRules: [...prev.pricingRules, rule] }));
    setNewRule({ name: "", type: "Discount", value: 0, appliesTo: "All Services" });
    setShowAddRule(false);
  };

  const toggleRule = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      pricingRules: prev.pricingRules.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
    }));
  };

  const removeRule = (id: string) => {
    setSettings((prev) => ({ ...prev, pricingRules: prev.pricingRules.filter((r) => r.id !== id) }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Service Categories</h3>
          <Button icon={<Plus size={14} />} size="small" onClick={() => setShowAddCategory(true)}>Add Category</Button>
        </div>
        <div className="space-y-2">
          {settings.categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{cat.name}</p>
                <p className="text-xs text-gray-500">{cat.description}</p>
              </div>
              <Tag className="text-xs border-0 rounded-full bg-blue-100 text-blue-700">{cat.serviceCount} services</Tag>
              <button type="button" onClick={() => removeCategory(cat.id)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Pricing Rules</h3>
          <Button icon={<Plus size={14} />} size="small" onClick={() => setShowAddRule(true)}>Add Rule</Button>
        </div>
        <div className="space-y-2">
          {settings.pricingRules.map((rule) => (
            <div key={rule.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <Switch checked={rule.active} onChange={() => toggleRule(rule.id)} size="small" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{rule.name}</p>
                <p className="text-xs text-gray-500">{rule.type} — {rule.value}% — {rule.appliesTo}</p>
              </div>
              <Tag className={`text-xs border-0 rounded-full ${rule.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {rule.active ? "Active" : "Inactive"}
              </Tag>
              <button type="button" onClick={() => removeRule(rule.id)} className="text-gray-400 hover:text-red-500 cursor-pointer">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <Modal open={showAddCategory} onCancel={() => setShowAddCategory(false)} onOk={addCategory} title="Add Service Category">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Category Name</label>
            <Input value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="e.g. Pre-departure" />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Description</label>
            <Input value={newCatDesc} onChange={(e) => setNewCatDesc(e.target.value)} placeholder="Brief description" />
          </div>
        </div>
      </Modal>

      <Modal open={showAddRule} onCancel={() => setShowAddRule(false)} onOk={addRule} title="Add Pricing Rule">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-500 block mb-1">Rule Name</label>
            <Input value={newRule.name} onChange={(e) => setNewRule((p) => ({ ...p, name: e.target.value }))} placeholder="e.g. Holiday Discount" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 block mb-1">Type</label>
              <select value={newRule.type} onChange={(e) => setNewRule((p) => ({ ...p, type: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm">
                <option>Discount</option>
                <option>Commission</option>
                <option>Surcharge</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">Value (%)</label>
              <InputNumber value={newRule.value} onChange={(v) => setNewRule((p) => ({ ...p, value: v || 0 }))} className="w-full" min={0} max={100} addonAfter="%" />
            </div>
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">Applies To</label>
            <select value={newRule.appliesTo} onChange={(e) => setNewRule((p) => ({ ...p, appliesTo: e.target.value }))} className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm">
              <option>All Services</option>
              <option>Package Deals</option>
              <option>Visa Processing</option>
              <option>Test Prep</option>
              <option>Returning Students</option>
            </select>
          </div>
        </div>
      </Modal>

      <div className="flex justify-end">
        <Button icon={<Save size={14} />} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Save Changes</Button>
      </div>
    </div>
  );
}
