"use client";

import { Modal, Select, Input, message } from "antd";
import { countryOptions, programOptions } from "@/data/lead-management.data";

type CreateLeadsModalProps = {
  open: boolean;
  onClose: () => void;
};

const tabs = [
  { key: "basic", label: "Basic Information" },
  { key: "study", label: "Study Preference" },
  { key: "english", label: "English Proficiency Test" },
  { key: "education", label: "Education Summary" },
];

export function CreateLeadsModal({ open, onClose }: CreateLeadsModalProps) {
  const handleCreate = () => {
    message.success("Lead created successfully");
    onClose();
  };

  return (
    <Modal
      title="Add Lead"
      open={open}
      onCancel={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors cursor-pointer">Cancel</button>
          <button onClick={handleCreate} className="px-4 py-2 text-sm font-medium text-white bg-[#0B3A5D] hover:bg-[#0a3352] rounded-md transition-colors cursor-pointer">Apply</button>
        </div>
      }
      width={800}
    >
      <div className="flex gap-6 py-2">
        <div className="w-48 shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button key={tab.key} className="w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-600 hover:bg-gray-50 cursor-pointer">
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase">BASIC INFORMATION (PROFILE)</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">First name <span className="text-red-500">*</span></label>
              <Input placeholder="Enter first name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address <span className="text-red-500">*</span></label>
              <Input type="email" placeholder="Enter your email" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mobile number <span className="text-red-500">*</span></label>
              <Input placeholder="Enter mobile" />
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
