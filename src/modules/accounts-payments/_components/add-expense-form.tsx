"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import { Plus } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockExpenseCategories } from "@/data/accounts-payments.data";

type AddExpenseFormProps = {
  onSubmit: (values: Record<string, unknown>) => void;
  onCancel: () => void;
};

export default function AddExpenseForm({ onSubmit, onCancel }: AddExpenseFormProps) {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "",
    date: "",
    paidBy: "",
    notes: "",
  });

  const handleChange = (field: string, value: string) =>
    setForm((p) => ({ ...p, [field]: value }));

  const handleSubmit = () => {
    if (!form.description.trim()) {
      message.error("Please enter a description");
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      message.error("Please enter a valid amount");
      return;
    }
    message.success("Expense added successfully!");
    onSubmit({
      ...form,
      amount: Number(form.amount),
    });
  };

  const categoryOptions = mockExpenseCategories.map((cat) => ({
    label: cat.name,
    value: cat.name,
  }));

  return (
    <Card>
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Add New Expense
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Description *
            </label>
            <Input
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="e.g. Office rent payment"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Amount *
            </label>
            <Input
              type="number"
              value={form.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              placeholder="0.00"
              min={0}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Category
            </label>
            <Select
              value={form.category || undefined}
              onChange={(v) => handleChange("category", v)}
              placeholder="Select category"
              className="w-full"
              options={categoryOptions}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Date
            </label>
            <Input
              type="date"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Paid By
            </label>
            <Input
              value={form.paidBy}
              onChange={(e) => handleChange("paidBy", e.target.value)}
              placeholder="e.g. Finance Dept"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Notes
            </label>
            <EditorTiny
              value={form.notes}
              onChange={(v) => handleChange("notes", v)}
              placeholder="Additional notes (optional)"
              minHeight={120}
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            type="primary"
            onClick={handleSubmit}
            style={{ backgroundColor: "#0B3A5D", borderColor: "#0B3A5D", color: "#fff" }}
          >
            Add Expense
          </Button>
          <Button onClick={onCancel}>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}
