"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Button, message } from "antd";
import { Percent, Plus, Edit3, Trash2, Tag } from "lucide-react";
import type { DiscountSetting } from "@/types/services-products-packages.types";

type DiscountSettingsProps = { data: DiscountSetting[] };

export function DiscountSettings({ data }: DiscountSettingsProps) {
  const [discounts, setDiscounts] = useState(data);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newDisc, setNewDisc] = useState({ code: "", description: "", type: "Percentage" as "Percentage" | "Fixed", value: "", minPurchase: "", validUntil: "", usageLimit: "" });
  const [editDraft, setEditDraft] = useState({ code: "", description: "", type: "Percentage" as "Percentage" | "Fixed", value: "", minPurchase: "", validUntil: "", usageLimit: "" });

  const handleAdd = () => {
    if (!newDisc.code || !newDisc.value) { message.error("Please fill required fields"); return; }
    setDiscounts((p) => [...p, { id: `DS${String(p.length + 1).padStart(3, "0")}`, code: newDisc.code, description: newDisc.description, type: newDisc.type, value: newDisc.value, minPurchase: newDisc.minPurchase || "$0", validFrom: "2026-01-01", validUntil: newDisc.validUntil || "2026-12-31", usageLimit: newDisc.usageLimit || "Unlimited", usedCount: 0, isActive: true }]);
    setNewDisc({ code: "", description: "", type: "Percentage", value: "", minPurchase: "", validUntil: "", usageLimit: "" }); setIsAdding(false); message.success("Discount added");
  };
  const handleEdit = (d: DiscountSetting) => { setEditingId(d.id); setEditDraft({ code: d.code, description: d.description, type: d.type, value: d.value, minPurchase: d.minPurchase, validUntil: d.validUntil, usageLimit: d.usageLimit }); };
  const handleSaveEdit = () => {
    if (!editingId) return;
    setDiscounts((p) => p.map((d) => d.id === editingId ? { ...d, ...editDraft } : d));
    setEditingId(null); message.success("Discount updated");
  };
  const handleDelete = (id: string) => { if (!window.confirm("Delete this discount?")) return; setDiscounts((p) => p.filter((d) => d.id !== id)); message.success("Discount deleted"); };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-pink-50"><Percent size={20} className="text-pink-600" /></div><div><h2 className="text-lg font-semibold text-gray-900">Discount Settings</h2><p className="text-sm text-gray-500">Manage promotional discounts and coupon codes</p></div></div>
          <button onClick={() => setIsAdding(true)} className="inline-flex items-center gap-1.5 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"><Plus size={16} />Add Discount</button>
        </div>

        {isAdding && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <input value={newDisc.code} onChange={(e) => setNewDisc((p) => ({ ...p, code: e.target.value }))} placeholder="Code (e.g. SPRING20)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono" />
              <input value={newDisc.value} onChange={(e) => setNewDisc((p) => ({ ...p, value: e.target.value }))} placeholder="Value (e.g. 15% or $50)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <select value={newDisc.type} onChange={(e) => setNewDisc((p) => ({ ...p, type: e.target.value as "Percentage" | "Fixed" }))} className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="Percentage">Percentage</option>
                <option value="Fixed">Fixed Amount</option>
              </select>
              <input value={newDisc.description} onChange={(e) => setNewDisc((p) => ({ ...p, description: e.target.value }))} placeholder="Description" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newDisc.minPurchase} onChange={(e) => setNewDisc((p) => ({ ...p, minPurchase: e.target.value }))} placeholder="Min purchase (e.g. $200)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newDisc.usageLimit} onChange={(e) => setNewDisc((p) => ({ ...p, usageLimit: e.target.value }))} placeholder="Usage limit" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newDisc.validUntil} onChange={(e) => setNewDisc((p) => ({ ...p, validUntil: e.target.value }))} placeholder="Valid until (YYYY-MM-DD)" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex gap-2"><button onClick={handleAdd} className="text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer">Save</button><button onClick={() => setIsAdding(false)} className="text-xs font-medium text-gray-500 hover:text-gray-700 cursor-pointer">Cancel</button></div>
          </div>
        )}

        <div className="space-y-2">
          {discounts.map((d) => (
            <div key={d.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all">
              <div className="p-2 rounded-lg bg-pink-50"><Tag size={16} className="text-pink-600" /></div>
              {editingId === d.id ? (
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                  <input value={editDraft.code} onChange={(e) => setEditDraft((p) => ({ ...p, code: e.target.value }))} className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none font-mono" />
                  <input value={editDraft.value} onChange={(e) => setEditDraft((p) => ({ ...p, value: e.target.value }))} className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <input value={editDraft.usageLimit} onChange={(e) => setEditDraft((p) => ({ ...p, usageLimit: e.target.value }))} className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <div className="flex gap-2">
                    <button onClick={handleSaveEdit} style={{ color: "#fff" }} className="px-3 py-1.5 text-xs font-medium !bg-[#0B3A5D] !border-[#0B3A5D] rounded-lg cursor-pointer">Save</button>
                    <button onClick={() => setEditingId(null)} className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="flex items-center gap-2"><p className="font-semibold text-gray-900 text-sm font-mono">{d.code}</p><span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${d.type === "Percentage" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"}`}>{d.type}</span></div>
                    <p className="text-xs text-gray-500 mt-0.5">{d.description}</p>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{d.value}</span>
                  <span className="text-xs text-gray-400">Min: {d.minPurchase}</span>
                  <span className="text-xs text-gray-400">{d.usedCount}/{d.usageLimit}</span>
                  <span className="text-xs text-gray-400">Until {d.validUntil}</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => handleEdit(d)} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer"><Edit3 size={14} /></button>
                    <button onClick={() => handleDelete(d.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer"><Trash2 size={14} /></button>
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
