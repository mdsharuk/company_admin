"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Modal, Button, message } from "antd";
import { Plus, Edit3, Trash2, Tag } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockExpenseCategories } from "@/data/accounts-payments.data";
import type { ExpenseCategory } from "@/types/accounts-payments.types";

export default function ExpenseCategories() {
  const [categories, setCategories] = useState<ExpenseCategory[]>(mockExpenseCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", description: "" });

  const openAddModal = () => {
    setEditingId(null);
    setForm({ name: "", description: "" });
    setModalOpen(true);
  };

  const openEditModal = (cat: ExpenseCategory) => {
    setEditingId(cat.id);
    setForm({ name: cat.name, description: cat.description });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      message.error("Please enter a category name");
      return;
    }

    if (editingId) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? { ...c, name: form.name.trim(), description: form.description.trim() }
            : c,
        ),
      );
      message.success("Category updated successfully!");
    } else {
      const newCat: ExpenseCategory = {
        id: `EC${String(categories.length + 1).padStart(3, "0")}`,
        name: form.name.trim(),
        description: form.description.trim(),
        itemCount: 0,
      };
      setCategories((prev) => [...prev, newCat]);
      message.success("Category added successfully!");
    }

    setModalOpen(false);
    setForm({ name: "", description: "" });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    setCategories((prev) => prev.filter((c) => c.id !== id));
    message.success("Category deleted successfully!");
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Expense Categories
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage expense categories for your organization
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 border border-gray-300 hover:border-gray-400 rounded-lg text-gray-600 hover:text-gray-800 px-4 py-2 text-sm font-medium transition-all cursor-pointer"
          >
            <Plus size={16} />
            Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="relative p-5 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all group"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-50">
                    <Tag size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEditModal(cat)}
                    className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-md cursor-pointer"
                    title="Edit category"
                  >
                    <Edit3 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md cursor-pointer"
                    title="Delete category"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-50">
                <span className="text-xs text-gray-400">
                  {cat.itemCount} {cat.itemCount === 1 ? "item" : "items"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <Modal
          title={editingId ? "Edit Category" : "Add New Category"}
          open={modalOpen}
          onOk={handleSave}
          onCancel={() => {
            setModalOpen(false);
            setForm({ name: "", description: "" });
            setEditingId(null);
          }}
          footer={[
            <Button
              key="cancel"
              onClick={() => {
                setModalOpen(false);
                setForm({ name: "", description: "" });
                setEditingId(null);
              }}
            >
              Cancel
            </Button>,
            <Button
              key="save"
              onClick={handleSave}
              style={{
                backgroundColor: "#0B3A5D",
                borderColor: "#0B3A5D",
                color: "#fff",
              }}
            >
              Save Category
            </Button>,
          ]}
          width={520}
        >
          <div className="space-y-4 py-2">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Category Name
              </label>
              <input
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Rent & Utilities"
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Description
              </label>
              <EditorTiny
                value={form.description}
                onChange={(v) => setForm((p) => ({ ...p, description: v }))}
                placeholder="Describe this category"
                minHeight={120}
              />
            </div>
          </div>
        </Modal>
      </div>
    </Card>
  );
}
