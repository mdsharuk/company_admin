"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Button, message } from "antd";
import { DollarSign, Plus, Edit3, Trash2, Settings } from "lucide-react";
import type { PricingRule } from "@/types/services-products-packages.types";

type PricingRulesProps = { data: PricingRule[] };

export function PricingRules({ data }: PricingRulesProps) {
  const [rules, setRules] = useState(data);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newRule, setNewRule] = useState({ name: "", type: "Markup" as "Markup" | "Discount", value: "", appliesTo: "" });
  const [editDraft, setEditDraft] = useState({ name: "", type: "Markup" as "Markup" | "Discount", value: "", appliesTo: "" });

  const handleAdd = () => {
    if (!newRule.name || !newRule.value || !newRule.appliesTo) { message.error("Please fill all fields"); return; }
    setRules((p) => [...p, { id: `PR${String(p.length + 1).padStart(3, "0")}`, name: newRule.name, type: newRule.type, value: newRule.value, appliesTo: newRule.appliesTo, isActive: true }]);
    setNewRule({ name: "", type: "Markup", value: "", appliesTo: "" }); setIsAdding(false); message.success("Rule added");
  };
  const handleEdit = (rule: PricingRule) => { setEditingId(rule.id); setEditDraft({ name: rule.name, type: rule.type, value: rule.value, appliesTo: rule.appliesTo }); };
  const handleSaveEdit = () => {
    if (!editingId) return;
    setRules((p) => p.map((r) => r.id === editingId ? { ...r, ...editDraft } : r));
    setEditingId(null); message.success("Rule updated");
  };
  const handleDelete = (id: string) => { if (!window.confirm("Delete this rule?")) return; setRules((p) => p.filter((r) => r.id !== id)); message.success("Rule deleted"); };
  const toggleActive = (id: string) => setRules((p) => p.map((r) => r.id === id ? { ...r, isActive: !r.isActive } : r));

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-violet-50"><DollarSign size={20} className="text-violet-600" /></div><div><h2 className="text-lg font-semibold text-gray-900">Pricing Rules</h2><p className="text-sm text-gray-500">Define conditional pricing rules for packages</p></div></div>
          <button onClick={() => setIsAdding(true)} className="inline-flex items-center gap-1.5 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"><Plus size={16} />Add Rule</button>
        </div>

        {isAdding && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
              <input value={newRule.name} onChange={(e) => setNewRule((p) => ({ ...p, name: e.target.value }))} placeholder="Rule name" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <select value={newRule.type} onChange={(e) => setNewRule((p) => ({ ...p, type: e.target.value as "Markup" | "Discount" }))} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="Markup">Markup</option>
                <option value="Discount">Discount</option>
              </select>
              <input value={newRule.value} onChange={(e) => setNewRule((p) => ({ ...p, value: e.target.value }))} placeholder="Value (e.g. 15%)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newRule.appliesTo} onChange={(e) => setNewRule((p) => ({ ...p, appliesTo: e.target.value }))} placeholder="Applies to (e.g. All Services)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex gap-2"><button onClick={handleAdd} className="text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer">Save</button><button onClick={() => setIsAdding(false)} className="text-xs font-medium text-gray-500 hover:text-gray-700 cursor-pointer">Cancel</button></div>
          </div>
        )}

        <div className="space-y-2">
          {rules.map((rule) => (
            <div key={rule.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all">
              <div className="p-2 rounded-lg bg-violet-50"><Settings size={16} className="text-violet-600" /></div>
              {editingId === rule.id ? (
                <div className="flex-1 flex items-center gap-3">
                  <input value={editDraft.name} onChange={(e) => setEditDraft((p) => ({ ...p, name: e.target.value }))} className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <select value={editDraft.type} onChange={(e) => setEditDraft((p) => ({ ...p, type: e.target.value as "Markup" | "Discount" }))} className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none bg-white">
                    <option value="Markup">Markup</option>
                    <option value="Discount">Discount</option>
                  </select>
                  <input value={editDraft.value} onChange={(e) => setEditDraft((p) => ({ ...p, value: e.target.value }))} className="w-24 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <input value={editDraft.appliesTo} onChange={(e) => setEditDraft((p) => ({ ...p, appliesTo: e.target.value }))} className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <button onClick={handleSaveEdit} style={{ color: "#fff" }} className="px-3 py-1.5 text-xs font-medium !bg-[#0B3A5D] !border-[#0B3A5D] rounded-lg cursor-pointer">Save</button>
                  <button onClick={() => setEditingId(null)} className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{rule.name}</p>
                    <p className="text-xs text-gray-500"><span className={`font-medium ${rule.type === "Markup" ? "text-amber-600" : "text-emerald-600"}`}>{rule.type}</span> · <span className="text-gray-700">{rule.value}</span> · {rule.appliesTo}</p>
                  </div>
                  <button onClick={() => toggleActive(rule.id)} className={`px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer ${rule.isActive ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{rule.isActive ? "Active" : "Inactive"}</button>
                  <div className="flex items-center gap-1">
                    <button onClick={() => handleEdit(rule)} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer"><Edit3 size={14} /></button>
                    <button onClick={() => handleDelete(rule.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer"><Trash2 size={14} /></button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
