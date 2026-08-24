"use client";

import { Modal, Input, message } from "antd";

type CreateListModalProps = {
  open: boolean;
  listName: string;
  setListName: (v: string) => void;
  onClose: () => void;
};

export function CreateListModal({ open, listName, setListName, onClose }: CreateListModalProps) {
  const handleCreate = () => {
    if (!listName.trim()) {
      message.error("Please enter a list name");
      return;
    }
    message.success(`List "${listName}" created successfully`);
    onClose();
  };

  return (
    <Modal
      title="Create List"
      open={open}
      onOk={handleCreate}
      onCancel={onClose}
      footer={
        <div className="flex justify-end gap-2">
          <button onClick={onClose} style={{ color: '#374151', backgroundColor: '#f3f4f6', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Cancel</button>
          <button onClick={handleCreate} style={{ color: '#ffffff', backgroundColor: '#0B3A5D', border: 'none' }} className="px-4 py-2 text-sm font-medium rounded-md cursor-pointer">Add</button>
        </div>
      }
      width={500}
    >
      <div className="py-2">
        <label className="block text-sm font-medium text-gray-700 mb-1.5">List name</label>
        <Input value={listName} onChange={(e) => setListName(e.target.value)} placeholder="Enter group name" />
      </div>
    </Modal>
  );
}
