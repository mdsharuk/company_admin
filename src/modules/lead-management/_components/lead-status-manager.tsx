"use client";

import React, { useState } from "react";
import { Card, Button, Modal, Input, Table, Space, message, Popconfirm } from "antd";
import { Plus, Edit2, Trash2 } from "lucide-react";
import type { LeadStatusItem } from "@/types/lead.types";

type LeadStatusManagerProps = {
  statuses: LeadStatusItem[];
  onAdd?: (status: Partial<LeadStatusItem>) => void;
  onEdit?: (status: LeadStatusItem) => void;
  onDelete?: (id: string) => void;
  onReorder?: (orderedIds: string[]) => void;
};

const colorPresets = [
  { name: "Blue", color: "#3B82F6", bg: "#EFF6FF" },
  { name: "Yellow", color: "#EAB308", bg: "#FEFCE8" },
  { name: "Purple", color: "#8B5CF6", bg: "#F5F3FF" },
  { name: "Indigo", color: "#6366F1", bg: "#EEF2FF" },
  { name: "Orange", color: "#F97316", bg: "#FFF7ED" },
  { name: "Green", color: "#10B981", bg: "#ECFDF5" },
  { name: "Red", color: "#EF4444", bg: "#FEF2F2" },
  { name: "Pink", color: "#EC4899", bg: "#FDF2F8" },
  { name: "Teal", color: "#14B8A6", bg: "#F0FDFA" },
  { name: "Gray", color: "#6B7280", bg: "#F9FAFB" },
];

export function LeadStatusManager({ statuses, onAdd, onEdit, onDelete, onReorder }: LeadStatusManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStatus, setEditingStatus] = useState<LeadStatusItem | null>(null);
  const [formData, setFormData] = useState({ name: "", color: "#3B82F6", bgColor: "#EFF6FF" });

  const handleAdd = () => {
    setEditingStatus(null);
    setFormData({ name: "", color: "#3B82F6", bgColor: "#EFF6FF" });
    setIsModalOpen(true);
  };

  const handleEdit = (status: LeadStatusItem) => {
    setEditingStatus(status);
    setFormData({ name: status.name, color: status.color, bgColor: status.bgColor });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name) {
      message.warning("Status name is required");
      return;
    }
    if (editingStatus) {
      onEdit?.({ ...editingStatus, ...formData });
      message.success("Status updated");
    } else {
      onAdd?.({
        id: `ST-${Date.now()}`,
        ...formData,
        order: statuses.length + 1,
        isActive: true,
      });
      message.success("Status added");
    }
    setIsModalOpen(false);
  };

  const columns = [
    {
      title: "Order",
      dataIndex: "order",
      key: "order",
      width: 60,
      render: (order: number) => <span className="text-gray-400 font-mono text-sm">{order}</span>,
    },
    {
      title: "Status",
      dataIndex: "name",
      key: "name",
      render: (_: unknown, record: LeadStatusItem) => (
        <span
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
          style={{ backgroundColor: record.bgColor, color: record.color }}
        >
          {record.name}
        </span>
      ),
    },
    {
      title: "Color",
      dataIndex: "color",
      key: "color",
      render: (color: string) => (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border border-gray-200" style={{ backgroundColor: color }} />
          <span className="text-xs text-gray-500 font-mono">{color}</span>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isActive ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-gray-100 text-gray-500 border border-gray-200"}`}>
          {isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: unknown, record: LeadStatusItem) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>
            <Edit2 size={14} />
          </Button>
          <Popconfirm title="Delete this status?" onConfirm={() => onDelete?.(record.id)}>
            <Button type="link" size="small" danger>
              <Trash2 size={14} />
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Lead Statuses</h3>
            <p className="text-sm text-gray-500">Manage the status pipeline for leads</p>
          </div>
          <Button type="primary" className="!bg-blue-600 !border-blue-600" onClick={handleAdd}>
            <Plus size={14} className="mr-1" /> Add Status
          </Button>
        </div>
        <Table
          columns={columns}
          dataSource={statuses}
          rowKey="id"
          pagination={false}
          size="small"
        />
      </Card>
      <Modal
        title={editingStatus ? "Edit Status" : "Add Status"}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText={editingStatus ? "Update" : "Add"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status Name</label>
            <Input
              placeholder="e.g. New, Contacted, Qualified"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
            <div className="flex flex-wrap gap-2">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  className={`w-8 h-8 rounded-full border-2 transition-all ${formData.color === preset.color ? "border-gray-900 scale-110" : "border-gray-200"}`}
                  style={{ backgroundColor: preset.color }}
                  onClick={() => setFormData({ ...formData, color: preset.color, bgColor: preset.bg })}
                  title={preset.name}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Preview:</span>
            <span
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: formData.bgColor, color: formData.color }}
            >
              {formData.name || "Status Name"}
            </span>
          </div>
        </div>
      </Modal>
    </>
  );
}
