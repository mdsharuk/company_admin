"use client";

import { useState } from "react";
import { Modal, Select, message } from "antd";
import { counsellorOptions } from "@/data/lead-management.data";

type AssignToModalProps = {
  open: boolean;
  onClose: () => void;
  currentAssignee?: string;
};

export function AssignToModal({ open, onClose, currentAssignee }: AssignToModalProps) {
  const [selectedUser, setSelectedUser] = useState<string | undefined>(undefined);

  const handleSave = () => {
    if (!selectedUser) {
      message.error("Please select a user");
      return;
    }
    message.success("Lead assigned successfully");
    setSelectedUser(undefined);
    onClose();
  };

  return (
    <Modal
      title="Assign To"
      open={open}
      onCancel={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }}
            className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }}
            className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer"
          >
            Save
          </button>
        </div>
      }
      width={600}
    >
      <div className="py-2">
        <Select
          placeholder="select.."
          className="w-full"
          size="large"
          value={selectedUser}
          onChange={(v) => setSelectedUser(v)}
          options={counsellorOptions}
          showSearch
          allowClear
        />
      </div>
    </Modal>
  );
}
