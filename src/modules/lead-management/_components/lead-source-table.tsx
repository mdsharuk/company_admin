"use client";

import React, { useState } from "react";
import { CommonTable, type CommonTableColumn } from "@/modules/@common/table/CommonTable";
import type { LeadSourceItem } from "@/types/lead.types";
import { Button, Modal, Input, message } from "antd";

type LeadSourceTableProps = {
  data: LeadSourceItem[];
  onAdd?: (source: Partial<LeadSourceItem>) => void;
  onEdit?: (source: LeadSourceItem) => void;
};

export function LeadSourceTable({ data, onAdd, onEdit }: LeadSourceTableProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSource, setEditingSource] = useState<LeadSourceItem | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "" });

  const handleAdd = () => {
    setEditingSource(null);
    setFormData({ name: "", description: "" });
    setIsModalOpen(true);
  };

  const handleEdit = (source: LeadSourceItem) => {
    setEditingSource(source);
    setFormData({ name: source.name, description: source.description });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.name) {
      message.warning("Source name is required");
      return;
    }
    if (editingSource) {
      onEdit?.({ ...editingSource, ...formData });
      message.success("Source updated successfully");
    } else {
      onAdd?.({
        id: `SRC-${Date.now()}`,
        ...formData,
        leadCount: 0,
        convertedCount: 0,
        conversionRate: 0,
        isActive: true,
        createdAt: new Date().toISOString(),
      });
      message.success("Source added successfully");
    }
    setIsModalOpen(false);
  };

  const columns: CommonTableColumn<Record<string, unknown>>[] = [
    {
      key: "name",
      title: "Source Name",
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return <span className="font-semibold text-gray-900 text-sm">{source.name}</span>;
      },
    },
    {
      key: "id",
      title: "Source ID",
      hideOnMobile: true,
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return <span className="font-mono text-xs text-gray-400">{source.id}</span>;
      },
    },
    {
      key: "description",
      title: "Description",
      hideOnMobile: true,
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return <span className="text-sm text-gray-600">{source.description}</span>;
      },
    },
    {
      key: "leadCount",
      title: "Total Leads",
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return (
          <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full border border-blue-100">
            {source.leadCount}
          </span>
        );
      },
    },
    {
      key: "convertedCount",
      title: "Converted",
      hideOnMobile: true,
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return (
          <span className="inline-flex items-center justify-center min-w-[28px] h-6 px-2 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full border border-emerald-100">
            {source.convertedCount}
          </span>
        );
      },
    },
    {
      key: "conversionRate",
      title: "Conv. Rate",
      hideOnMobile: true,
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return (
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${Math.min(source.conversionRate, 100)}%` }}
              />
            </div>
            <span className="text-xs font-medium text-gray-600">{source.conversionRate}%</span>
          </div>
        );
      },
    },
    {
      key: "isActive",
      title: "Status",
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return (
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${source.isActive ? "bg-emerald-50 text-emerald-600 border border-emerald-200" : "bg-gray-100 text-gray-500 border border-gray-200"}`}>
            {source.isActive ? "Active" : "Inactive"}
          </span>
        );
      },
    },
    {
      key: "actions",
      title: "Actions",
      render: (_value, record) => {
        const source = record as unknown as LeadSourceItem;
        return (
          <Button type="link" size="small" className="!text-blue-600 !font-medium" onClick={() => handleEdit(source)}>
            Edit
          </Button>
        );
      },
    },
  ];

  return (
    <>
      <CommonTable
        title=""
        description=""
        data={data as unknown as Record<string, unknown>[]}
        columns={columns}
        searchPlaceholder="Search lead sources..."
        addButtonLabel="Add Source"
        onAdd={handleAdd}
        searchKey={(record, searchTerm) => {
          const source = record as unknown as LeadSourceItem;
          return (
            source.name.toLowerCase().includes(searchTerm) ||
            source.description.toLowerCase().includes(searchTerm)
          );
        }}
        pageSize={10}
      />
      <Modal
        title={editingSource ? "Edit Lead Source" : "Add Lead Source"}
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText={editingSource ? "Update" : "Add"}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Source Name</label>
            <Input
              placeholder="e.g. Website, Facebook, Referral"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <Input.TextArea
              rows={2}
              placeholder="Brief description of this source"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
        </div>
      </Modal>
    </>
  );
}
