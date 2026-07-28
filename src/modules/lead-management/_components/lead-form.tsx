"use client";

import React, { useState } from "react";
import { Input, Select, Button, message } from "antd";
import type { Lead, LeadSource, LeadPriority } from "@/types/lead.types";
import { counsellorOptions, countryOptions, programOptions, sourceOptions } from "@/data/lead-management.data";
import EditorTiny from "@/modules/@common/editor/EditorTiny";

type LeadFormProps = {
  initialData?: Partial<Lead>;
  onSubmit?: (data: Partial<Lead>) => void;
  onCancel?: () => void;
};

export function LeadForm({ initialData, onSubmit, onCancel }: LeadFormProps) {
  const [formData, setFormData] = useState<Partial<Lead>>({
    name: "",
    email: "",
    phone: "",
    secondaryPhone: "",
    source: "Website" as LeadSource,
    priority: "Warm" as LeadPriority,
    assignedToId: "",
    branchId: "BR-001",
    branchName: "Main Office - Dubai",
    country: "",
    program: "",
    nationality: "",
    notes: "",
    followUpDate: "",
    ...initialData,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      message.error("Please fill in all required fields");
      return;
    }
    onSubmit?.(formData);
    message.success("Lead created successfully");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="Enter full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <Input
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone <span className="text-red-500">*</span>
          </label>
          <Input
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Phone</label>
          <Input
            placeholder="Enter secondary phone"
            value={formData.secondaryPhone}
            onChange={(e) => setFormData({ ...formData, secondaryPhone: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lead Source</label>
          <Select
            className="w-full"
            placeholder="Select source"
            value={formData.source}
            onChange={(value) => setFormData({ ...formData, source: value as LeadSource })}
            options={sourceOptions}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <Select
            className="w-full"
            placeholder="Select priority"
            value={formData.priority}
            onChange={(value) => setFormData({ ...formData, priority: value as LeadPriority })}
            options={[
              { value: "Hot", label: "Hot" },
              { value: "Warm", label: "Warm" },
              { value: "Cold", label: "Cold" },
            ]}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Interested Country</label>
          <Select
            className="w-full"
            placeholder="Select country"
            value={formData.country}
            onChange={(value) => setFormData({ ...formData, country: value })}
            options={countryOptions}
            showSearch
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
          <Select
            className="w-full"
            placeholder="Select program"
            value={formData.program}
            onChange={(value) => setFormData({ ...formData, program: value })}
            options={programOptions}
            showSearch
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Counsellor</label>
          <Select
            className="w-full"
            placeholder="Select counsellor"
            value={formData.assignedToId}
            onChange={(value) => {
              const counsellor = counsellorOptions.find((c) => c.value === value);
              setFormData({
                ...formData,
                assignedToId: value,
                assignedTo: counsellor?.label || "",
              });
            }}
            options={counsellorOptions}
            showSearch
            allowClear
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nationality</label>
          <Input
            placeholder="Enter nationality"
            value={formData.nationality}
            onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Follow-up Date</label>
          <Input
            type="date"
            value={formData.followUpDate}
            onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <EditorTiny
          value={formData.notes || ""}
          onChange={(value) => setFormData({ ...formData, notes: value })}
          placeholder="Add any notes about this lead..."
          minHeight={120}
        />
      </div>
      <div className="flex items-center gap-3 pt-2 justify-end">
        <Button onClick={onCancel} size="large">
          Cancel
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          size="large"
          className="!bg-[#0B3A5D] hover:!bg-[#0a3352]"
        >
          Create Lead
        </Button>
      </div>
    </form>
  );
}
