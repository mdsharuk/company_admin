"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import { Plus } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type AddServiceFormProps = { onSubmit?: (data: Record<string, string>) => void };

export function AddServiceForm({ onSubmit }: AddServiceFormProps) {
  const [form, setForm] = useState({ name: "", category: "", description: "", price: "", taxApplicable: "yes" });
  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));
  const handleSubmit = () => {
    if (!form.name || !form.category || !form.price) { message.error("Please fill required fields"); return; }
    message.success("Service added successfully!"); onSubmit?.(form);
  };
  return (
    <Card>
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Add New Service</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Service Name *</label><Input value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="e.g. Visa Application" /></div>
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Category *</label><Select value={form.category || undefined} onChange={(v) => handleChange("category", v)} placeholder="Select category" className="w-full" options={[{ label: "Visa Services", value: "Visa Services" }, { label: "Application Services", value: "Application Services" }, { label: "Documentation", value: "Documentation" }, { label: "Test Preparation", value: "Test Preparation" }, { label: "Post-Arrival", value: "Post-Arrival" }]} /></div>
          <div className="md:col-span-2"><label className="block text-xs font-medium text-gray-600 mb-1">Description</label><EditorTiny value={form.description} onChange={(v) => handleChange("description", v)} placeholder="Service description" /></div>
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Price *</label><Input value={form.price} onChange={(e) => handleChange("price", e.target.value)} placeholder="$0.00" /></div>
          <div><label className="block text-xs font-medium text-gray-600 mb-1">Tax Applicable</label><Select value={form.taxApplicable} onChange={(v) => handleChange("taxApplicable", v)} className="w-full" options={[{ label: "Yes", value: "yes" }, { label: "No", value: "no" }]} /></div>
        </div>
        <div className="flex items-center gap-3"><Button type="primary" onClick={handleSubmit} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Add Service</Button><Button>Cancel</Button></div>
      </div>
    </Card>
  );
}
