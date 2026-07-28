"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type { CallOutcome } from "@/types/call-center.types";
import { Plus, Edit3, Trash2, CheckCircle, XCircle } from "lucide-react";

type CallStatusManagerProps = {
  data: CallOutcome[];
};

export function CallStatusManager({ data: initialData }: CallStatusManagerProps) {
  const [outcomes, setOutcomes] = useState<CallOutcome[]>(initialData);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newOutcome, setNewOutcome] = useState({ name: "", description: "", color: "#3B82F6" });
  const [editDraft, setEditDraft] = useState({ name: "", description: "", color: "" });

  const handleAdd = () => {
    if (!newOutcome.name.trim()) return;
    const item: CallOutcome = {
      id: `CO${String(outcomes.length + 1).padStart(3, "0")}`,
      name: newOutcome.name.trim(),
      description: newOutcome.description.trim(),
      isActive: true,
      color: newOutcome.color,
    };
    setOutcomes((prev) => [...prev, item]);
    setNewOutcome({ name: "", description: "", color: "#3B82F6" });
    setIsAdding(false);
  };

  const handleEdit = (item: CallOutcome) => {
    setEditingId(item.id);
    setEditDraft({ name: item.name, description: item.description, color: item.color });
  };

  const handleSaveEdit = () => {
    if (!editingId || !editDraft.name.trim()) return;
    setOutcomes((prev) =>
      prev.map((o) =>
        o.id === editingId
          ? { ...o, name: editDraft.name.trim(), description: editDraft.description.trim(), color: editDraft.color }
          : o
      )
    );
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this call outcome?")) return;
    setOutcomes((prev) => prev.filter((o) => o.id !== id));
  };

  const handleToggleActive = (id: string) => {
    setOutcomes((prev) =>
      prev.map((o) => (o.id === id ? { ...o, isActive: !o.isActive } : o))
    );
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Call Status / Outcomes</h2>
            <p className="text-sm text-gray-500 mt-1">Configure available call outcomes and dispositions</p>
          </div>
          <button
            onClick={() => setIsAdding(true)}
            className="inline-flex items-center gap-1.5 bg-violet-50 hover:bg-violet-100 active:bg-violet-200 text-violet-700 border border-violet-200 hover:border-violet-300 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
          >
            <Plus size={16} strokeWidth={2} />
            Add Outcome
          </button>
        </div>

        {/* Add New Outcome Form */}
        {isAdding && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Add New Outcome</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Name *</label>
                <input
                  type="text"
                  value={newOutcome.name}
                  onChange={(e) => setNewOutcome((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Not Reachable"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                <input
                  type="text"
                  value={newOutcome.description}
                  onChange={(e) => setNewOutcome((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief description"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={newOutcome.color}
                    onChange={(e) => setNewOutcome((prev) => ({ ...prev, color: e.target.value }))}
                    className="w-10 h-10 rounded border border-gray-200 cursor-pointer"
                  />
                  <span className="text-xs text-gray-500">{newOutcome.color}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={handleAdd}
                disabled={!newOutcome.name.trim()}
                className="inline-flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCircle size={14} />
                Add
              </button>
              <button
                onClick={() => { setIsAdding(false); setNewOutcome({ name: "", description: "", color: "#3B82F6" }); }}
                className="inline-flex items-center gap-1 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              >
                <XCircle size={14} />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Outcomes List */}
        <div className="space-y-2">
          {outcomes.map((outcome) => (
            <div
              key={outcome.id}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                outcome.isActive
                  ? "bg-white border-gray-200 hover:shadow-sm"
                  : "bg-gray-50 border-gray-100 opacity-60"
              }`}
            >
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ backgroundColor: outcome.color }}
              />

              {editingId === outcome.id ? (
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={editDraft.name}
                    onChange={(e) => setEditDraft((prev) => ({ ...prev, name: e.target.value }))}
                    className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    value={editDraft.description}
                    onChange={(e) => setEditDraft((prev) => ({ ...prev, description: e.target.value }))}
                    className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={editDraft.color}
                      onChange={(e) => setEditDraft((prev) => ({ ...prev, color: e.target.value }))}
                      className="w-8 h-8 rounded border border-gray-200 cursor-pointer"
                    />
                    <button
                      onClick={handleSaveEdit}
                      className="text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-xs font-medium text-gray-500 hover:text-gray-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{outcome.name}</p>
                    <p className="text-xs text-gray-500 truncate">{outcome.description}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleToggleActive(outcome.id)}
                      className={`p-1.5 rounded-md transition-all cursor-pointer ${
                        outcome.isActive
                          ? "text-emerald-500 hover:bg-emerald-50"
                          : "text-gray-400 hover:bg-gray-100"
                      }`}
                      title={outcome.isActive ? "Deactivate" : "Activate"}
                    >
                      <CheckCircle size={14} />
                    </button>
                    <button
                      onClick={() => handleEdit(outcome)}
                      className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md transition-all cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => handleDelete(outcome.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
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
