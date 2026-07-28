"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import type { Category } from "@/types/services-products-packages.types";
import { Plus, Edit3, Trash2, Tag } from "lucide-react";

type ProductCategoriesProps = { data: Category[] };

export function ProductCategories({ data }: ProductCategoriesProps) {
  const [categories, setCategories] = useState(data);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCat, setNewCat] = useState({ name: "", description: "" });
  const [editDraft, setEditDraft] = useState({ name: "", description: "" });

  const handleAdd = () => {
    if (!newCat.name.trim()) return;
    setCategories((p) => [...p, { id: `PC${String(p.length + 1).padStart(3, "0")}`, name: newCat.name.trim(), description: newCat.description.trim(), itemCount: 0 }]);
    setNewCat({ name: "", description: "" }); setIsAdding(false);
  };
  const handleEdit = (cat: Category) => { setEditingId(cat.id); setEditDraft({ name: cat.name, description: cat.description }); };
  const handleSaveEdit = () => {
    if (!editingId || !editDraft.name.trim()) return;
    setCategories((p) => p.map((c) => c.id === editingId ? { ...c, name: editDraft.name.trim(), description: editDraft.description.trim() } : c));
    setEditingId(null);
  };
  const handleDelete = (id: string) => { if (!window.confirm("Delete this category?")) return; setCategories((p) => p.filter((c) => c.id !== id)); };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div><h2 className="text-lg font-semibold text-gray-900">Product Categories</h2><p className="text-sm text-gray-500 mt-1">Manage product categories</p></div>
          <button onClick={() => setIsAdding(true)} className="inline-flex items-center gap-1.5 hover:bg-gray-100 text-gray-700 border border-gray-200 hover:border-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"><Plus size={16} />Add Category</button>
        </div>
        {isAdding && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <input value={newCat.name} onChange={(e) => setNewCat((p) => ({ ...p, name: e.target.value }))} placeholder="Category name" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newCat.description} onChange={(e) => setNewCat((p) => ({ ...p, description: e.target.value }))} placeholder="Description" className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex gap-2"><button onClick={handleAdd} className="text-xs font-medium text-emerald-600 hover:text-emerald-700 cursor-pointer">Save</button><button onClick={() => setIsAdding(false)} className="text-xs font-medium text-gray-500 hover:text-gray-700 cursor-pointer">Cancel</button></div>
          </div>
        )}
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-sm transition-all">
              <div className="p-2 rounded-lg bg-purple-50"><Tag size={16} className="text-purple-600" /></div>
              {editingId === cat.id ? (
                <div className="flex-1 flex items-center gap-3">
                  <input value={editDraft.name} onChange={(e) => setEditDraft((p) => ({ ...p, name: e.target.value }))} className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <input value={editDraft.description} onChange={(e) => setEditDraft((p) => ({ ...p, description: e.target.value }))} className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none" />
                  <button onClick={handleSaveEdit} style={{ color: "#fff" }} className="px-3 py-1.5 text-xs font-medium !bg-[#0B3A5D] !border-[#0B3A5D] rounded-lg cursor-pointer">Save</button>
                  <button onClick={() => setEditingId(null)} className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                </div>
              ) : (
                <>
                  <div className="flex-1"><p className="font-semibold text-gray-900 text-sm">{cat.name}</p><p className="text-xs text-gray-500">{cat.description}</p></div>
                  <span className="text-xs text-gray-400">{cat.itemCount} items</span>
                  <div className="flex items-center gap-1">
                    <button onClick={() => handleEdit(cat)} className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer"><Edit3 size={14} /></button>
                    <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer"><Trash2 size={14} /></button>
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
