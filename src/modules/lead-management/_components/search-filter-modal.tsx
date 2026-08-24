"use client";

import { Modal, Select, Input } from "antd";

type SearchFilterModalProps = {
  open: boolean;
  searchBy: string;
  setSearchBy: (v: string) => void;
  searchKeyword: string;
  setSearchKeyword: (v: string) => void;
  onApply: () => void;
  onClear: () => void;
};

export function SearchFilterModal({ open, searchBy, setSearchBy, searchKeyword, setSearchKeyword, onApply, onClear }: SearchFilterModalProps) {
  return (
    <Modal
      title="Search Filter"
      open={open}
      onOk={onApply}
      onCancel={() => onClear()}
      footer={
        <div className="flex justify-end gap-2">
          <button onClick={onClear} style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Clear</button>
          <button onClick={onApply} style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Apply</button>
        </div>
      }
      width={400}
    >
      <div className="space-y-4 py-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Search by</label>
          <Select value={searchBy || undefined} onChange={setSearchBy} placeholder="select..." className="w-full"
            options={[{ label: "Name", value: "name" }, { label: "Email", value: "email" }, { label: "Phone", value: "phone" }, { label: "ID", value: "id" }]}
            allowClear />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Keyword</label>
          <Input value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} placeholder="write here..." />
        </div>
      </div>
    </Modal>
  );
}
