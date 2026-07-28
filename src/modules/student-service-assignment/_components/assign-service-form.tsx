"use client";

import React, { useState } from "react";
import { Card } from "@/modules/@common";
import { Input, Select, Button, message } from "antd";
import { ClipboardCheck } from "lucide-react";
import EditorTiny from "@/modules/@common/editor/EditorTiny";
import { mockStudents } from "@/data/student-management.data";
import { mockServices } from "@/data/services-products-packages.data";

type AssignServiceFormProps = { onSubmit?: () => void };

export function AssignServiceForm({ onSubmit }: AssignServiceFormProps) {
  const activeServices = mockServices.filter((s) => s.status === "Active");

  const [form, setForm] = useState({
    studentId: "",
    serviceId: "",
    price: "",
    dueDate: "",
    notes: "",
  });

  const handleChange = (field: string, value: string) => setForm((p) => ({ ...p, [field]: value }));

  const handleServiceChange = (serviceId: string) => {
    const service = activeServices.find((s) => s.id === serviceId);
    setForm((p) => ({ ...p, serviceId, price: service?.price || "" }));
  };

  const handleSubmit = () => {
    if (!form.studentId || !form.serviceId || !form.price || !form.dueDate) {
      message.error("Please fill all required fields");
      return;
    }
    message.success("Service assigned to student successfully!");
    onSubmit?.();
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50"><ClipboardCheck size={20} className="text-blue-600" /></div>
          <div><h2 className="text-lg font-semibold text-gray-900">Assign Service to Student</h2><p className="text-sm text-gray-500">Select a student and service to assign</p></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Student *</label>
            <Select
              value={form.studentId || undefined}
              onChange={(v) => handleChange("studentId", v)}
              placeholder="Select student"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={mockStudents.map((s) => ({ label: `${s.name} (${s.id})`, value: s.id }))}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Service *</label>
            <Select
              value={form.serviceId || undefined}
              onChange={handleServiceChange}
              placeholder="Select service"
              className="w-full"
              showSearch
              optionFilterProp="label"
              options={activeServices.map((s) => ({ label: `${s.name} (${s.price})`, value: s.id }))}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Price *</label>
            <Input
              value={form.price}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="$0.00"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Due Date *</label>
            <Input
              type="date"
              value={form.dueDate}
              onChange={(e) => handleChange("dueDate", e.target.value)}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
            <EditorTiny value={form.notes} onChange={(v) => handleChange("notes", v)} placeholder="Additional notes..." />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button type="primary" onClick={handleSubmit} style={{ color: "#fff" }} className="!bg-[#0B3A5D] !border-[#0B3A5D]">Assign Service</Button>
          <Button>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}
